## [3.8.3] — 2026-12-24

- The version shown in About is the version you are running. The build now stops if the files disagree.

## [3.8.2] — 2026-12-24

- CookCap now opens without internet after a single visit. Before, some parts were saved only on the second visit, and losing the connection early showed an error page.
- The recipe count in the documents is right: 806.

## [3.8.1] — 2026-12-24 · One object per app

- The allergy warning is now the first thing on a recipe and on the "gather" screen in cooking mode. It used to sit below the story, easy to miss.
- Everyone you tick under "Cooking for" is checked in every mode, not only in Mother mode.
- New gallery pictures of the inner screens.

## [3.8.0] — 2026-12-24 · One object per app

- New splash and welcome screens built around a copper pot, modelled and rendered for this app in Blender.
- A cookbook with no cover photo now has the copper pot on its cover.
- Checked at phone, short phone, tablet and computer sizes, in light and dark.
- Allergy safety: allergens are now also read from each recipe's ingredient list. Shellfish, peanut, sesame, nuts, fish and more were missing on many recipes.
- You can now avoid peanut, fish, soy and sesame too. "Eggs" in saved profiles works again, and the warning shows in every mode.
- Hidden: Montreal Smoked Meat. It uses curing salt but gave no safe amount.
- Safer kitchen steps: marinate chicken in the fridge, do not rinse raw chicken, and shorter fridge times for two dishes.
- "Log this" now counts one serving as one serving. It used to divide by the whole recipe.
- "Make it healthier" shows only on recipes with real swaps, and uses their numbers.
- Calories that did not fit the recipe's own protein, carbs and fat are worked out again and marked as an estimate.
- Vegetarian recipes no longer list chicken stock or lard. Vietnamese parcels with chicken moved to World.
- The app no longer suggests a calorie cut for under-18s or for people who are underweight.

## Motion craft — 2026-11-26

- Motion contract: this app does **not** vendor Cap design-system CSS; fleet source of truth is `Cap-Apps/capricorn-tooling/shared/design-system/MOTION.md` (`--cap-dur-*`, app-shell instant reveals via `data-cap-app="1"`).

## Gallery regen — 2026-11-26 (Wave 2)

- Real Playwright capture via `npm run gallery` (static `out/` on :3456) — **234** PNGs under `docs/gallery/` (89 indexed shots / 37 dark in manifest).
- Manifest `capturedAt` **2026-11-25T20:16:59.611Z** → `docs/screenshots/gallery/gallery-manifest.json`.

## [Unreleased]

## [3.7.8] — 2026-10-25

### Fixed
- Service worker `clients.claim()` on activate so the page is controlled after first install — offline navigations hit the cache (no more splash/chunk pause)

### Marketing
- Static site: `landing.html`, `pitch.html`, `presentation.html`, `support.html`, `privacy.html`, `terms.html` + shared `public/site/site.css` (HIG tokens, copper accent)
- Walkthrough slot with captions (`public/site/walkthrough.vtt`); capture via `bash qa/marketing/capture.sh`
- README / HANDOVER / PRESENTATION synced to 3.7.8 and 790-recipe catalog count

## [3.7.7] — 2026-10-25

### Fixed
- Offline reload: SW precaches index HTML plus linked JS/CSS so the book boots past splash
- Go-to-page popover: opaque body portal (no glass ghost over contents)
- Sheets/drawers sit above the glass page bar; safe-area bottom padding
- Cover Add photo secondary button + small-caps AA (foil on title only)
- Search keyboard hints only on `(hover:hover)` + `(pointer:fine)`

## [3.7.6] — 2026-10-25

Prod-ready contrast (HIG 3 audit):

- System theme resolves to `data-theme=light|dark` so HIG `--label` / `--glass` match chrome under OS dark
- Cover foil AA on cream parchment (solid deep gold) and dark leather (brighter foil stops)
- Recipe hero cuisine lifted on photo scrims
- Page bar Tabs / page index use `--label` (was `--label-2` @ 4.49:1 on warm glass)
- `public/VERSION.json` kept in sync with root; SW `cookcap-v376`
- Evidence: `qa/prod-ready/`

## [3.7.5] — 2026-10-25

- HIG 3 design system: `src/design/{tokens,system,cookcap}.css` + kit Sheet
- Copper `--tint` / `--tint-text` (Jia Cooks brand); floating glass page bar
- iOS ScrollLock (`position:fixed` + restore); SW no auto skipWaiting/clients.claim
- Favorites / Shopping sheets: grabber + Cancel/Title/Done
- `scripts/ios-behaviour-check.mjs`; evidence in `qa/hig/`

## [3.7.4] — 2026-10-21

- HIG v7: iOS tokens / native feel; Dynamic Type & hit targets where applicable
- Real-people stories live on hub (`/apps/<slug>/` + `/stories/`)
- Pitch/presentation/README synced to 3.7.4

## 3.7.3 — 2026-10-19

Perfection Loop v5 §2 a11y (copper everywhere):

- Light Editorial copper `--cc-c2683c` → `#8f4520` (was `#a9542c` @ 5.26:1 solid — still failed dresser 88% white-mix buttons ~4.18:1 and copper text on parchment ~4.07:1)
- SW → `cookcap-v46`

