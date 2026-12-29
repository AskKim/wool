# `@askkim/wool`

Route-less Wool & Fiber harvest panel, 90-day yield equivalent math, and IAGARB scorecard plugin for The Free Pedigree Project.

- **Version:** `0.1.0-alpha.1` (Alpha V1)
- **Module ID:** `wool`
- **Kind:** `panel`
- **Default status:** `hidden`
- **License:** `AGPL-3.0-or-later` (dual-licensed with `Apache-2.0`; see `NOTICE`)

## Build & Verify

```bash
npm install
npm run verify
npm pack
```

## Extracted Source Files

Extracted verbatim under `src/plugin/` (3 file(s)). The compiled package entrypoint (`dist/index.js` / `dist/index.d.ts`) exposes `PLUGIN_MANIFEST`.

## Host-Supplied Dependencies (Not Yet Extracted)

These imports are resolved by the host app (`AskKim/A3-5` / `AskKim/Pedigree`) during app bundling:

- `@domain/inputSanitization`
- `@domain/models`
- `@domain/models/weightInput`
- `@utils/useAsyncSubmitLock`
- `WeightUnitSelect`

## Workflows

Workflows are thin, non-hardcoded callers over `AskKim/offline-pwa-engine/.github/workflows/reusable-*.yml@main`:

- `ci.yml` — generic `npm run verify` gate on push, PR, and manual dispatch
- `npm-publish.yml` — calls `reusable-npm-publish.yml` (defaults to dry-run)
- `license-check.yml` — calls `reusable-license-check.yml` (dual-license check)
- `actionlint.yml` — calls `reusable-actionlint.yml`
- `dco.yml` — calls `reusable-dco.yml`
