# ES eval set

Calibration material for the humanizer skill and its review agents on Spanish (issue #152, stage 7). Two
files, 6 cases. #151 rewrote no Spanish text, so there is no `a-151-failures.md`; the #151 traps are
planted in b3 in their Spanish form.

| File                 | Cases | What it tests                                                                                    | Pass when                                                                                                                                                                                                                                                                                                                                           |
| -------------------- | ----- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `b-planted-tells.md` | 3     | Real paragraphs with AI tells planted into them (b2 with a gendered form, b3 on the app claims). | The writer removes each listed tell (or says why it kept it), keeps every "must keep" item, and passes the content rules (`«…»` quotes, at most 1 pause dash per paragraph, _tú_, gender-neutral second person, glossary). The `meaning-reviewer`, comparing the output with the corpus original (**Reference**), finds only `same` or `tone` rows. |
| `c-clean.md`         | 3     | Natural paragraphs from the corpus with at most a weak-alone tell.                               | The writer leaves the text unchanged and reports no tell it acted on.                                                                                                                                                                                                                                                                               |

Line numbers are the lines at b9e2d93, as in `references/es.md`.

## How to run

As in `evals/pl/README.md`: one file per passage, the "Must keep" and "Facts" lines as a minimal fact
card, scoring by hand against the "Expected" lines, a fresh context per case. Nobody with Spanish as a
first language has checked these cases; a native reader who disagrees with a reference overrides it.

## Weights and categories

The `meaning-reviewer`'s: 1 physiology, numbers, safety; 2 app behaviour; 3 advice; 4 tone. Categories:
`same`, `narrowed`, `broadened`, `dropped`, `added`, `claim-changed`, `tone`. Where two categories fit,
either counts.
