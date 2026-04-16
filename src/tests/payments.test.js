/**
 * tests/payments.test.js
 *
 * Unit tests for pure utility functions.
 * Run with: npm test
 *
 * Coverage:
 *  - formatCurrency
 *  - filterPayments
 *  - sortPayments
 *  - computeMetrics
 *  - paginate
 */

import {
  formatCurrency,
  filterPayments,
  sortPayments,
  computeMetrics,
  paginate,
} from '../utils/paymentsUtils';

// ─ Sample fixtures

const FIXTURES = [
  {
    id: 'pay_00001',
    created_at: '2020-04-15T10:23:00Z',
    amount: 24078,       // $240.78
    currency: 'AUD',
    payment_method: 'BPAY',
    status: 'pending',
    sender_name: 'Alex Citizen',
    item_name: 'Item123',
  },
  {
    id: 'pay_00002',
    created_at: '2020-04-22T15:53:00Z',
    amount: 65000,       // $650.00
    currency: 'AUD',
    payment_method: 'NPP',
    status: 'completed',
    sender_name: 'Joe Bloggs',
    item_name: 'Item122',
  },
  {
    id: 'pay_00003',
    created_at: '2020-05-01T06:56:00Z',
    amount: 200,         // $2.00
    currency: 'AUD',
    payment_method: 'Credit Card',
    status: 'refunded',
    sender_name: 'Cindy Citizen',
    item_name: 'Item121',
  },
  {
    id: 'pay_00004',
    created_at: '2020-06-20T08:40:00Z',
    amount: 188600,      // $1,886.00
    currency: 'AUD',
    payment_method: 'Direct Debit',
    status: 'pending',
    sender_name: 'Tommy Wang',
    item_name: 'Item120',
  },
  {
    id: 'pay_00005',
    created_at: '2020-06-18T13:00:00Z',
    amount: 10000000,    // $100,000.00
    currency: 'AUD',
    payment_method: 'NPP',
    status: 'completed',
    sender_name: 'Charles Cruz',
    item_name: 'Item119',
  },
];

// ─ formatCurrency  ──────────────────

describe('formatCurrency', () => {
  test('formats cents to AUD currency string', () => {
    expect(formatCurrency(24078)).toBe('A$240.78');
  });

  test('formats zero correctly', () => {
    expect(formatCurrency(0)).toBe('A$0.00');
  });

  test('formats large amounts', () => {
    expect(formatCurrency(10000000)).toBe('A$100,000.00');
  });
});

// ─ filterPayments  ──────────────────

describe('filterPayments', () => {
  test('returns all payments when method is "All" and no search', () => {
    const result = filterPayments(FIXTURES, 'All', '');
    expect(result).toHaveLength(5);
  });

  test('filters by payment method', () => {
    const result = filterPayments(FIXTURES, 'NPP', '');
    expect(result).toHaveLength(2);
    expect(result.every((p) => p.payment_method === 'NPP')).toBe(true);
  });

  test('filters by sender name (case-insensitive)', () => {
    const result = filterPayments(FIXTURES, 'All', 'alex');
    expect(result).toHaveLength(1);
    expect(result[0].sender_name).toBe('Alex Citizen');
  });

  test('filters by item name', () => {
    const result = filterPayments(FIXTURES, 'All', 'item121');
    expect(result).toHaveLength(1);
    expect(result[0].item_name).toBe('Item121');
  });

  test('filters by status', () => {
    const result = filterPayments(FIXTURES, 'All', 'refunded');
    expect(result).toHaveLength(1);
    expect(result[0].status).toBe('refunded');
  });

  test('returns empty array when no matches', () => {
    const result = filterPayments(FIXTURES, 'All', 'zzznomatch');
    expect(result).toHaveLength(0);
  });

  test('combines method and search filters', () => {
    const result = filterPayments(FIXTURES, 'NPP', 'joe');
    expect(result).toHaveLength(1);
    expect(result[0].sender_name).toBe('Joe Bloggs');
  });
});

