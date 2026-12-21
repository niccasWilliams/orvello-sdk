import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

/** Keep the release tag prefixes compatible with the original workflow. */
export function tagVersion(refName) {
  return refName.replace(/^sdk-v/, "").replace(/^v/, "");
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const refName = process.env.GITHUB_REF_NAME;
  if (!refName) {
    console.error("::error::GITHUB_REF_NAME is missing; cannot verify the release tag.");
    process.exitCode = 1;
  } else {
    const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
    const expected = tagVersion(refName);
    console.log(`package.json: ${version} | tag: ${expected} (raw: ${refName})`);
    if (version !== expected) {
      console.error(`::error::package.json version (${version}) does not match tag (${expected})`);
      process.exitCode = 1;
    }
  }
}