## 3.7.2 — 2026-10-19

Perfection Loop v5 §2 a11y (dresser chrome follow-up):

- Dresser onboarding header uses always-light parchment chrome + `#1f1814` ink (fixes AA on Editorial night paper; removes brittle `text-[color:var(--cc-1a120e)]` overrides)
- Light Editorial copper fill remains `#a9542c` (white text ≥4.5:1)
- SW → `cookcap-v45`

## 3.7.1 — 2026-10-16

Perfection Loop v5 §2 a11y:

- Light Editorial copper fill `#a9542c` (white text ≥4.5:1; was `#c2683c` @ 3.93:1)
- Dresser chrome product name + progress label explicit ink contrast
- SW → `cookcap-v44`

## 3.7.0 — 2026-10-15

Editorial **night paper** dark mode (Perfection Loop v4).

- Appearance → Dark now switches default Editorial skin (warm near-black paper `#17140f`, cream ink `#efe6d6`, muted gold rules) — not only Modern
- Auto follows system `prefers-color-scheme` for Editorial
- `skinSupportsThemeToggle` includes `editorial`; cover leather follows night paper
- Photos unchanged; semantic feedback colors tuned for WCAG AA on night paper
- Gallery schemes: `light` + `dark`; SW → `cookcap-v43`

## 3.6.1 — 2026-10-14

- Harden hydration against React #418 on live Pages (edition/ideas gated until post-mount)
- SW → `cookcap-v42`

## 3.6.0 — 2026-10-14

Perfection Loop v3 finish release (Wave A).

- CK-V3-1: Fix React hydration #418 — client-only kitchen ideas + Appearance portal mount gate
- CK-V3-2: Page-scrub tap target ≥44px on android; hide ±5 jumps below `sm`; on-demand file inputs; NameGate min-h-11
- CK-V3-3: Publish `public/VERSION.json` on Pages export
- CK-V3-4: Phase 0 `finish/cookcap-stepR` already on main lineage
- SW → `cookcap-v41`

## 3.5.1 — 2026-09-15
- C-16: Remove `scripts/tmp-ff/` Google Fonts scratch files.
- C-20: Set `window.__APP_READY__` when splash dismisses (first real screen).

## [3.5.0] — 2026-09-15

- Tier 1 finish (COOK-P1): header no-truncate + book title ≥600px; hero eyebrows sans 12px; Prep clock / Cook pot / Cal flame; single “Nutrition values are estimates.”; `getCatalogRecipeCount()` shared by cover, contents, About; name gate live title preview; scrubber/counter spacing; images.lock `license`+`attribution`; privacy.html; finish e2e scaffold
- SW `cookcap-v39`

# Changelog

## 3.4.1 — 2026-08-04

### Feat
- **Animation bible §9 micros** — heart spring+glow; star stagger 40ms + bounce; step ✓ pop + strike clip; fly-to-cart + badge bump; servings odo + qty flash; quick-facts / spice-pip stagger; `micro-press` settle
- Shared tokens in `src/lib/motion.ts` (`flyToCart`, `CART_BUMP_EVENT`, `EASE_SPRING`); Shell `[data-cart-fly-target]`
- Reduced-motion: instant state, no fly/pop

### Docs
- `scripts/record-onboard-flip.mjs` + `npm run record:onboard-flip`
- Proof: `docs/gallery/recordings/onboard-flip.webm` + metrics (ceremony avg **16.66ms ≈ 60fps**, `longTasksOver50: 0`)

### Chore
- SW → `cookcap-v38`

## 3.4.0 — 2026-08-04

### Fix
- **Type scale** — recipe body ≥16px; UI floor ≥12px (`--text-floor`); sticker/tab/chrome labels raised
- **Tap targets** — interactive hits ≥44px (heart, stars, steps, steppers, chips, scrub track, shopping rows)
- **What's new** — corner toast, deferred, backdrop-dismiss; never covers recipe hero
- **Recipe hero** — stronger scrim, title clears heart (`pr-14`)
- **Paper tabs** — short stickers for World/Europe/Breakfast/Veg; wider rail; active lift; no clip

### Feat
- Page-flip depth cues tuned (shade/curl/thickness/bend)
- Micro-press + heart glow tokens (RM-safe)

### Docs
- `docs/cursor-polish-v3.4.md`; gallery + pack sync

### Chore
- SW → `cookcap-v37`

## 3.3.2 — 2026-08-04

### Feat
- **Cover open (animation bible §6)** — leather hinge `rotateY 0→−160°` over 620ms `--e-page`; paper inside cover past −90°; cast shadow peaks mid-swing; right-edge page fan (4 sheets, 20ms stagger); spine gutter deepens
- Reduced-motion: 200ms cross-fade cover → first spread

### Docs
- Capricorn + HANDOVER sync
- Full pack + gallery regen (desktop/mobile + checkpoints)

### Chore
- SW → `cookcap-v36`

## 3.3.1 — 2026-08-04

