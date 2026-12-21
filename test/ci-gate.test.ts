import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, describe, expect, it } from "vitest";

/*
 * Waechter fuer .github/workflows/publish.yml: jeder run-Befehl dort ist einem Eingang des Tors
 * (vitest, dieser Lauf) zugeordnet und wird hier ausgefuehrt. Ausgenommen sind nur Befehle,
 * die in die npm-Registry schreiben (npm publish); vor ihnen laeuft prepublishOnly = check.
 */

const workflow = readFileSync(new URL("../.github/workflows/publish.yml", import.meta.url), "utf8");
const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const scriptUrl = new URL("../scripts/verify-tag-version.mjs", import.meta.url);
const { tagVersion }: { tagVersion: (refName: string) => string } = await import(scriptUrl.href);

// Exact commands, rather than step names: another command in the same step is not exempt.
// Only registry writes are exempt; the property is checked below (npm publish, prepublishOnly = check).
const RELEASE_ONLY = new Map([
  ["npm publish --access public --dry-run", "Rehearses registry publication with the release credential; prepublishOnly runs check."],
  ["npm publish --access public", "Publishes to the registry and requires the release credential; prepublishOnly runs check."],
]);
const INSTALL = "npm install --no-package-lock --no-audit --no-fund";
const CHECK = "npm run check";
const TAG_CHECK = "node scripts/verify-tag-version.mjs";
const TOKEN_CHECK = "node scripts/verify-npm-token.mjs";
const root = fileURLToPath(new URL("..", import.meta.url));
const tokenScript = fileURLToPath(new URL("../scripts/verify-npm-token.mjs", import.meta.url));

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
    for (const [command, reason] of RELEASE_ONLY) {
      // The exemption is tied to the property "writes to the registry", not to a step name.
      expect(command).toMatch(/^npm publish(?:\s|$)/);
      expect(reason.length).toBeGreaterThan(20);
    }
  });

  it.each(["run: npx tsup", "run: |\n  npx tsup", "run: >\n  npx tsup", "- run: npx tsup"])(
    "rejects an additional unknown command (%s)", (step) => {
      expect(uncoveredCommands(`${workflow}\n${step}\n`)).toEqual(["npx tsup"]);
    },
  );

  it("does not exempt another npm publish variant or the inline token check of earlier versions", () => {
    expect(uncoveredCommands(`${workflow}\nrun: npm publish --access public --tag next\n`))
      .toEqual(["npm publish --access public --tag next"]);
    expect(uncoveredCommands(`${workflow}\nrun: |\n  if [ -z "$NODE_AUTH_TOKEN" ]; then\n    exit 1\n  fi\n`))
      .toEqual(['if [ -z "$NODE_AUTH_TOKEN" ]; then\n  exit 1\nfi']);
  });

  it.each([INSTALL, CHECK, TAG_CHECK, TOKEN_CHECK, "npm publish --access public --dry-run", "npm publish --access public"])(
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

  it.each([INSTALL, CHECK, TAG_CHECK, TOKEN_CHECK, ...RELEASE_ONLY.keys()])(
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
    expect(workflow).toContain("if: startsWith(github.ref, 'refs/tags/')\n        # GITHUB_REF_NAME setzt Actions selbst; das Skript liest es aus der Umgebung.\n        run: node scripts/verify-tag-version.mjs");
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

function verifyToken(token?: string) {
  const env = { ...process.env };
  delete env.NODE_AUTH_TOKEN;
  if (token !== undefined) env.NODE_AUTH_TOKEN = token;
  return spawnSync(process.execPath, [tokenScript], { env, encoding: "utf8", timeout: 10_000 });
}

describe("npm token presence check", () => {
  it("accepts a present token without printing its value", () => {
    const secret = "npm_ci-gate-sentinel-value";
    const result = verifyToken(secret);
    expect(result.error).toBeUndefined();
    expect(result.status).toBe(0);
    expect(result.stdout + result.stderr).not.toContain(secret);
  });

  it.each([undefined, ""])("rejects a missing or empty token (%s) with the cause", (token) => {
    const result = verifyToken(token);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("::error::Secret NPM_TOKEN fehlt in diesem Repo (NODE_AUTH_TOKEN ist leer oder nicht gesetzt).");
    expect(result.stderr).toContain("node-amp");
  });
});

// The check chain from package.json, executed here so the gate runs what publish.yml and
// prepublishOnly run. "npm run test" is this vitest run itself and is not started again.
const GATE_SELF = "npm run test";
const copies: string[] = [];
afterAll(() => {
  for (const dir of copies) rmSync(dir, { recursive: true, force: true });
});

/** Isolated copy of the package (dependencies linked), so the build never touches the checkout's dist. */
function packageCopy(): string {
  const dir = mkdtempSync(join(tmpdir(), "orvello-sdk-ci-gate-"));
  copies.push(dir);
  const skip = new Set(["node_modules", "dist", "coverage", ".git", ".codegraph"]);
  cpSync(root, dir, {
    recursive: true,
    filter: (src) => {
      const rel = src.slice(root.length).replace(/^[\\/]+/, "");
      return !skip.has(rel.split(/[\\/]/)[0]);
    },
  });
  symlinkSync(join(root, "node_modules"), join(dir, "node_modules"), "dir");
  return dir;
}

function npmScript(cwd: string, name: string) {
  const result = spawnSync("npm", ["run", name], { cwd, encoding: "utf8", timeout: 170_000 });
  const tail = `${result.stdout ?? ""}\n${result.stderr ?? ""}`.trim().split("\n").slice(-15).join("\n");
  const cause = result.error ? `spawn error: ${result.error.message}` : `exit ${result.status}, signal ${result.signal}`;
  return { result, diagnosis: `npm run ${name} -> ${cause}\n${tail}` };
}

/** Steps of a check chain this test must execute: all but the exact vitest self-run. */
function stepsToExecute(check: string): string[] {
  const steps = check.split(/\s*&&\s*/);
  for (const step of steps) {
    // A step in another form (npx, node, ||) would not be executed below: fail instead of skipping it.
    if (!/^npm run [\w:.-]+$/.test(step)) throw new Error(`unsupported check step: ${step}`);
  }
  if (!steps.includes(GATE_SELF)) throw new Error(`check chain lacks ${GATE_SELF}`);
  return steps.filter((step) => step !== GATE_SELF);
}

describe("check step selection", () => {
  it("exempts only the exact vitest self-run; neighbouring test scripts are still executed", () => {
    expect(stepsToExecute("npm run test && npm run test:portable && npm run tests && npm run coverage"))
      .toEqual(["npm run test:portable", "npm run tests", "npm run coverage"]);
  });

  it.each(["npm run test && npx tsup", "npm run test && npm run build || true", "npm run test && node scripts/pack-check.mjs"])(
    "rejects a step it could not execute (%s)", (check) => {
      expect(() => stepsToExecute(check)).toThrow("unsupported check step");
    },
  );

  it("rejects a chain without the gate's own test run", () => {
    expect(() => stepsToExecute("npm run build")).toThrow("check chain lacks npm run test");
  });
});

describe("check chain executed in the gate", () => {
  it("runs every check step except this test run, in check order, fail-fast", { timeout: 300_000 }, () => {
    const executed = stepsToExecute(pkg.scripts.check);
    // Pinned so that emptying the chain or dropping a step is red here, not silently "covered".
    expect(executed).toEqual(["npm run build:route-index:check", "npm run typecheck", "npm run build", "npm run pack:check"]);
    expect(pkg.scripts.build).toMatch(/^tsup(?:\s|$)/);
    expect(pkg.scripts["pack:check"]).toBe("node scripts/pack-check.mjs");
    expect(pkg.scripts["build:route-index:check"]).toBe("node scripts/build-route-index.mjs --check");

    const dir = packageCopy();
    for (const step of executed) {
      const { result, diagnosis } = npmScript(dir, step.slice("npm run ".length));
      expect(result.error, diagnosis).toBeUndefined();
      expect(result.status, diagnosis).toBe(0);
    }
    expect(existsSync(join(dir, "dist/index.js"))).toBe(true);
  });

  it("is red when the tarball lacks the build output (pack check without build)", { timeout: 120_000 }, () => {
    const { result, diagnosis } = npmScript(packageCopy(), "pack:check");
    expect(result.status, diagnosis).not.toBe(0);
    expect(result.stderr).toContain("Tarball is missing required files");
    expect(result.stderr).toContain("dist/index.js");
  });

  it("is red when the generated route index is stale", { timeout: 120_000 }, () => {
    const dir = packageCopy();
    const file = join(dir, "src/route-index.generated.ts");
    writeFileSync(file, readFileSync(file, "utf8").replace(/"\/[^"]*"/, '"/stale-route"'));
    const { result, diagnosis } = npmScript(dir, "build:route-index:check");
    expect(result.status, diagnosis).not.toBe(0);
    expect(result.stderr).toContain("Route index is stale.");
  });
});
