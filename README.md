# Scrappy

Mobile-first Vancouver scrap-metal price tracker. Record prices from receipts, compare yards by metal type and date, and export observations.

## Start
Open `index.html` in a browser. Data stays in your browser (localStorage); export CSV regularly. This is a starter prototype, not yet a shared database or Play Store app.

## Next
Add receipt image upload with human-verified extraction, shared database, authentication, and Android packaging.

## Demolition site search (private/beta)
The city selector lists **Vancouver** because a snapshot is bundled, plus any city with valid address records imported on this device. Empty city choices are hidden rather than implying municipal coverage. On selecting Vancouver, the saved snapshot loads and enables address suggestions scoped by chosen year and city; no paid geocoding is used. Other cities are **not** connected to a municipal feed merely because they appear after a local CSV import.

Suggestions and saved shortlists remain in this browser. Permit issuance does **not** prove that demolition has occurred, scrap is accessible, or the public may enter a site. The route order is approximate, and public Google Maps may impose waypoint limits. No subscriptions are charged; Android/Play and shared authenticated persistence are not complete.

Run UI/regression tests with `node --test scripts/*.test.cjs` (Node 22 or later).

## Private field status (beta)
Choose one of seven field stages for a demolition site, or `Not observed`. This is **your unverified observation**, not a municipal inspection or a verified public report. Entries live in this browser only, under `scrappy-field-observations-v1`, keyed by municipality plus permit number (or site ID). A timestamp and private/manual source are saved locally and survive Vancouver source refresh. Older untimestamped statuses remain labelled unverified.

**Scope:** no account sync, photo upload, shared status moderation, independent confirmation or public publishing. Site discovery never establishes legal entry or scrap-removal rights. Clearing this browser's site data erases local records; exporting a CSV does not export these observations. Test: `node --test scripts/*.test.cjs`.

## Receipt integrity candidate (2026-12-08)
This branch prevents rejected older receipts from altering in-memory price data, preserves the entered reference, and writes to storage before clearing the form. Spreadsheet exports neutralize formula-like text fields (apostrophe prefix); numeric values remain unchanged. The existing latest-per-yard/category replacement policy is unchanged, not an archival history. No server, photo storage or subscription is introduced.

Run `node --test scripts/receipt-integrity.test.cjs` and the existing `node --test scripts/*.test.cjs`. Eight focused checks passed in a JavaScript harness executing the fetched source and test body, with simulated Node APIs; real Node suite/browser testing is pending. Serve the repo root with `python3 -m http.server 8000` for browser testing. Verify export in Excel/LibreOffice, quota failures, older receipts, and OCR cancellation on a small Android browser; the third-party OCR assets and data flows need independent review before release. Android wrapper, API 36, signing, internal/closed test eligibility, store screenshots, privacy/Data Safety, content rating, accessibility, and rollback deployment remain unchecked. Main branch is the rollback baseline; do not deploy without integration review.