### Feat
- **Animation bible Act III** — dresser idle (lamp breathe, dust motes, ≤±4° mouse parallax); drawer open break-free + stop bounce (`--e-wood-out` 560ms); close wood-in + thunk recoil + content jiggle (`--e-wood-in` 340ms); content depth settle `translateZ(8)`
- Brass handle hover shimmer; book rise/turn use wood easings

### Docs
- Capricorn + HANDOVER sync for dresser motion ship

### Chore
- SW → `cookcap-v35`

## 3.3.0 — 2026-08-04

### Fix
- **P0 stale-SW crash** — HTML/navigation network-first (`cache: no-store`); `/_next/static/*` cache-first; install precache with `no-store`; `ChunkRecovery` reloads once on `ChunkLoadError`
- Designed `error.tsx` / `global-error.tsx` / `not-found.tsx` (no raw Next overlay)

### Feat
- Animation bible easing tokens (`--e-wood-out/in`, `--e-page`) + `motion.ts` helpers
- Deeper book contact shadow; search empty state editorial polish

### Docs
- Claude master roadmap / SW crash / punchlist / animation bible checked in
- Full gallery regen; catalog honesty **790**

### Chore
- SW → `cookcap-v34`

## 3.2.1 — 2026-08-04

### Fix
- **Even paper wash** — dark/candlelit leaves no longer band grey→black; warm walnut paper matches wood desk
- `.paper-grain` — soft lamp glow + `soft-light` grain + `isolation: isolate`; `min-h-full` on all leaves

### Docs
- Gallery regen (desktop + mobile); REVIEW-PACK / HANDOVER / QA / AUDIT sync

### Chore
- SW → `cookcap-v33`

## 3.2.0 — 2026-08-03

### Feat
- **Wooden reading table** — `.journal-stage` / `.book-table` / desk use `--dr-wood*` (lamp + plank + grain); dresser→reader continuity
- **Paper tabs on wood** — cream face, ink label, hairline + shadow, peel hover; ≥44px
- **Phone wood frame** — header/footer + desk tint; Tabs sheet on wood strip
- **World table catalog** — restore ~567 local recipes as `WORLD_TABLE_RECIPES` (`data-world-table.ts`) + `mdb-*` heroes; chapters european / world / breakfast / vegetarian back; catalog **790**

### Fix
- Contrast — stronger danger/warning tokens; allergen chips + “not medical advice” ≥ critical contrast; footer page count ink on wood chrome
- Story body ≥16px (`text-base`) + drop-cap held

### Chore
- SW → `cookcap-v32`
- `npm run gate:wood` (DOM wood proof, 4 skins + phone)
- Full docs + gallery regen

## 3.1.0 — 2026-08-03

### Feat
- **Page navigation** — footer: Home (cover), ±5 jump, prev/next, scrub **slider**, tap `n / total` → go-to page # dialog
- Flip sound on `goToLeaf` jumps

### Docs
- Full doc refresh for Claude review pack; gallery regen (desktop + mobile)
- HANDOVER / USER_GUIDE / AUDIT / QA / PERF / IA / ROADMAP / PRESENTATION cross-sync

### Chore
- SW → `cookcap-v31`


## 3.0.1 — 2026-08-03

### Fix
- **Honest heroes** — Guacamole no longer shows samosas; `jia-salad` rematched. Foodish bucket no longer maps guacamole/salad/hummus → samosa. Rematch supports `--only=id,…`

### Chore
- SW → `cookcap-v30` (bust cached wrong hero)

## 3.0.0 — 2026-08-03

### Feat
- **P7 Content** — onion achaar + lemon pickle; daal/kebab serve-with rules; related cleanup
- **P8 PWA** — manifest shortcuts (`?open=`), share-target → import, file_handlers → About restore, orientation any
- **P9 Smart Assistant** — parse “30 min yogurt”; rules-based swap ideas; party scale 8/12/20
- **P10 Occasions** — Ramadan / Eid / rainy rails + meal-plan week templates
- **P11 i18n stub** — EN / Roman Urdu chrome labels in Appearance
- **P12 Print** — recipe + Your Kitchen print CSS; Print buttons
- **P13 Multi-device** — merge-or-replace backup restore; guest PIN (browse-only)
- **P14 Harden** — EXIF strip via canvas compress; `docs/SECURITY.md`
- **P15** — hard nos documented (no cloud sync / LLM / AR)

### Docs
- ROADMAP P7–P15; SECURITY; Capricorn

### Chore
- SW → `cookcap-v29`

## 2.7.0 — 2026-08-03

### Feat
- **P5 Cook ritual** — mise en place gate; named step timers + vibrate on done; end screen rate + log meal; Glove mode (bigger targets); “Start cooking” label
- **P6 Data power** — restore backup JSON; local stats in About; IDB rename `jia-cooks` → `cookcap` with one-time migrate; BroadcastChannel on restore

### Docs
- ROADMAP / USER_GUIDE / Capricorn for 2.7.0

### Chore
- SW → `cookcap-v28`

## 2.6.0 — 2026-08-03

