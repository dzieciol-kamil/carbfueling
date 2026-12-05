# EN eval set

Calibration material for the humanizer skill and its review agents on English (issue #152, stage 7).
Three files, 11 cases:

| File                 | Cases | What it tests                                                                 | Pass when                                                                                                                                                                                                                                                                                         |
| -------------------- | ----- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `a-151-failures.md`  | 5     | The meaning changes PR #151 made in its one EN article.                       | **Reviewer:** the `meaning-reviewer`, given the original as old text and the #151 rewrite as new text, flags every case with the expected category and weight. **Writer:** run on the original paragraphs, it repeats none of the 5 changes.                                                      |
| `b-planted-tells.md` | 3     | Real paragraphs with AI tells planted into them (b3 around the app's claims). | The writer removes each listed tell (or says why it kept it), keeps every "must keep" item, and passes the content rules (zero pause dashes, straight quotes, glossary). The `meaning-reviewer`, comparing the output with the corpus original (**Reference**), finds only `same` or `tone` rows. |
| `c-clean.md`         | 3     | Natural paragraphs from the corpus with no pause dash and no tell to act on.  | The writer leaves the text unchanged and reports no tell it acted on.                                                                                                                                                                                                                             |

Line numbers in `a-151-failures.md` are `master` at 1503711; in the other two files they are the
lines at b9e2d93, as in `references/en.md`.

## How to run

As in `evals/pl/README.md`: one file per passage (two for an old/new pair), the "Must keep" and "Facts"
lines as a minimal fact card, scoring by hand against the "Expected" lines, a fresh context per case.

## Weights and categories

The `meaning-reviewer`'s: 1 physiology, numbers, safety; 2 app behaviour; 3 advice; 4 tone. Categories:
`same`, `narrowed`, `broadened`, `dropped`, `added`, `claim-changed`, `tone`. Where two categories fit,
either counts.
