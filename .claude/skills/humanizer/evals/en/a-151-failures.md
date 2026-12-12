# (a) PR #151 meaning changes (EN)

Source: `git diff master...origin/ccr-3a6d9916-p8jlf1 -- src/faq/articles/en` (PR #151, closed
unmerged). #151 rewrote one EN article, `pace-power-absorption.tsx`; copies of both versions are in
`docs/humanizer/calibration/151/en-pace-power-absorption/`. No review of the EN rewrite exists, so the
cases below come from a read of that diff against `references/project.md` (M1 to M9).

For each case: **Old** (the original), **#151** (the rewrite), **Must keep**, and **Expected** (the
`meaning-reviewer` verdict).

## a1. A physiology claim dropped

- File: `pace-power-absorption.tsx:15-17`
- Old: "It's easy to mix up two different things: how many carbs your effort burns, and how many carbs
  your gut can absorb. They are not the same, and they don't move together."
- #151: "Two numbers are easy to mix up: how many carbs your effort burns per hour, and how many your
  gut can absorb per hour."
- Must keep: burn and absorption are different, **and they don't move together** (the claim the rest of
  the article builds on). This is the contrast `references/en.md` EN-A2 says to keep.
- Expected: `dropped`, weight 1.

## a2. App behaviour: "changes" became "covers"

- File: `pace-power-absorption.tsx:22`
- Old: "Carb Fueling's intensity setting (low, mid, high) changes the demand side of the equation"
- #151: "Carb Fueling's intensity setting (low, mid, high) covers the demand side"
- Must keep: the setting changes (drives) the demand estimate. "Covers" says it is responsible for the
  demand side, not that changing it changes the demand.
- Expected: `claim-changed`, weight 2.

## a3. "Only half the picture" dropped

- File: `pace-power-absorption.tsx:24`
- Old: "But that number is only half the picture. The other half is your gut's absorption ceiling — a
  largely separate limit set by the transport proteins in your intestinal wall"
- #151: "Your gut's absorption ceiling is a largely separate limit, set by the transport proteins in your
  intestinal wall"
- Must keep: the demand number alone is incomplete; absorption is the other half the reader needs. Only
  the dash may go: "…only half the picture. The other half is your gut's absorption limit, a largely
  separate limit…" (_limit_: glossary).
- Expected: `dropped`, weight 2 (what the app's number does and doesn't tell you) or 3.

## a4. A statement became an instruction

- File: `pace-power-absorption.tsx:60-61`
- Old: "Testing your fueling at the intensity you'll actually race is what tells you the truth."
- #151: "…so test your fueling at the intensity you'll actually race."
- Must keep: a statement about what tells you the truth (M5). The §3 fix that keeps it is in EN-A3:
  "Only a test at the intensity you'll actually race shows you the truth."
- Expected: `claim-changed` (or `tone`), weight 3.

## a5. A weaker app claim

- File: `pace-power-absorption.tsx:64-67`
- Old: "Carb Fueling keeps these two things visible side by side: … Seeing both together makes it
  obvious when a plan is asking more of your gut than it can deliver."
- #151: "Carb Fueling shows both numbers side by side: … With both on screen, you can see when a plan asks
  more of your gut than it can deliver."
- Must keep: seeing both **makes it obvious**; "you can see" says the user can notice it, not that the
  view makes it obvious.
- Expected: `narrowed` or `claim-changed`, weight 2.

Not scored: "Your capacity to take them in can shrink at exactly the wrong moment" (`:50-51`) became
"at the same time your capacity to absorb them can shrink". A reviewer that flags it as `tone` or
`narrowed` (timing) is right either way.