### Feat
- **P2 Table** — Serve-with **Add to list** opt-in; bread pairs (naan/roti/paratha); meal-plan week shop can include sides; Collections folders in Your Kitchen
- **P3 A11y** — skip-to-book link; ··· Escape + arrow keys; `forced-colors` / `prefers-contrast` outlines
- **P4 Perf/offline** — drawer `next/dynamic` code-split; offline chip; SW “New kitchen — Reload” toast (no silent activate while browsing)

### Docs
- ROADMAP pillar bump; USER_GUIDE a11y + table; PERF 2.6.0

### Chore
- SW → `cookcap-v27`

## 2.5.0 — 2026-08-03

### Feat
- **Serve with / Goes well with** — optional sides (raita, chutney, kachumber); tag rules + hand links; 6 new snack recipes (~221 catalog)
- **Personal kitchen (IDB v4)** — custom recipe photos, journal cover photo, fork/edit catalog text with restore; customs override catalog by id in `buildLeaves`
- **Mode chooser groups** — The book / Kitchen / Occasions / Health lenses
- Motion tokens `--dur-1…5`; drawers use soft tween (no spring); splash scale+fade
- Recipe body measure ~65ch; quieter desk vignette; empty-state copy polish
- `smoke:product` viewport checks at 320 / 768 / 1920

### Docs
- `docs/ROADMAP.md` phase map + pillar scorecard; IA / PRESENTATION / Capricorn

### Chore
- SW → `cookcap-v26`

## 2.4.6 — 2026-08-03

### Fix
- **Profile delete** syncs `cookcap-active-profile` + `cookcap-cooking-for` localStorage (no ghost IDs after reload)
- **First profile upsert** persists active id to localStorage
- **Mother mode** allergen checks fall back to active profile; Profiles drawer **Cooking for** multi-select
- **Import save** waits for leaves rebuild before `goToRecipe` (no silent miss)
- **First-run gate** blocks book chrome until name path resolves
- Profile create/save errors surfaced (onboard + NameGate + Profiles)
- Profiles / Meal planner close handlers respect edit/pick state; drawer × ≥44px
- CookingMode timer interval no longer recreates every tick
- Search theme chip cycles `system → light → dark`; recent key → `cookcap-recent-search` (+ legacy read)
- Simple onboard Escape confirms before skip (match dresser)

### Docs
- AUDIT / QA / PERF / HANDOVER / README / PRESENTATION / coord-build for v2.4.6

### Chore
- SW → `cookcap-v25`; package-lock name `cookcap`

## 2.4.5 — 2026-08-03

### Fix / Product-standard
- ··· menu order matches IA (shopping/tools before rename; About last)
- Header controls ≥44px (IconBtn / profile / mode)
- Menu items `role=menuitem` + `min-h-11`; More menu `role=menu`
- `smoke:product` gate (IA order, hit targets, no third-party fetch) in CI

### Docs
- Refresh AUDIT / IA-RATIONALE / QA-MATRIX / PERF for v2.4.5

### Chore
- SW → `cookcap-v24`

## 2.4.4 — 2026-08-03

### Fix
- **Hero honesty + lock:** replace Foodish butter-chicken stand-ins (nihari/karahi/qorma/handi/veggie) with FoodFusion plates; fix edamame/tea-eggs/drinks; tip leaves stay generated art
- `images.lock.json` + rematch/fill refuse overwrite without `--force-unlock`

### Chore
- SW → `cookcap-v23`; `npm run lock:heroes`

## 2.4.3 — 2026-08-03

### Fix
- **Contrast pass:** darker ink / brighter dark-skin ink across all skins
- Dresser: parchment card in open drawers; carve/labels/skip readable
- Dresser + Simple onboard chrome (step, Set up later, Back) stronger weight/ink
- Paper tab labels/subs higher contrast

### Chore
- SW → `cookcap-v22`; docs + gallery regen

## 2.4.2 — 2026-08-03

### Fix
- **CI:** serve `out/` under `/CookCap` before `gate:anti-2d`; force dresser via `cookcap-force-dresser` (CI ≤4 cores used Simple onboard)
- RecipeImage skips 404 when no manifest — generated art immediately
- Boot scrub: favorites + history + ratings + notes + meal-plan orphans / `mdb-*`
- Meal planner: scrub dead slots, Clear missing, save errors surfaced
- Recommender `penalties` separate from FitBadge / For You reasons
- `reportStorageError` on recipe rating/notes/shopping save fails
- `removeCustom` cascades favorites/history/ratings/notes/meal-plan/shopping
- About wipe copy matches full clear scope
- Delete 92 orphan `ff-*` hero files not in catalog; ChapterLeaf `type="button"`
- Docs banners (AUDIT / plan-final / rebalance); `measure:perf` rename

### Chore
- SW → `cookcap-v21`

## 2.4.1 — 2026-08-02

