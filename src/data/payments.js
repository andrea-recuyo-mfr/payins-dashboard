/**
 * payments.js
 *
 */

const METHODS = [
  'Credit Card',
  'NPP',
  'BPAY',
  'Direct Debit',
  'Wallet Transfer',
  'Wire Transfer',
];

const STATUSES = ['completed', 'pending', 'refunded', 'failed'];
const STATUS_WEIGHTS = [0.60, 0.25, 0.10, 0.05];

const SENDERS = [
  'Alex Citizen', 'Joe Bloggs', 'Cindy Citizen', 'Tommy Wang', 'Charles Cruz',
  'Maria Santos', 'David Lee', 'Sarah Kim', 'James Brown', 'Emma Wilson',
  'Liam Chen', 'Olivia Patel', 'Noah Garcia', 'Ava Martinez', 'Lucas Thompson',
  'Mia Robinson', 'Ethan Clark', 'Isabella Lewis', 'Mason Walker', 'Sophia Hall',
];

// Seeded PRNG for reproducibility
function createSeededRng(seed) {
  let s = seed;
  return function () {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function weightedPick(rng, items, weights) {
  const r = rng();
  let cumulative = 0;
  for (let i = 0; i < weights.length; i++) {
    cumulative += weights[i];
    if (r < cumulative) return items[i];
  }
  return items[items.length - 1];
}

export function generatePayments(count = 250, seed = 42) {
  const rng = createSeededRng(seed);
  const q2Start = new Date('2020-04-01T00:00:00Z').getTime();
  const q2End   = new Date('2020-06-30T23:59:59Z').getTime();

  return Array.from({ length: count }, (_, i) => {
    const ts = q2Start + rng() * (q2End - q2Start);
    const methodIdx = Math.floor(rng() * METHODS.length);
    const amountCents = Math.round((rng() * 399500 + 500)); // $5 – $4,000

    return {
      id: `pay_${String(i + 1).padStart(5, '0')}`,
      created_at: new Date(ts).toISOString(),
      amount: amountCents,
      currency: 'AUD',
      payment_method: METHODS[methodIdx],
      status: weightedPick(rng, STATUSES, STATUS_WEIGHTS),
      sender_name: SENDERS[Math.floor(rng() * SENDERS.length)],
      item_name: `Item${Math.floor(rng() * 900 + 100)}`,
    };
  }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

// Pre-generated dataset — swap this for:
//   import rawData from './payments.json';
//   export const PAYMENTS = rawData.payments; // adjust to actual JSON shape
export const PAYMENTS = generatePayments(250);
