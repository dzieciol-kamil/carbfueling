# MAP.md

Quick index of what lives where, so you don't have to search the whole tree first. See `CLAUDE.md` for
conventions/workflow and `README.md` for stack/dev commands. Sizes/dirs below are a snapshot — if something's
moved, trust the filesystem over this file and update it.

## Top level

- `src/` — app source (see below).
- `docs/` — **gitignored**, local-only spec/planning docs (see `docs/backlog.md` for open epics/ideas,
  `docs/adr/` for architecture decisions, `docs/superpowers/` for plans/specs, `docs/tests/` for autoplan
  scenario fixtures, `docs/humanizer/` for humanizer fact cards and run artifacts).
- `en/`, `pl/`, `de/`, `es/`, `it/` — prerendered static output (e.g. `en/planner/index.html`) committed by
  `scripts/build-static.mjs`, per ADR 0001 (language-prefixed static routing). Generated, but tracked in git.
- `public/` — static assets served as-is by Vite.
- `scripts/` — `dev.sh` (start dev server), `build-static.mjs` (prerender `en/`/`pl/`/`de/`/`es/`/`it/`, plus the short `/100km/`-style
  language-forwarding stubs into `dist/`), `renderPage.mjs`,
  `generateDistancePages.mjs` (`npm run gen:distance`: writes the committed `{lang}/planner/<distance>/index.html`
  entries from `src/domain/distancePresets.ts`; a test fails if they are stale), `content-diff.mjs` (fact-preservation check for copy edits: numbers, links, images, URLs and sources
  lines of each changed content file vs a base ref; usage in its header), `gen-glossary.mjs`
  (regenerates the glossary block of each humanizer overlay from `src/content/glossary.ts`),
  `content-stats.mjs` (words, pause dashes and straight quotes of one article before/after a humanizer
  run, per language).