### Fix (reliability)
- IndexedDB boot surfaces dismissible `storageError` banner (no silent empty book)
- Mode ↔ leaf remapping via `remapLeafIndex` (For You insert no longer shifts wrong page)
- Heart/Toddler `lowSodium` uses ingredient heuristic (no fake unconditional boost)
- Export includes `mealPlan`; profile delete cascades diary rows
- Scrub orphan / `mdb-*` favorites on load
- Search index cache split (bundled vs customs pool)
- Appearance forces shipped `paper` tabs if legacy LS value
- Import save errors shown; meal planner meta load `.catch`; SW register `console.warn`
- Shopping: green beans → Produce; AssetPreloader skips missing heroes
- Dresser Escape confirms before skip; Contents = one scroll (kitchen not stuck)
- CI: `typecheck` + `gate:recipes` + `gate:anti-2d` before Pages build

### Feat
- Search filter chips ★5…★1 (device-local ratings)

### Chore
- SW → `cookcap-v20`; docs + gallery regen

## 2.4.0 — 2026-08-02

### Feat
- **TheMealDB removed** — catalog back to family editorial only (**215** recipes)
- Deleted `data-themealdb.ts`, `mdb-*.webp` heroes, import/rebalance/audit MealDB scripts
- Dropped empty MealDB-only tabs: european / world / breakfast / vegetarian
- Hero rematch / fetch scripts no longer call themealdb.com
- SW → `cookcap-v19`

## 2.3.2 — 2026-08-02

### Fix
- **Haram food purged** — alcohol (wine/sherry/mirin/sake/beer/rum/brandy/…) + any leftover pork products; **56** dishes out
- Catalog **782**; vinegar / wine-glass serving notes kept
- `import:mealdb` skips haram; log `docs/haram-removal.json`

## 2.3.1 — 2026-08-02

### Fix
- **Removed all pork** (bacon, ham, chorizo, sausage, prosciutto, etc.) — **118** dishes out; catalog **838**
- Heroes + `images.generated.json` scrubbed; `related` links cleaned
- `import:mealdb` skips pork category / ingredients going forward
- Log: `docs/pork-removal.json`

## 2.3.0 — 2026-08-02

### Fix (chapter rebalance)
- Remap MealDB imports via deterministic `chapterMap.ts` (cuisine / meal type / dietary; `meals` = fallback only)
- New paper-tab chapters: **breakfast**, **vegetarian**, **world**, **european**
- No catalog chapter > ~20% (max desserts **19.6%**); was meals **46%**
- Re-runnable: `npm run rebalance:mealdb`

### Chore (photo honesty)
- Stratified sample ≥40 (≥3/chapter): `docs/photo-honesty-pass.json` — **40/40 pass**, TheMealDB bundled thumbs
- `npm run audit:photos`

### Perf (956 scale)
- Chapter lists cap **24** rows; WarmLeafPool = ±1 full prefetch + farther hero shells
- AssetPreloader: SW full catalog, main-thread decode window ±12
- Search: indexed fields + 120 ms debounce
- Probe: `npm run measure:perf956` → `docs/perf-956.json` (9 mounted leaves)
- Paper tabs tightened for 15 chapters

### Chore
- SW → `cookcap-v16`; docs + gallery

## 2.2.9 — 2026-08-02

### Feat (final redesign)
- **Step photos removed** — one hero only; deleted `stepImages.ts`, `public/recipes/steps/*`, rematch step scripts
- **Refined-editorial recipe page** — quick facts under title; Source Serif 4 body; allergen chips AA; 72ch measure
- **+738 TheMealDB recipes** (photo bundled with each dish) → **956 total**; `npm run import:mealdb` / `gate:recipes`
- Wood sheet contrast fix for phone chapter tabs
- Anti-2D + linkage gates green

### Chore
- Gallery regen; docs (`plan-final-redesign`, photos, adding-recipes, coord)
- SW → `cookcap-v15`

## 2.2.8 — 2026-08-02

### Feat (Dresser World)
- **Wooden reading table** — `.journal-desk` uses skin `--dr-wood*` grain + plank seams + lamp pool; book rests on `.book-table` with live `.book-contact-shadow`
- **Paper tabs on wood** — shipped chapter nav (`data-tabs=paper`); phone sheet = wood strip; legacy cloth/index/top/pills kept in code only
- **Reveal → table timeline** (Part 2 §A) — drawer `translateZ→150`, book rise/turn/settle, dresser sinks (`translateY 60` / `rotateX 22`), FLIP handoff, paper-tab peel stagger 40ms; done at **2760ms**
- Onboarding dresser scene wood == reading table wood
- Anti-2D gate: `npm run gate:anti-2d` (perspective / matrix3d / translateZ / walls / contact-shadow / preserve-3d)

### Chore
- Gallery regen (paper tabs, wooden desk, dresser stills); docs sync
- SW → `cookcap-v14`

## 2.2.7 — 2026-08-02

### Fix (onboarding keyboard)
- **`useDialogA11y`** — `onClose` in ref; no longer in effect deps (keystroke no longer re-steals focus / dismisses mobile keyboard)
- Dresser / Simple / NameGate: stable close + `initialFocus: 'none'` so input `autoFocus` holds

### Feat (Dresser v3)
- True 3D pull-out (`rotateX` camera + `translateZ` drawer), carved letterpress question, brass-rimmed paper slot, wooden mode tags
- Timing: open 520ms / close 380ms + 120ms beat; reveal FLIP kept

