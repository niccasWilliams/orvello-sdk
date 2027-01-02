# Contributing

Bug reports, focused feature proposals, documentation fixes, and pull requests are welcome.

## Local setup

```bash
git clone https://github.com/niccasWilliams/orvello-sdk.git
cd orvello-sdk
pnpm install --frozen-lockfile
```

The package manager is pnpm, in the version pinned in `package.json` (`corepack enable` provides
it). The SDK intentionally has zero runtime dependencies and supports Node 20 or newer. Keep public
API changes backward-compatible where practical and add tests for behavior changes.

## Generated files

`src/generated`, `src/contract-hash.ts`, `src/route-index.generated.ts` and `CONTRACT_SHA256` follow
the contract of the orvello service. Do not edit them by hand: the next release overwrites them. If a
type or a route in them is wrong, open an issue.

## Before opening a pull request

```bash
pnpm run check
```

This verifies the route index, checks the types, runs the tests, builds the package and inspects what
it would publish.

For vulnerabilities, follow [SECURITY.md](SECURITY.md) instead of opening a public issue. The
[code of conduct](CODE_OF_CONDUCT.md) applies to everyone here.