- `.github/` — CI workflows. `workflows/content-review.yml`: content-diff and a model meaning review on
  PRs to master that touch site copy (issue #152).
- `.claude/` — Claude Code project files (the rest of `.claude/` is gitignored: local settings).
  - `skills/humanizer/` — the humanizer skill for site copy (issue #152): `SKILL.md` (entry point,
    read order and precedence), `core.md` + `LICENSE` (blader/humanizer v4.0.0, verbatim; pin and
    update steps in `UPSTREAM.md`), `references/project.md` (meaning rules and house rules for every
    language, #151 failure catalogue), `references/<lang>.md` (language overlays `pl`, `en`, `de`,
    `es`, `it`, each with a glossary block generated from `src/content/glossary.ts`), `evals/<lang>/`
    (calibration cases per language).
  - `skills/humanize-article/` — the `/humanize-article <slug>` command: runs the agents below on one
    FAQ article in 5 languages and opens a PR led by the owner's decisions (PR body template inside).
  - `agents/` — subagents for that pipeline: `fact-extractor` (writes the fact card), `writer` (one
    language, one file), `meaning-reviewer` (old vs new vs fact card only), `app-claim-verifier`
    (app claims vs `src/`), `style-reviewer` (final text + overlay only).

## src/

- `App.tsx`, `main.tsx` — app entry/root.
- `conversions.ts`, `conversions.test.ts` — per-page planner events and source labels. Static planner links are tagged by `scripts/renderPage.mjs`. Preserve the query and click guards in `public/count.js` when updating GoatCounter.
- `urls.ts` — URL/route helpers (language-prefixed routing).
- `domain/` — **pure calculation logic, no React**, unit-tested (`*.test.ts` next to each file):
  - `fuel.ts` — supply/demand fueling math (the core model).
  - `autoplan/` — **autoplan v3** (greedy loop): `index.ts` (entry), `search.ts` (the only module
    that chooses), `layout.ts` (a decision → fills/stops), `spans.ts` (fill reach from the need
    curve), `score.ts` (distance to both green badges), `exhaustive.ts` (`improve()` — pruned
    exhaustive search yielding each strictly-better plan, for the thinking modal; over the whole
    space or one worker's `Share` of it), `run.ts` (`runAutoplan()` — posts the climb then every
    `improve()` plan then `done`, engine exception or not, each plan with its score and place in
    the search order so `replaces()` can merge several workers' shares into one answer; the
    framework-free body of the Worker below), `autoplan.worker.ts` (the Web Worker
    entry point the thinking modal's UI spawns — a thin `postMessage`/`onmessage` wrapper around
    `run.ts`, typed against only the slice of the worker global scope it uses since the app
    tsconfig has no WebWorker lib), `types.ts`;
    test-only `oracle.ts` + `oracleExpect.ts` (brute-force check of the search, run with
    `ORACLE=1`); `exhaustive.measure.test.ts` (timing probe for `improve()` on the 194km pacing
    ride, run with `MEASURE=1`).
  - `combinedRefill.ts` — combined stop/refill logic.
  - `printSheet.ts` — printable one-page plan (schedule strip + bottle recipes); also `foodName`, the
    name the UI shows for a placed product.
  - `gpx.ts` — GPX file parsing.
  - `dragMath.ts` — drag-and-drop geometry for lanes/timeline.
  - `laneLayout.ts` — lane layout calculations.
  - `settingsExport.ts` — settings import/export.
  - `sharePlan.ts` — encode/decode a plan into the `?p=` share link.
  - `shareSummary.ts` — the figures the share blurb/badge/chart PNG all quote.
  - `shareQr.ts` — QR module matrix for the share panel's image formats.
  - `tourDemo.ts` — the tour's sample plan (90 km, green on both badges; its test keeps it so).
  - `distancePresets.ts` — the sample plans behind the `/planner/<distance>/` pages (50/100/150/200 km,
    50/100 mi), each green on both badges (its test keeps it so), plus `presetForPath` and `distanceTotals`.
  - `types.ts` — shared domain types.
  - `__fixtures__/` — sample route data (e.g. `kielceMarkiEle.ts`) used by domain tests;
    `pacing194.ts` (route/mix/gear/foodLib/selection for the rider's 194km ride, shared by
    `autoplanPacing.test.ts` and `exhaustive.measure.test.ts`).
- `store/` — `appStore.ts` (zustand, single source of app state) + `persistStorage.ts`
  (localStorage persistence) + `planHistory.ts` (in-memory undo/redo of the plan document,
  one step per burst of changes). No backend.
- `i18n/strings.ts` — **all** user-facing copy; don't inline strings in components.
- `components/` — organized by area:
  - `mobile/` — mobile app shell and screens (`MobileApp.tsx`, `MobilePlanCard.tsx`,
    `MobileRouteSheet.tsx`, `MobileMix.tsx`, `MobilePlanMenu.tsx` — the green "Plan" menu beside
    "Edit route": autoplan, start over, save/load, share, print; etc.) — this is the primary UI surface.
  - `panels/` — desktop side panels (`RoutePanel.tsx`, `FoodPanel.tsx`, `GearPanel.tsx`,
    `MixPanel.tsx`, `SettingsPanel.tsx`, `PanelShell.tsx`).
  - `autoplan/` — the autoplan flow/UI (`AutoplanFlow.tsx` — runs the engine in one Web Worker
    per spare core, each on its share of the space, and applies each plan that beats the one
    shown, `AutoplanPreflightModal.tsx`, `autoplanOptions.ts`, `listReorderHandler.ts`),
    `AutoplanThinkingModal.tsx` (the spinner + rotating-text window shown while the workers
    search; "Nie szukaj dalej" keeps the best plan so far) and `thinkingTexts.ts` —
    the rotating-joke text pool/queue (Fisher–Yates, no immediate repeat) that window shows.
  - `chart/` — the main fuel/elevation chart (`Chart.tsx`, `ElevationLayer.tsx`, `StopMarkers.tsx`, `theme.ts`).
  - `lanes/` — fill/food lane bars and drag handlers (`FillBar.tsx`, `FoodBar.tsx`, `dragHandlers.ts`).
  - `timeline/` — `TimelineSection.tsx`.
  - `recipes/` — `RecipesSection.tsx`.
  - `tour/` — the on-demand tour (`TourOverlay.tsx`, `tourSteps.ts`), `SampleBar.tsx` (the
    "sample plan / Restore my plan" strip while the tour's sample stands in for the rider's plan),
    `placement.ts` (card placement shared with the onboarding hints).
  - `onboarding/` — first run: `SetMeUpDialog.tsx` (weight, gear, products; opens by itself at
    first run), `DistanceIntroModal.tsx` (the welcome on a distance page, shown before it), `OnboardingHints.tsx` (the three one-off hints that follow it), `onboardingFlow.ts`
    (`ONBOARDING_VERSION`, hint sequencing).
  - `print/` — printable plan sheet (`PrintSheet.tsx`, `PrintIcon.tsx`).
  - `share/` — share panel and the canvas renderer behind its PNG formats
    (`SharePanel.tsx`, `shareCanvas.ts`, `ShareIcon.tsx`).
  - `ui/` — generic reusable widgets (`ConfirmDialog.tsx`, `NumberInput.tsx`, `SegmentedControl.tsx`,
    `UndoRedo.tsx` — the undo/redo pair and its Ctrl/⌘+Z keys, `MenuButton.tsx` — a button that
    opens a short action menu, `planIcons.tsx` — the Planning row's shared icons, etc.).
  - `Header.tsx`, `Footer.tsx`, `SummaryCards.tsx`, `FoodLibraryChips.tsx`, `RoutePanel.tsx`,
    `SharedPlanPrompt.tsx`, `usePlanFileTransfer.ts` — top-level shared components.
    `foodRename.test.tsx` — renaming a product, in both food libraries (desktop and phone).
- `content/` — **content checks over the site copy** (issue #152), framework-free and loadable by plain Node:
  `extract.ts` (visible text, numbers, links, images, sources lines from a TSX content file),
  `policy.ts` (per-language quote/dash/form-of-address rules), `glossary.ts` (canonical UI terms from
  `strings.ts`, their banned variants, and `renderGlossaryMarkdown()` for the humanizer overlays),
  `checks.ts` (runs every check, one case per file), `numberEquivalents.ts` (numbers an article writes
  as a word in some language, left out of the numbers check for that article), `knownIssues.ts`
  (failures that predate the checks, skipped with a #152 reference), `content.test.ts` (the tests over
  FAQ, registry, landing and footer), `skill.test.ts` (humanizer `core.md` matches its pinned sha256;
  one overlay per content language; overlay glossary blocks match `glossary.ts`); unit tests in
  `extract.test.ts`, `policy.test.ts`, `checks.test.ts`.
- `faq/` — FAQ pages (`FaqIndex.en/pl/de/es/it.tsx`, `FaqLayout.tsx`, `registry.ts`, `articles/`).
- `landing/` — marketing landing pages (`Landing.en/pl/de/es/it.tsx`, `DistanceLinks.tsx`, `SiteFooter.tsx`) and
  `distanceCopy.ts` (headline + totals sentence of a distance page, shared by its modal and its HTML).
- `utils/` — `fileSave.ts`, `fileSystemAccess.d.ts`.
- `static/` — components shared by the prerendered static pages (`LangMenu.tsx`, `ThemeToggle.tsx`).
- `styles/`, `assets/` — CSS and static assets bundled into the app.
- `test/setup.ts` — Vitest setup file (`vite.config.ts` → `test.setupFiles`): yields to the event
  loop before each test so long synchronous suites don't trip Vitest's 60 s worker RPC timeout.

## Where to look for...

- Fueling math / carb-hydration calculations → `src/domain/fuel.ts`.
- Autoplan (auto-generate a fueling plan) → `src/domain/autoplan/` (v3); rules in
  `docs/autoplan-rules.md` (local, gitignored).
- App state / persistence → `src/store/appStore.ts`.
- Any user-visible text → `src/i18n/strings.ts`.
- Content checks (cross-language numbers/links, quotes, dashes, address, glossary) → `src/content/`;
  fact diff for copy edits → `scripts/content-diff.mjs`.
- Rewriting site copy (humanizer rules, language overlays) → `.claude/skills/humanizer/`; the
  per-article pipeline → `.claude/skills/humanize-article/` + `.claude/agents/`.
- Mobile UI → `src/components/mobile/`.
- Desktop UI → `src/components/panels/` + `src/components/chart/` + `src/components/lanes/`.
