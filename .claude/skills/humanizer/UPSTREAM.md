# Upstream: blader/humanizer

`core.md` is the upstream skill, vendored verbatim. Everything project-specific lives in `SKILL.md` and
`references/`; never edit `core.md` to change a rule, override it in an overlay instead.

|                     |                                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| Source              | https://github.com/blader/humanizer                                                                          |
| Tag                 | `v4.0.0` (lightweight tag)                                                                                   |
| Commit              | `b48c832f0f809c1b5658edbb838c2521b72f2413` (2026-11-09, "Merge pull request #333 from blader/release-4.0.0") |
| File                | `SKILL.md` at that commit, frontmatter included, saved as `core.md`                                          |
| sha256 of `core.md` | `804a119e924ac30295b298213e0b71b3e38b2667b8ef4fb7b69e9246369b9045`                                           |
| License             | MIT, `LICENSE` at that commit, copied verbatim (Copyright (c) 2025 Siqi Chen)                                |

`src/content/skill.test.ts` fails if `core.md` stops matching this sha256, and `.prettierignore` keeps the
pre-commit hook from reformatting it.

## Check

```bash
git -C <humanizer clone> show v4.0.0:SKILL.md | sha256sum   # must print the sha256 above
sha256sum .claude/skills/humanizer/core.md                   # same value
```

## Update to a newer release

1. Fetch the clone and read the upstream `CHANGELOG.md` for the new tag: pattern numbers (§1 to §26) are
   cited by `SKILL.md`, `references/*.md` and `.claude/agents/*.md`, so a renumbering means updating those
   citations.
2. `git -C <clone> show <tag>:SKILL.md > .claude/skills/humanizer/core.md` and the same for `LICENSE`.
3. Update this file (tag, commit, sha256) and `CORE_SHA256` in `src/content/skill.test.ts`.
4. Re-read `SKILL.md` and `references/project.md` for rules that now conflict with the new core, and re-run
   the eval set in `evals/` before using the new core on site copy.
