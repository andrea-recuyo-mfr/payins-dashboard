/**
 * utils/paymentsUtils.js
 * Pure utility functions — easy to unit-test, no React dependency.
 */

/** Format cents as AUD currency string */
export function formatCurrency(cents, currency = 'AUD') {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

/** Format an ISO date string as a readable local datetime */
export function formatDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleDateString('en-AU', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export const METHOD_LABELS = {
  'All': 'All',
  'Credit Card': 'Credit cards',
  'NPP': 'NPP',
  'BPAY': 'BPAY',
  'Direct Debit': 'Direct debit',
  'Wallet Transfer': 'Wallet transfer',
  'Wire Transfer': 'Wire transfer',
};

export const ALL_METHODS = Object.keys(METHOD_LABELS);

/** Filter payments by method and search string */
export function filterPayments(payments, method, search) {
  const s = search.toLowerCase().trim();
  return payments.filter((p) => {
    const methodMatch = method === 'All' || p.payment_method === method;
    const searchMatch =
      !s ||
      p.sender_name.toLowerCase().includes(s) ||
      p.item_name.toLowerCase().includes(s) ||
      p.payment_method.toLowerCase().includes(s) ||
      p.status.toLowerCase().includes(s) ||
      p.id.toLowerCase().includes(s);
    return methodMatch && searchMatch;
  });
}

/** Sort payments by a column key */
export function sortPayments(payments, column, direction) {
  return [...payments].sort((a, b) => {
    let va, vb;
    switch (column) {
      case 'date':
        va = new Date(a.created_at).getTime();
        vb = new Date(b.created_at).getTime();
        break;
      case 'amount':
        va = a.amount;
        vb = b.amount;
        break;
      case 'sender':
        va = a.sender_name.toLowerCase();
        vb = b.sender_name.toLowerCase();
        break;
      case 'method':
        va = a.payment_method.toLowerCase();
        vb = b.payment_method.toLowerCase();
        break;
      case 'item':
        va = a.item_name.toLowerCase();
        vb = b.item_name.toLowerCase();
        break;
      case 'status':
        va = a.status.toLowerCase();
        vb = b.status.toLowerCase();
        break;
      default:
        return 0;
    }
    if (va < vb) return direction === 'asc' ? -1 : 1;
    if (va > vb) return direction === 'asc' ? 1 : -1;
    return 0;
  });
}

/** Compute summary metrics from a payments array */
export function computeMetrics(payments) {
  const total = payments.reduce((s, p) => s + p.amount, 0);
  const pending = payments.filter((p) => p.status === 'pending');
  const pendingTotal = pending.reduce((s, p) => s + p.amount, 0);

  const byMethod = {};
  payments.forEach((p) => {
    byMethod[p.payment_method] = (byMethod[p.payment_method] || 0) + p.amount;
  });

  // Daily totals for trend chart
  const byDay = {};
  payments.forEach((p) => {
    const day = p.created_at.slice(0, 10);
    byDay[day] = (byDay[day] || 0) + p.amount;
  });
  const dailyTrend = Object.entries(byDay)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, amount]) => ({ date, amount }));

  return {
    total,
    count: payments.length,
    pendingTotal,
    pendingCount: pending.length,
    byMethod,
    dailyTrend,
  };
}

/** Paginate an array */
export function paginate(items, page, perPage) {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * perPage;
  return {
    items: items.slice(start, start + perPage),
    page: safePage,
    totalPages,
    total,
    start: start + 1,
    end: Math.min(start + perPage, total),
  };
}
