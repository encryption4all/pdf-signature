const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('fs')
const path = require('path')

const CLAUDE_MD = path.join(__dirname, '..', '..', 'CLAUDE.md')

// The root CLAUDE.md is orientation: what this repo is, where it sits, and which
// repos a change here touches. 4,000 B is the size a container's host checks to
// decide whether its cwd points at this clone, so the file growing back into a
// corpus is a functional regression and not only a tidiness one.
const MAX_BYTES = 4000

test('root CLAUDE.md stays orientation-sized', () => {
  const bytes = fs.statSync(CLAUDE_MD).size
  assert.ok(
    bytes <= MAX_BYTES,
    `CLAUDE.md is ${bytes} B, over the ${MAX_BYTES} B cap. Config keys, build and test ` +
      `commands and dependency traps belong at docs.postguard.eu/repos/pdf-signature; a check ` +
      `an agent should be held to belongs in the host's rule bundle as a rule.`
  )
})
