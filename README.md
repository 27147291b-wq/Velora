# VELORA MVP

A zero-cost-first personal finance and savings tracker built as a Progressive Web App (PWA).

## What works in this MVP
- Income and expense entry
- Monthly balance and spending overview
- Recurring payments/subscriptions (weekly, monthly, yearly)
- Savings goal and progress tracking
- Basic savings insight based on recurring costs
- Financial Intelligence page: category breakdown, monthly spending forecast, income/expense comparison, editable monthly budget, and rule-based personal insights
- Currency display selection (EUR, USD, GBP, SEK, PLN, DKK, CZK)
- Local data persistence in the browser
- JSON backup export
- PWA manifest and service worker for install/offline shell

## Run locally
Use any static web server. For example:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.

## Install on iPhone
1. Deploy this folder to an HTTPS static host.
2. Open the HTTPS address in Safari.
3. Tap Share -> Add to Home Screen.
4. Launch VELORA from the Home Screen.

## Important MVP limitations
- Data is stored locally on one device/browser. There is no account, cloud sync, or multi-device backup.
- No bank/Open Banking connection.
- No live AI service or verified provider offers. Financial Intelligence v0.3 uses transparent on-device rules; it is not a generative AI service.
- No payment/subscription processing yet.
- Currency selection changes display formatting only; it does not convert amounts or apply exchange rates.
- This is an MVP foundation, not a financial institution or regulated financial advice service.

## Suggested next engineering milestones
1. Add automated tests and input validation.
2. Add secure authentication and a hosted database.
3. Add localization for European languages.
4. Add privacy policy, terms, consent and GDPR data export/deletion workflows.
5. Integrate Open Banking through an appropriately licensed provider.
6. Add AI savings analysis with transparent evidence and user consent.
7. Add RevenueCat / App Store and Google Play billing.
