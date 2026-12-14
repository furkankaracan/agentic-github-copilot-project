# Issue #19: Show when an account was created

- Link: https://github.com/furkankaracan/agentic-github-copilot-project/issues/19
- Date: 2026-12-14
- Packages: Domain ☐ · UI ☑ · Tests ☑

## What's being asked

Account managers need to see when a selected account was added to the CRM. The account detail page will show a `Created` fact using the account's existing `createdAt` value and the shared `formatDate` helper. The display remains read-only and uses the existing in-memory seed data without adding persistence or editable date behaviour.

## Existing logic to know about

- `src/domain/types.ts` already defines `Account.createdAt`.
- `src/data/seed.ts` already provides deterministic `createdAt` values, including `2026-01-12T08:30:00.000Z` for `acc-001`.
- `src/lib/format.ts` provides `formatDate`, which formats valid ISO dates for display.
- `src/features/accounts/AccountDetailPage.tsx` renders the selected account and its related contacts, opportunities and orders but currently does not display account metadata.
- `src/features/opportunities/OpportunityDetailPage.tsx` and `src/features/orders/OrderDetailPage.tsx` establish the semantic `dl.facts` pattern for `Created` values.
- `src/features/accounts/accounts.ui.test.tsx` uses the real store and seed data for account page behaviour.

## Rules that apply

- `react-ui-authoring`: use the existing detail-page `dl.facts` structure and `formatDate`.
- `testing.instructions.md`: add the UI test first, verify that it fails, then implement the minimum production change.
- `code-style.instructions.md`: preserve existing TypeScript, import and formatting conventions.

## Breakdown

| # | Requirement / acceptance criterion | Package | Why there |
| --- | --- | --- | --- |
| 1 | Account detail displays `Created` with the selected account's existing `createdAt` | UI | Presentation-only use of existing data |
| 2 | The displayed date uses `formatDate` | UI | Shared presentation formatter |
| 3 | A UI test verifies the selected account owns the displayed date | Tests | Pins route-to-record behaviour |
| 4 | Full verification passes | Tests | Required repository verification |

## Domain work

None. Existing account data and domain types are sufficient.

## UI work

In `src/features/accounts/AccountDetailPage.tsx`, add a `dl.facts` block after the page header with one `Created` term and the selected account's `formatDate(account.createdAt)` value.

## Test plan

| Acceptance criterion | Test file | Scenario(s) |
| --- | --- | --- |
| 1–3 | `src/features/accounts/accounts.ui.test.tsx` | Render `/accounts/acc-001`, then assert `Created` is paired with `12 Jan 2026` and not the date of a different seeded account |
| 4 | Repository commands | Run the focused UI test, then `npm run verify` |

## Order of work

Tests 1 → UI 1 and UI 2 → full verification. No domain dependency exists.

## Open questions

None — the issue is clear.

## Manual verification

1. Start the app on `http://localhost:5173`.
2. Open Accounts and select Northwind Traders (`acc-001`).
3. Confirm the detail page shows `Created` with `12 Jan 2026`.
4. Navigate to Fabrikam Industries and confirm the displayed date changes to `03 Feb 2026`.
