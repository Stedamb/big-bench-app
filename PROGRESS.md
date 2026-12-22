# Progress

Roadmap and changelog for Big Bench App. Implementation details live in
[`docs/`](docs/) and in the commit history.

## Roadmap

- [ ] **Moderation roles** — moderator and admin roles enforced by RLS; moderators can hide and restore Guestbook posts with an audit trail.
- [ ] **RLS policy tests** in CI.
- [ ] **Observability** — structured logging and error reporting for the `fetch-google-reviews` Edge Function.
- [ ] **Guestbook likes and comments** — UI on top of the existing tables and RLS policies.
- [ ] **Profile editing** — avatar and bio.
- [ ] **Client-side image compression** before upload, to reduce storage usage.
- [ ] **Cleanup** — single source for the reviews cache TTL.
- [ ] **Capacitor 9** — then drop the security overrides in `pnpm-workspace.yaml`.
- [ ] **Catalogue data** — add benches 459 (Matera) and 464 (Seggiano) once official; confirm the stamp shops of bench 18; fix the country of the benches in Visnjan (Croatia) and Vipava (Slovenia).

## Changelog

### 2026-12

- **Interface refinement.** Passport stamps in each bench's colours, visited ticks on the map, clusters in the app palette, search by bench number, and explicit empty, loading and error states. Rules in [`DESIGN.md`](DESIGN.md).
- **Accessibility.** Text contrast, 44px controls, labelled markers, skip link, focus moved into the bench drawer, reduced-motion support.
- **Visited benches** live in one shared query cache, fixing a race that could lose visits and counters that disagreed between components.
- **Catalogue names** are normalised for display (`CARRU'` → Carrù) and duplicate stamp shops are merged.
- **Catalogue sync.** Benches 465–487 and 444 added from the official map; stamp shops replaced with the 1198 of the official PDF; wrong provinces corrected.
- **Stamp shops** with several numbers or emails get one working link for each.
- **Theme switch** uses a blurred wave in the brand orange.
- **Security.** All open Dependabot alerts resolved, for the web app and `mobile/`.
- **Tooling.** Strict TypeScript, unit tests for the domain logic, `pnpm verify`, GitHub Actions. Unused UI components and dependencies removed; fonts self-hosted.

### 2026-10

- Dependency upgrades: React Router 7, Zod 4, Vitest 4; security advisories resolved.
- Map clusters break apart at lower zoom levels on desktop.
- `fetch-google-reviews` surfaces database errors and uses the new Supabase secret-key format.

### 2026-09

- CARTO basemap tiles authenticated with an API key.
- Cached Google reviews shown in the Guestbook feed; empty photo galleries hidden.

### 2026-07

- **Google reviews on bench pages.** Reviews are fetched on demand through a Supabase Edge Function and cached in Postgres for 30 days (stale-while-revalidate). Place IDs are resolved once through the free IDs-only Text Search. Refresh-slot claiming prevents cache stampedes and quota abuse through the public key; benches without a match are cached negatively. See [`docs/GOOGLE_REVIEWS.md`](docs/GOOGLE_REVIEWS.md).
- **Security hardening.** Avatar uploads scoped to the owner's storage path; bucket limited to 5 MB and image MIME types; fixed likes/comments RLS policies; foreign key and length constraints on user content.
- **Android app** via Capacitor, wrapping the web frontend; Expo reference app and mobile roadmap in [`mobile/`](mobile/).
- Supabase CLI linked to the production project with a repaired migration history.

### 2026-05

- **Guestbook**: card-based social feed with multi-image posts, one review per user per bench (enforced by a unique constraint), background tables for likes and comments.
- **Architecture refactor**: components split into `layout/` and `blocks/`; shared `BenchHeader`, `BenchStats` and `NavigationButtons` blocks.
- **Localization**: Italian region names and European country names across filters, popups and headers.
- **UX**: page transitions with Motion, haptic feedback on mobile, compact bench drawer, guest-mode prompt to sign in.
- **Map**: reliable "View on map" navigation through a dedicated map controller; zoom ceiling on search and selection; marker clustering and viewport-based rendering.
- **Stability**: full component audit fixing rules-of-hooks violations, race conditions in visited-bench state, and type-safety gaps.
- Google sign-in.

### 2026-04

- Initial prototype: bench map with 450+ benches imported from GeoJSON, authentication, community posts with photo uploads.
