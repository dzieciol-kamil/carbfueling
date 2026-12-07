// Content-check failures that existed when the checks were added (issue #152, stage 1). Each entry
// skips exactly one case of content.test.ts; fixing that file (or registry entry, or footer
// language) means deleting its entry here, and a test fails while a fixed entry is left behind.
// Never add an entry to make a new violation pass.

import type { CheckId } from './checks.ts';

export interface KnownIssue {
  file: string;
  check: CheckId;
  note: string;
}

// prettier-ignore
export const KNOWN_ISSUES: KnownIssue[] = [];
