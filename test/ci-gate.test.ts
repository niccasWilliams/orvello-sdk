import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const workflow = readFileSync(new URL("../.github/workflows/publish.yml", import.meta.url), "utf8");
const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const scriptUrl = new URL("../scripts/verify-tag-version.mjs", import.meta.url);
const { tagVersion }: { tagVersion: (refName: string) => string } = await import(scriptUrl.href);

// Exact commands, rather than step names: another command in the same step is not exempt.
const RELEASE_ONLY = new Map([
  ["npm publish --access public --dry-run", "Rehearses registry publication with the release credential; the tarball itself is built and verified by pack:check in this gate."],
  ["npm publish --access public", "Publishes to the registry and requires the release credential; the tarball itself is built and verified by pack:check in this gate."],
]);
const INSTALL = "npm install --no-package-lock --no-audit --no-fund";
const CHECK = "npm run check";
const TAG_CHECK = "node scripts/verify-tag-version.mjs";
const TOKEN_CHECK = "node scripts/verify-npm-token.mjs";
// Steps of scripts.check that the gate owner (repo-typecheck, repo-test) runs itself.
const RUN_BY_GATE = new Set(["npm run typecheck", "npm run test"]);
const root = fileURLToPath(new URL("..", import.meta.url));

/** Read inline commands and literal/folded blocks; reject multiline inline scalars. */
function runCommands(text: string): string[] {
  const lines = text.split(/\r?\n/);
  const commands: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const match = /^(\s*)(?:-\s+)?run\s*:\s*(.*)$/.exec(lines[i]);
    if (!match) {
      // This deliberately small reader must not silently skip alternate YAML keys.
      if (!lines[i].trimStart().startsWith("#") && /(?:["']run["']\s*:|[,{]\s*run\s*:)/.test(lines[i])) {
        throw new Error(`Unsupported workflow run syntax at line ${i + 1}: ${lines[i].trim()}`);
      }
      continue;
    }
    const value = match[2].trim();
    const block: string[] = [];
    const firstContinuationLine = i + 2;
    const indent = match[1].length + (lines[i].trimStart().startsWith("-") ? 2 : 0);
    while (i + 1 < lines.length && (!lines[i + 1].trim() || lines[i + 1].search(/\S/) > indent)) {
      block.push(lines[++i]);
    }
    if (/^[|>][-+]?$/.test(value)) {
      const contentIndent = Math.min(...block.filter((line) => line.trim()).map((line) => line.search(/\S/)));
      commands.push(block.map((line) => line.slice(contentIndent)).join(value.startsWith(">") ? " " : "\n").trim());
    } else {
      const continuation = block.findIndex((line) => line.trim());
      if (continuation !== -1) {
        throw new Error(`Unsupported multiline inline run at line ${firstContinuationLine + continuation}: ${block[continuation].trim()}`);
      }
      commands.push(value.replace(/^(['"])(.*)\1$/, "$2"));
    }
  }
  return commands;
}

function uncoveredCommands(text: string): string[] {
  return runCommands(text).filter((command) =>
    ![INSTALL, CHECK, TAG_CHECK, TOKEN_CHECK].includes(command) && !RELEASE_ONLY.has(command));
}

describe("publish workflow gate", () => {
  it("assigns every run command to check, release validation, or an explained release operation", () => {
    expect(uncoveredCommands(workflow)).toEqual([]);
    const commands = runCommands(workflow);
    expect(commands).toEqual([TOKEN_CHECK, INSTALL, CHECK, TAG_CHECK,
      "npm publish --access public --dry-run", "npm publish --access public"]);
    for (const reason of RELEASE_ONLY.values()) expect(reason.length).toBeGreaterThan(20);
  });

  it.each(["run: npx tsup", "run: |\n  npx tsup", "run: >\n  npx tsup", "- run: npx tsup"])(
    "rejects an additional unknown command (%s)", (step) => {
      expect(uncoveredCommands(`${workflow}\n${step}\n`)).toEqual(["npx tsup"]);
    },
  );

  it.each([TOKEN_CHECK, INSTALL, CHECK, TAG_CHECK, "npm publish --access public --dry-run", "npm publish --access public"])(
    "rejects an unread inline continuation after %s", (command) => {
      for (const key of ["run:", "run :"]) {
        const fixture = `steps:\n  - ${key} ${command}\n      && npx tsup\n`;
        expect(() => uncoveredCommands(fixture)).toThrow("Unsupported multiline inline run at line 3: && npx tsup");
        expect(uncoveredCommands(`steps:\n  - ${key} ${command}\n`)).toEqual([]);
      }
    },
  );

  it.each(["run : npx tsup", "- run : npx tsup", "run : |\n  npx tsup"])(
    "captures a run key with whitespace before the colon (%s)", (step) => {
      expect(uncoveredCommands(`${workflow}\n${step}\n`)).toEqual(["npx tsup"]);
    },
  );

  it.each(['- { run: npx tsup }', '"run": npx tsup', "'run': npx tsup"])(
    "rejects unsupported YAML syntax instead of overlooking the command (%s)", (step) => {
      expect(() => uncoveredCommands(`${workflow}\n${step}\n`)).toThrow(`: ${step}`);
    },
  );

  it.each([TOKEN_CHECK, INSTALL, CHECK, TAG_CHECK, ...RELEASE_ONLY.keys()])(
    "does not exempt additional commands beside %s", (command) => {
      const block = `${command}\nnpx tsup`.split("\n").map((line) => `  ${line}`).join("\n");
      expect(uncoveredCommands(`run: |\n${block}`)).toEqual([`${command}\nnpx tsup`]);
    },
  );

  it("uses the complete fail-fast check chain at both CI and npm publication entrances", () => {
    expect(pkg.scripts.check.split(/\s*&&\s*/)).toEqual([
      "npm run build:route-index:check", "npm run typecheck", "npm run test", "npm run build", "npm run pack:check",
    ]);
    expect(pkg.scripts.prepublishOnly).toBe(CHECK);
    expect(pkg.publishConfig.access).toBe("public");
  });

  it("passes the tag through env and keeps shell commands free of workflow expressions", () => {
    expect(runCommands(workflow).every((command) => !command.includes("${{"))).toBe(true);
    expect(workflow).toContain("if: startsWith(github.ref, 'refs/tags/')\n        env:\n          GITHUB_REF_NAME: ${{ github.ref_name }}\n        run: node scripts/verify-tag-version.mjs");
  });
});

function verifyTag(refName?: string) {
  const env = { ...process.env };
  delete env.GITHUB_REF_NAME;
  if (refName !== undefined) env.GITHUB_REF_NAME = refName;
  return spawnSync(process.execPath, [fileURLToPath(scriptUrl)], { env, encoding: "utf8", timeout: 10_000 });
}

describe("release tag verification", () => {
  it.each(["v0.8.3", "sdk-v0.8.3", "0.8.3"])("normalizes %s", (ref) => {
    expect(tagVersion(ref)).toBe("0.8.3");
  });

  it.each(["v", "sdk-v", ""])("accepts the matching package version with prefix %s", (prefix) => {
    const result = verifyTag(`${prefix}${pkg.version}`);
    expect(result.error).toBeUndefined();
    expect(result.status).toBe(0);
    expect(result.stdout).toContain(`package.json: ${pkg.version} | tag: ${pkg.version}`);
  });

  it("rejects a mismatch with both versions in the error", () => {
    const result = verifyTag("v9.9.9");
    expect(result.status).toBe(1);
    expect(result.stderr).toContain(`::error::package.json version (${pkg.version}) does not match tag (9.9.9)`);
    expect(verifyTag(`v${pkg.version}`).status).toBe(0);
  });

  it.each([undefined, ""])("reports a missing or empty ref (%s) separately", (ref) => {
    const result = verifyTag(ref);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("::error::GITHUB_REF_NAME is missing; cannot verify the release tag.");
  });

  it("preserves embedded prefixes so unrelated tags cannot pass", () => {
    expect(tagVersion("release-v0.8.3")).toBe("release-v0.8.3");
    expect(verifyTag(`release-v${pkg.version}`).status).toBe(1);
  });
});

function checkChain(): string[] {
  return pkg.scripts.check.split(/\s*&&\s*/);
}

/** The steps of scripts.check this test must execute, derived from package.json, not hand-listed. */
function stepsExecutedHere(chain: string[]): string[] {
  return chain.filter((step) => !RUN_BY_GATE.has(step));
}

function runStep(step: string) {
  const match = /^npm run ([\w:.-]+)$/.exec(step);
  if (!match) throw new Error(`check step is not an npm script and cannot be executed by the gate: ${step}`);
  return spawnSync("npm", ["run", "--silent", match[1]], { cwd: root, encoding: "utf8", timeout: 300_000 });
}

describe("check chain execution in the gate", () => {
  it("derives every non-gate step of scripts.check, so a new step is executed rather than skipped", () => {
    expect(stepsExecutedHere(checkChain())).toEqual(["npm run build:route-index:check", "npm run build", "npm run pack:check"]);
    expect(stepsExecutedHere([...checkChain(), "npm run lint"])).toContain("npm run lint");
    expect(() => runStep("npx tsup")).toThrow("check step is not an npm script and cannot be executed by the gate: npx tsup");
  });

  it("runs route-index check, build and pack check in the order of scripts.check", () => {
    for (const step of stepsExecutedHere(checkChain())) {
      const result = runStep(step);
      const diagnosis = `${step} failed (status ${result.status}, signal ${result.signal}, error ${result.error?.message ?? "-"})\n${result.stdout}\n${result.stderr}`;
      expect(result.error, diagnosis).toBeUndefined();
      expect(result.status, diagnosis).toBe(0);
      if (step === "npm run pack:check") expect(result.stdout).toContain("Package tarball verified");
    }
  }, 600_000);
});

function verifyToken(token?: string) {
  const env = { ...process.env };
  delete env.NODE_AUTH_TOKEN;
  if (token !== undefined) env.NODE_AUTH_TOKEN = token;
  return spawnSync(process.execPath, [fileURLToPath(new URL("../scripts/verify-npm-token.mjs", import.meta.url))], { env, encoding: "utf8", timeout: 10_000 });
}

describe("npm token presence check", () => {
  it.each([undefined, "", "   "])("fails with the cause when the token is missing or blank (%j)", (token) => {
    const result = verifyToken(token);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("::error::Secret NPM_TOKEN fehlt in diesem Repo.");
    expect(result.stderr).toContain("node-amp (Secret NPM_TOKEN, github-Provider)");
  });

  it("passes when a token is present and never prints it", () => {
    const result = verifyToken("npm_dummyvalue");
    expect(result.status).toBe(0);
    expect(result.stdout + result.stderr).not.toContain("npm_dummyvalue");
  });
});
