# VELORA v0.4 — Financial Coach

A zero-cost-first personal finance PWA. This release builds on v0.3 without changing its localStorage key or existing transaction data.

## New in v0.4
- VELORA Coach: a local, rule-based assistant that analyses the current month's transactions, largest spending category, income/expense balance and budget forecast.
- Coach interface available in the four existing app languages: Russian, English, Latvian and Finnish.
- Updated service-worker cache name so browsers fetch the new release.

## Preserved from v0.3
- Income and expense tracking, recurring payments, savings goal, budget, category breakdown, forecast, currency display, JSON export, PWA shell and local browser storage.

## Important limitations
- The Coach is transparent rule-based software, not a generative AI model. It runs locally and does not send personal financial data to a server. A real hosted AI integration requires a secure backend, provider, privacy notice and user consent; never put an API key in browser JavaScript.
- Data remains on this device/browser. No account, bank connection or cloud sync is included.
- Currency selection changes display formatting only; it does not convert values.
- This app is not a bank or a provider of regulated financial advice.

## Deploy on GitHub Pages
Upload the contents of this folder to the existing `Velora` repository, replacing the same-named files. Keep the repository and GitHub Pages settings unchanged (`main` / root). Then open the Pages URL in Safari and refresh. If an old screen remains, close the tab and reopen it after the service worker updates.