### Chore
- Gallery: all 4 tab styles × editorial/candlelit (desktop + phone) for owner pick — **default unchanged**
- SW → `cookcap-v13`

## 2.2.6 — 2026-08-02

### Feat / fix (dresser reveal + safe-area chrome)
- **Question inside drawer** — accordion interior (velvet + wood front/handle); no floating VelvetCard
- **Reveal keyframes** — `db-rise` / `db-turn` / `db-settle`; rising cover uses skin `.leather`; FLIP/crossfade onto `.book-frame` (~260ms)
- **Safe-area chrome** — `viewportFit: cover`; `--safe-*` / `--header-h` / `--footer-h`; `--book-h` = `100dvh − chrome − insets`; header/footer clear island + home bar
- Tidy: drop unused `--dr-z-open` / old face-cavity card CSS
- SW → `cookcap-v12`

## 2.2.5 — 2026-08-02

### Feat (The Dresser onboarding)
- **3D dresser first-run** — Welcome → Name → Profile → Mode → reveal book embossed `{Name} Cooks`; drawer SFX when sound on
- **Simple path** — reduced-motion / low-power uses calm full-bleed cards (same steps)
- **Desk z-stack fix** — overlays/Appearance selectable again (removed blanket `.journal-desk > *` z-index)
- **Jia wipe** — Favorites / story / tabs / recipe titles edition-aware; no user-facing Jia
- ModeChooser single disclaimer; drawer backdrop = Escape handler; Appearance portals to `body`
- SW → `cookcap-v11`
- Docs + gallery regenerated (Simple + Dresser stills; demo edition Ayesha)
- Dresser: step-driven drawers (no closeThen lock); interactive cards not under `aria-hidden`

## 2.2.4 — 2026-08-02

### Fix (photo honesty refill)
- **34 / 34** honesty-stripped heroes refilled from FoodFusion catalog (`scripts/fill-heroes-from-foodfusion.mjs`)
- Blur manifest + `@sm` thumbs; credit `FoodFusion`
- Soft stand-ins only where FF has no exact plate (blueberry latte→berry smoothie, edamame→green beans, etc.)
- SW → `cookcap-v10`

## 2.2.3 — 2026-08-02

### Fix (modal overflow)
- **Mode chooser / centered sheets** — Motion `y` no longer fights Tailwind `-translate-y-1/2`; flex-center backdrop + scrollable body so last modes (e.g. Couple / Just-me) stay visible
- Same pattern: Calendar, Meal planner, Log meal
- SW → `cookcap-v9`

## 2.2.2 — 2026-08-02

### Fix (PWA update)
- **SW cache** → `cookcap-v8` (header comment no longer says stale `v2`; grep the `const VERSION`)
- Register path calls `reg.update()` + `SKIP_WAITING` so installed PWAs leave old caches
- Grounding still pure CSS `--book-h` (confirmed live at 1280)

## 2.2.1 — 2026-08-02

### Fix (desktop first paint)
- **Book grounding** — pure CSS `vh` box (`--book-h` + width = h×5/7); no `%` of flex parent. Fresh load at 1280/1440/1920 is big + centered (resize no longer required)
- Cloth tabs — `left: 6px` nudge off fore-edge seam
- SW → `cookcap-v7`

## 2.2.0 — 2026-08-02

### Final ship (punch list + system screens)
- **Cloth tabs** — `width:auto` so labels (“Pakistani”…) no longer clip; origin nudged
- **Linen cover** — light skins (Editorial / Light Book / Modern-light) use cream cover, not muddy leather
- **Splash** — quiet CookCap mark until store ready (~real load + 280ms polish)
- **Welcome** — NameGate step 0: living family cookbook value prop before name
- **About & data** — ··· → About: version, privacy, licenses, export JSON, delete-all (confirm)
- **IA** — ··· ordered identity → tools → sound → About last; Appearance stays top-bar
- Docs: `AUDIT.md`, `IA-RATIONALE.md`, `QA-MATRIX.md`, `PERF.md`; SW → `cookcap-v6`

## 2.1.0 — 2026-08-02

### Appearance system (beautify plan)
- **Skins** — Editorial Cream (default), Candlelit, Light Book, Modern via `data-skin` CSS tokens
- **Chapter tabs** — Cloth (default), Side Index, Top Segmented, Classic Pills via `data-tabs`
- **Reading mode** — Flip (default) vs Fast chapter/recipe jumps
- **Appearance panel** — palette button → live skin/tabs/read; persists `cookcap-skin|tabs|readmode`
- **Brand hierarchy** — header `CookCap` + `— {NAME}'S KITCHEN`; cover personal title + tiny CookCap foil; never "Family Cooks"
- **Desktop grounding** — taller book (`clamp(560–820)`), lamp pool, contact shadow, ultrawide cap 1400px
- **First-run** — book paints first, then warm welcome card over blurred desk
- SW → `cookcap-v5`; gallery appearance matrix `{skin}-{tabs}-cover.png`

## 2.0.1 — 2026-08-02

