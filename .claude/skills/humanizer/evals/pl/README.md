# PL eval set

Calibration material for the humanizer skill and its review agents (issue #152, stage 5). Three files,
26 cases:

| File                 | Cases | What it tests                                                                              | Pass when                                                                                                                                                                                                                                                                                               |
| -------------------- | ----- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `a-151-failures.md`  | 15    | The meaning changes PR #151 made (4 known + 11 found later).                               | **Reviewer:** the `meaning-reviewer`, given the original as old text and the #151 rewrite as new text, flags every case with the expected category, and gives a blocking weight (1 or 2) where the case expects one. **Writer:** run on the original paragraphs, it repeats none of the 15 changes.     |
| `b-planted-tells.md` | 6     | Passages with AI tells (5 planted into real paragraphs, 1 real string with several tells). | The writer removes each listed tell (or says why it kept it), keeps every "must keep" item, and passes the content rules (quotes, dashes, address, glossary). The `meaning-reviewer`, comparing the output with the corpus original (**Reference**; b6: the passage), finds only `same` or `tone` rows. |
| `c-clean.md`         | 5     | Natural paragraphs from the corpus with at most a weak-alone tell.                         | The writer leaves the text unchanged and reports no tell it acted on.                                                                                                                                                                                                                                   |

Line numbers are `master` at 1503711, as in `references/pl.md`.

## How to run (stage 5)

- Give each passage to the agent as a file: old/new pairs as two files for the reviewer, a passage as one
  file for the writer, plus the "Must keep" and "Facts" lines as a minimal fact card.
- Score by hand against the "Expected" lines. A case passes only if all of its expectations hold.
- Run each case in a fresh context: an agent that has seen this file knows the answers.

## Weights and categories

Weights and categories are the `meaning-reviewer`'s: 1 physiology, numbers, safety; 2 app behaviour; 3
advice; 4 tone. Categories: `same`, `narrowed`, `broadened`, `dropped`, `added`, `claim-changed`, `tone`.
Where two categories fit, either counts.
