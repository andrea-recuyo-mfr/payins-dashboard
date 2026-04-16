# Payins Dashboard

React dashboard for browsing and filtering payin transactions. Includes metric cards, charts, a sortable/paginated table, and a mock data generator.

## Setup

```bash
npm install
npm run dev        # http://localhost:5173
npm test
npm run build && npm run preview
```

Node v18+.

## Swapping in real data

The app ships with 250 seeded mock records. To use real data:

1. Drop `payments.json` into `src/data/`.
2. In `src/data/payments.js`, replace the export:

```js
import raw from './payments.json';
export const PAYMENTS = raw.payments; // adjust if it's a top-level array
```

3. Check field names in `src/utils/paymentsUtils.js` match the real JSON shape (`amount`, `createdAt`, etc).

## Structure

```
src/
├ components/
│   ├ PayinsPage.jsx     # page shell — layout + data wiring only
│   ├ Sidebar.jsx
│   ├ MetricCard.jsx     # KPI card with period selector
│   ├ VolumeChart.jsx    # bar chart by payment method (Chart.js)
│   ├ TrendChart.jsx     # daily totals line chart (Chart.js)
│   ├ PayinsTable.jsx    # filterable, sortable, paginated table
│   ├ StatusBadge.jsx
│   └ Pagination.jsx
├ hooks/
│   └ usePayins.js       # all filter/sort/page state, no JSX
├ utils/
│   └ paymentsUtils.js   # pure functions: format, filter, sort, paginate, metrics
├ data/
│   └ payments.js        # seeded mock generator
├ tests/
│   └ payments.test.js
├ styles.css
└ main.jsx
```

## Architecture notes

**Logic lives outside components.** `paymentsUtils.js` is pure functions, `usePayins` is a stateful hook — nothing in either renders JSX. This keeps the core independently testable.

**Single state owner.** `usePayins` holds all filter/sort/page state. Derived values (`filtered`, `sorted`, `paged`, `metrics`) are `useMemo`-computed, so nothing recalculates unless its inputs change.

**Accessibility.** Skip link, `aria-sort` on table headers (keyboard-activatable), `aria-pressed` on filter tabs, `aria-live` on metric values and pagination summary, `role="img"` + `aria-label` on every Chart.js canvas, focus-visible rings throughout.

**Styling.** Plain CSS with custom properties. Dark mode via `prefers-color-scheme`. BEM naming to keep specificity flat.