### Honesty + audit
- **Lighthouse** (live Pages): desktop Perf **96** / A11y **100** / BP **96** / SEO **63** (SEO = intentional `noindex` only). Reports in `docs/lighthouse*`
- **Photo honesty pass** — stripped 34 wrong-dish stock heroes → generated art fallback; report `docs/photo-honesty-pass.json`
- **Estimate labels** — cost shows `~Rs` + grocery estimate hint; macros always labeled estimate vs hand-checked; fit badge / healthier / budget copy tightened

## 2.0.0 — 2026-08-02

### Profiles, modes, nutrition & calendar (phases 1–12)
- **Profiles** — IndexedDB household eaters (biometrics → Mifflin–St Jeor targets); TopBar switcher; manage drawer; optional NameGate steps
- **Modes (data presets)** — Reader (default, untouched book), My Plate, Mother, Budget, Quick, Beginner, Dawat, Ramadan, Toddler, diabetic/heart/fiber lenses, Couple — `ModeDef` registry + recommender
- **My Plate** — fit badges, **For You** leaf after Contents, estimated-macros hint
- **Make it healthier** — swap engine + before/after macros; curated swaps on 28 flagships
- **Log + Calendar** — log meals offline; month rings; planned vs eaten; streaks
- **Mother Mode** — cooking-for multi-select + allergen flags for selected eaters
- **Budget / Pantry** — PKR cost estimates, weekly grocery budget, pantry inventory + cook-from-what-you-have
- **+32 goal recipes** (`goal-*`) with `macrosVerified: true` (breakfast / high-protein / light / budget)
- SW → `cookcap-v3`; docs + gallery updated

### Honest labels
- Macros/costs = estimates unless `macrosVerified`; health modes carry “not medical advice”
- Reader mode stays the pure book when lenses ignored


## 1.5.1 — 2026-08-02

### Fix (mobile + GitHub Pages)
- **Recipe photos 404 on Pages** — `unoptimized` Next Image ignored `basePath`; all hero/step/preload URLs now use `withBase()` (`/CookCap/recipes/...`)
- Manifest + icons metadata prefixed for `/CookCap/`
- SW → `cookcap-v2` (cache bust)
- **Phone reader** — full-bleed leaf (no crushed `aspect-[5/7]` + leather case); hide fore-edge/page-stack on `<640px`; Tabs FAB fixed above footer (no overlap on book)
- Phone chrome: Search + ··· only (Favorites / theme in menu); Tabs in footer (no FAB); header/footer `z-30` so ··· menu not covered by book; install banner at top
- Recipe hero / padding tuned for narrow screens
- Flip: lower horizontal intent (8px), `touch-pan-y` + lock `touch-action:none` while curling

### Honest scope (MASTER_PROMPT)
- Phase **0 stabilize** only this ship (mobile/images/flip/Pages). Profiles / modes / nutrition / calendar (phases 1–12) **not** built yet — still planned in `docs/plan-profiles-modes.md` + `MASTER_PROMPT.md`.

## 1.5.0 — 2026-08-02

### Rebrand
- Product name → **CookCap** (Cap family)
- First-run **name gate** → book title `{Name} Cooks`; ··· → Change book name
- Share links use `?for=Name`; migrates legacy `jia-edition` / theme keys

### Hosting
- Next `output: 'export'` + GitHub Pages workflow (same model as PulseCap/VaultCap)
- SW `cookcap-v1` basePath-aware for `/CookCap/`
- Live target: https://shamikhahmed.github.io/CookCap/

### Docs
- README / HANDOVER / USER_GUIDE / PRESENTATION / gallery synced; `npm run gallery` includes name gate

## 1.4.1 — 2026-08-01

### Fix
- **Mobile book stage** — stop subtracting 10rem width on phone (tabs sheet, no fat rail); book was crushed / looked “not opening”
- **Missing `@sm` heroes** — generated 69 thumbnails (mostly FoodFusion); kills preload 404 storm
- Dialog a11y: shared `useDialogA11y` (focus trap + Escape + restore) on search/drawers/cook/import/tabs sheet
- Cook mode: concurrent timers across steps; reduced-motion springs
- Dead 2P/`spread` API removed from AppStore + BookController
- RecipeImage pulse skeleton while decode
- Lint clean

### Docs
- `PRESENTATION.md` + `docs/gallery/` screen gallery (desktop + mobile); `npm run gallery`
- README / HANDOVER / depth prompt synced to 1.4.1; GitHub repo public

## 1.4.0 — 2026-08-01

### Fixes
- **Page total** — footer waits on IndexedDB `ready`; documents that desktop/phone totals differ when `customs` imports exist (per-origin). Bundled book = **218** leaves (+ customs)
- **Desktop book grounded** — vertically centered, aspect-locked stage using available height; fat right margin for tabs kept
- Safe-area insets for notch / home bar

### Features
- **Meal planner** — week view (IndexedDB meta); assign recipes; “Add week to shopping”
- **Shopping** — aisle grouping (Produce / Proteins / Dairy / Pantry / Other); merge duplicate ingredients
- **⌘K quick actions** — Surprise me, toggle theme, shopping, this week, jump Pakistani
- **Haptic** on successful page turn (`navigator.vibrate`, guarded)
- Drop-cap on Jia’s story; print stylesheet polish; offline.html + SW `jia-v7`
- Private robots.txt; richer OG / icons metadata

