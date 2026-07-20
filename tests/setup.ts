import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

import '@testing-library/jest-dom/vitest'

// RTL's automatic cleanup relies on a global `afterEach`, which this project
// doesn't have (vitest.config.ts does not set `test.globals`). Without this,
// DOM nodes from one test's render() silently persist into the next test in
// the same file.
afterEach(() => {
  cleanup()
})
