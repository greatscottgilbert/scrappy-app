# Mobile accessibility candidate — 2026-12-12

Source: index.html commit daf946be24593a001f6069b5c06bc9d8a93c62fb; nine targeted static source checks passed after exact readback. No browser/device execution claimed.

Both permit-research and scrap-yard price tabs are present in this repository. Preserve both portfolio identities until owner confirms whether they share one Android package or remain separate. No new listing or rename.

Changes: language/charset, 48px primary controls, visible keyboard focus, labelled recognition textarea, live status announcements, wrapping tabs/route controls and compact layout for <=360px. Remove misleading active-subscription badge; no billing. Explicitly require owner permission for site access/material removal. Existing local records and route logic unchanged.

## Test before any release
- Serve actual checkout locally and execute existing `node --test scripts/*.test.cjs`.
- Test at 320px, 360px and 412px: horizontal overflow only in the data table scroll region; search, empty state, receipt form and sticky route controls do not overlap; keyboard focus and screen reader status updates work.
- Check receipt OCR behavior and network requests; validate local storage contents and CSV export with synthetic receipts; no real addresses/receipts needed.
- Verify public-data provenance and staleness, owner permission warnings, offline/error behavior and storage deletion/export.
- Android: package identity unresolved, API 36 target, signed AAB, internal/closed testing, small physical Android device and accessibility QA.
- Store copy draft: "Compare locally recorded scrap-yard receipt prices. Explore public permit information where supported. Listings are not permission to enter or remove materials. Beta; no active paid subscription."
- Store screenshots must come from verified actual UI using fictional receipts. Data Safety and privacy disclosures need actual network/storage audit; do not assume all processing stays local until verified. No approved production release.
- Rollback: main was not changed. Discard candidate branch or revert candidate commit if merged later after review.