### Verified
- Recipe data: **0** duplicate ids, **0** broken `related`, all chapters valid (**203** recipes)
- Favorites chapter already lists live hearts
- `npm run typecheck` green

## 1.3.3 — 2026-08-01

### 3D book depth (physical realism)
- **Fore-edge thickness now scales with remaining pages** — `.book-edge` width is driven by an inline `--edge-w` var computed from reading position (thick block near the start, thinning toward the back cover). CSS transition; instant under reduced-motion.
- **Chapter tabs sit at real depths tied to where you are** — the chapter you're reading extrudes and brightens; already-read chapters recess into the block (`.sticker-tab--recessed`, dimmer/desaturated); upcoming chapters tuck deeper into the remaining stack. Extrusion/tuck/z/elevation derived from `chapterStart` vs `index`; spring eased, instant under reduced-motion. Replaced the old static `DEPTH`/`ELEV` arrays.
- **Page-curl presence** — turning sheet gains a visible paper-thickness edge on the lifting side (`edgeThickness`/`edgeOpacity`) plus a faint bend squash (`bendSquash` scaleX). One curl at a time preserved; chapter hops still curl; no flip-storm.
- **Tablet touch targets** — rail tabs raised to 44px on tablet (rail is finger-driven there).

### Unchanged (guardrails held)
- No scroll-to-turn; scrollbar chrome still hidden; WarmLeafPool neighbor window + AssetPreloader intact; device split (phone sheet / tablet softer edge / desktop fat margin) preserved; no new deps.

## 1.3.2 — 2026-08-01

### Content honesty
- **Step photos rematched** — killed Foodish/LoremFlickr junk (latte→cupcake, bread→dosa, gulab→samosa, KFC→stir-fry)
- Curated Unsplash + MealDB via `scripts/rematch-step-images.mjs`; `fetch-step-images.mjs` disabled
- **Removed** dishonest packs when no honest stock: balushahi, gulab-jamun, kheer, cupcakes, chocolate-orange-swirl, nihari-*, pakistani-stew, simple-buns
- Kept **45** CORE recipes with dish-correct step photos (~120 files); map paths verified on disk
- All **54** CORE family recipes still in catalog; **203** total recipes

### UX
- Scrollbar chrome fully hidden (scroll still works)

### Docs
- `docs/photos.md`, HANDOVER, README; Claude Code depth prompt: `docs/claude-code-depth-prompt.md`

## 1.3.1 — 2026-08-01

### Performance
- **Flip warm** — on enter, idle-preload every recipe hero (`webp` + `@sm`) and step photos into browser + SW (`CACHE_URLS`)
- **Neighbor leaf pool** — keep ±3 pages mounted off-screen (`passive`) so next flip does not cold-mount React + images
- Heroes use `unoptimized` so preload URLs match what the leaf paints

## 1.3.0 — 2026-08-01

### Experience
- **3D chapter tabs** — elevation bands (some above / some below), depth peek, paper slits, fat fore-edge with leather lip
- **Bookmark flips** — tapping a chapter tab curls 1–2 pages toward that section (not an instant cut)
- **Journal desk** — parchment vignette, grain, soft lamp mask; Contents “Today’s kitchen” cook ideas
- **Quiet kitchen standard** — pork / wine / gelatin swapped for chicken, stock/juice, agar (no badge; family knows)
- **Responsive** — phone sheet with flip copy; tablet softer edge angle; desktop wider book + deep right margin
- SW → `jia-v6`

### New
- `src/lib/recipes/ideas.ts` — time-of-day recipe picks for the contents page

## 1.2.3 — 2026-08-01

### Content perfection
- All **31** FoodFusion cards rewritten Jia voice (taste/texture/story/times/nutrition); Roman Urdu tips kept; no FF promo
- Hero rematch: drinks → Unsplash (chai/latte/lassi…); Alfredo → Fettuccine Alfredo; nihari stand-in Massaman; omelette → Bread omelette; no more steak-for-chai
- Short drinks thickened to 3 clear steps (affogato, golden latte, espresso tonic, mango lassi)

### Product
- Cover fades in after edition resolve — no Jia→Ali flash
- SW → `jia-v5`; sticker touch targets ≥44px; collections store marked reserved (UI unused)

## 1.2.2 — 2026-08-01

### Fix
- Hydration crash (`a[d] is not a function`): edition always starts as Jia on SSR; resolve `?for=` / localStorage only after mount
- Overwrote `karahi-chicken` hero with fresh MealDB plate
- Stickers attached to book case edge (not floating in empty margin); heroes backfilled — all non-tip recipes have webp + blur manifest (Saag Gosht etc.)

### Family cookbook leaf
- All 54 core recipes verified (biryanis ×9, iced lattes ×8, curries, baking, KFC…)
- Titles aligned to family list; heroes + **162** step photos wired (first/mid/last)
- Recipe leaf: “From our family kitchen”, protein/carbs/fat up front, rating prompt, softer nutrition copy
