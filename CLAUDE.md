# pdf-signature

Signing and signature verification on PostGuard's identity-based cryptography: a
sender discloses an email attribute with Yivi, the PKG hands back a signing key
for that identity, and the file is sealed with a signature a recipient checks
against the identity rather than against a certificate. Two projects in one tree:
`cryptify-back-end/` (Rust, Rocket) serves the chunked upload API and asks the
PKG for signing parameters, and `cryptify-front-end/` (React through craco, also
packaged as an Electron app) seals and unseals through `@e4a/pg-wasm`.

The repo is a fork of `cryptify` and still carries its directory names and much
of its upload plumbing. There is no PDF-specific code in the tree yet: the name
states the intent, and what runs today seals and shares any file.

## Where it sits

One company, two GitHub orgs. `encryption4all` is the vehicle the PostGuard
research project used to apply for grants, kept as an org after Yivi bought
PostGuard to commercialise it; `privacybydesign` is the Yivi/IRMA lineage. The
split is historical, not organisational: same company, same maintainers, same
review conventions, and we are maintainers on this repo rather than outside
contributors.

This repo belongs to PostGuard, which is end-to-end encrypted email and files
using identity-based cryptography, with Yivi doing the identity authentication.

## Repos to consider before changing this one

- `encryption4all/postguard` is the root of the family: `pg-core` (this backend's
  dependency), `pg-wasm` (behind the frontend's `@e4a/pg-wasm`) and `pg-pkg`, the
  PKG this backend calls. `pg-core` and `@e4a/pg-wasm` have to move in lockstep,
  and `COMPATIBILITY.md` there governs the `/v2` endpoints.
- `encryption4all/postguard`'s `cryptify/` directory is this fork's upstream and
  the layout reference for the backend half. It is Rust-only, so the frontend
  here has no counterpart there. A fix to shared upload plumbing usually belongs
  there first.
- `encryption4all/ibs` holds the identity-based signature schemes the signatures
  come from. It is not a direct dependency, `pg-core` pulls it in, but a change to
  the scheme still reaches this repo.
- `privacybydesign/yivi-frontend-packages` publishes the `@privacybydesign/yivi-*`
  packages the frontend's disclosure session uses.

## Where the operational knowledge is

Not in this file. The config keys, the build and test commands, the
dependency-bump traps and the Electron packaging invariants are documented at
<https://docs.postguard.eu/repos/pdf-signature.html> (source repo
`encryption4all/postguard-docs`; the page lands when postguard-docs#127 merges,
and the link does not resolve before that). A durable check an agent should be
held to is a rule in the host's rule bundle, not a section here.

The corpus this file used to be is in git history: 4,811 bytes at
`795cebe419f04df841930aab287966792e283f0f`, the last revision carrying it
(`git show 795cebe:CLAUDE.md`).

This repo has no CI, so nothing gates a push. `cryptify-front-end/test/claudeMd.test.js`
holds this file to 4,000 bytes whenever the suite is run.
