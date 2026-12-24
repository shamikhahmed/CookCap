<!-- capricorn:top (written by capricorn-lab/scripts/sync-docs.mjs) -->
# CookCap

**The family cookbook, kept like a real book.**

![A copper cooking pot and wooden spoon](public/assets/pitch/object.webp)

**Version:** 3.8.1 · [Open CookCap](https://shamikhahmed.github.io/CookCap/) · [Presentation](https://shamikhahmed.github.io/CookCap/pitch.html) · [Example days](https://shamikhahmed.github.io/apps/cookcap/)

<p><img src="public/assets/pitch/1.webp" alt="It opens like a book." width="200"> <img src="public/assets/pitch/2.webp" alt="It opens like a book." width="200"> <img src="public/assets/pitch/3.webp" alt="Hands in the dough? One big step." width="200"> <img src="public/assets/pitch/4.webp" alt="Hands in the dough? One big step." width="200"></p>

Pictures show made-up sample data.

Nutrition values are estimates.

<!-- /capricorn:top -->

## Features

- Hardcover flip book + cook mode + search + shopping + meal planner
- Cover opens on a leather hinge (animation bible); dresser first-run feels like wood
- **790 recipes** (`getCatalogRecipeCount()` / `RECIPES.length`) — family editorial + local world table (no live MealDB)
- Wooden reading table + paper tabs stuck to wood (phone wood frame)
- Footer: Home · ±5 jump · scrub slider · go-to page #
- Smart search phrases · occasions · print · guest PIN · merge backup
- Chapters: Pakistani, Chinese, Italian, European, world, desserts, chai, breakfast, breads, baking, snacks, vegetarian, meals, favorites, tips
- Optional lenses: profiles, My Plate / Mother / Budget / more modes
- **Dresser World** — same wood tokens dresser → reader

## Marketing site (static)

Served from `public/` alongside the app:

| Page | Path |
|------|------|
| Landing | [`landing.html`](https://shamikhahmed.github.io/CookCap/landing.html) |
| Pitch | `pitch.html` |
| Presentation | `presentation.html` |
| Support / Privacy / Terms | `support.html` · `privacy.html` · `terms.html` |

Shared styles: `public/site/site.css` (HIG tokens + copper accent). Walkthrough: `public/site/walkthrough.*` + captions.

Capture (reviewer, outside sandbox): `bash qa/marketing/capture.sh`

## Stack

Next.js 15 (`output: 'export'`) · React 19 · Tailwind v4 · Motion · IndexedDB · SW `cookcap-v379`

## Run

```bash
npm install && npm run dev
npm run typecheck && npm run gate:recipes && npm run gate:anti-2d && npm run gate:wood
npm run pages:build
npm run gallery   # see HANDOVER for /CookCap serve
```

## Docs

Start: [`docs/REVIEW-PACK.md`](docs/REVIEW-PACK.md) · [`HANDOVER.md`](HANDOVER.md) · [`CHANGELOG.md`](CHANGELOG.md)

## Example stories

Illustrative day-in-the-life stories (**fictional personas**, labelled on-page) with screenshots and captions:

- App stories: https://shamikhahmed.github.io/apps/cookcap/
- All Cap stories: https://shamikhahmed.github.io/stories/