// ─ sortPayments  ────────────────────

describe('sortPayments', () => {
  test('sorts by amount ascending', () => {
    const result = sortPayments(FIXTURES, 'amount', 'asc');
    expect(result[0].amount).toBe(200);
    expect(result[result.length - 1].amount).toBe(10000000);
  });

  test('sorts by amount descending', () => {
    const result = sortPayments(FIXTURES, 'amount', 'desc');
    expect(result[0].amount).toBe(10000000);
  });

  test('sorts by sender alphabetically ascending', () => {
    const result = sortPayments(FIXTURES, 'sender', 'asc');
    expect(result[0].sender_name).toBe('Alex Citizen');
    expect(result[result.length - 1].sender_name).toBe('Tommy Wang');
  });

  test('sorts by date descending (most recent first)', () => {
    const result = sortPayments(FIXTURES, 'date', 'desc');
    expect(result[0].id).toBe('pay_00004'); // 2020-06-20
  });

  test('sorts by date ascending (oldest first)', () => {
    const result = sortPayments(FIXTURES, 'date', 'asc');
    expect(result[0].id).toBe('pay_00001'); // 2020-04-15
  });

  test('does not mutate the original array', () => {
    const original = [...FIXTURES];
    sortPayments(FIXTURES, 'amount', 'asc');
    expect(FIXTURES).toEqual(original);
  });
});

// ─ computeMetrics  ──────────────────

describe('computeMetrics', () => {
  test('calculates correct total', () => {
    const { total } = computeMetrics(FIXTURES);
    expect(total).toBe(24078 + 65000 + 200 + 188600 + 10000000);
  });

  test('calculates correct count', () => {
    const { count } = computeMetrics(FIXTURES);
    expect(count).toBe(5);
  });

  test('calculates pending total correctly', () => {
    const { pendingTotal, pendingCount } = computeMetrics(FIXTURES);
    expect(pendingCount).toBe(2); // pay_00001 and pay_00004
    expect(pendingTotal).toBe(24078 + 188600);
  });

  test('groups amounts by payment method', () => {
    const { byMethod } = computeMetrics(FIXTURES);
    expect(byMethod['NPP']).toBe(65000 + 10000000);
    expect(byMethod['BPAY']).toBe(24078);
  });

  test('builds daily trend with sorted dates', () => {
    const { dailyTrend } = computeMetrics(FIXTURES);
    expect(dailyTrend.length).toBeGreaterThan(0);
    // Verify sorted
    for (let i = 1; i < dailyTrend.length; i++) {
      expect(dailyTrend[i].date >= dailyTrend[i - 1].date).toBe(true);
    }
  });

  test('handles empty array', () => {
    const { total, count, pendingTotal } = computeMetrics([]);
    expect(total).toBe(0);
    expect(count).toBe(0);
    expect(pendingTotal).toBe(0);
  });
});

// ─ paginate  ────────────────────────

describe('paginate', () => {
  const items = Array.from({ length: 25 }, (_, i) => i + 1);

  test('returns correct slice for first page', () => {
    const result = paginate(items, 1, 10);
    expect(result.items).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(result.page).toBe(1);
    expect(result.totalPages).toBe(3);
    expect(result.start).toBe(1);
    expect(result.end).toBe(10);
    expect(result.total).toBe(25);
  });

  test('returns correct slice for last page', () => {
    const result = paginate(items, 3, 10);
    expect(result.items).toEqual([21, 22, 23, 24, 25]);
    expect(result.end).toBe(25);
  });

  test('clamps page number below minimum', () => {
    const result = paginate(items, 0, 10);
    expect(result.page).toBe(1);
  });

  test('clamps page number above maximum', () => {
    const result = paginate(items, 999, 10);
    expect(result.page).toBe(3);
  });

  test('handles empty array', () => {
    const result = paginate([], 1, 10);
    expect(result.items).toHaveLength(0);
    expect(result.totalPages).toBe(1);
    expect(result.total).toBe(0);
  });
});
