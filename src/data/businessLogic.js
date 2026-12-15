import PRODUCTS from './products.json';

export { PRODUCTS };

export const CATEGORIES = ['Snacks & Confectionery', 'Staples', 'Dry Fruits', 'Personal Care'];

// Order for the home page's two 12-item columns.
export const HOME_FAST_MOVERS = ['f0', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'f9', 'f10', 'f11'];
export const HOME_RISING_BRANDS = ['r0', 'r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9', 'r10', 'r11'];

const TIERS = [
  { max: 10, pct: 0 }, // Rising share < 10%  -> 0%
  { max: 20, pct: 0.5 }, // 10% to < 20%      -> 0.5%
  { max: 40, pct: 1.0 }, // 20% to < 40%      -> 1.0%
  { max: 101, pct: 1.5 }, // 40% and above    -> 1.5%
];

export const formatINR = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

export const plural = (n, unit) => n + ' ' + unit + (n > 1 ? 's' : '');

// Max number of "sets" a buyer may order of one product, by unit price.
export const maxSetsFor = (p) => (p.price < 100 ? 15 : p.price < 300 ? 10 : p.price < 700 ? 8 : 6);

export function productById(id) {
  return PRODUCTS.find((p) => p.id === id) || null;
}

// cart = { [productId]: units }. Units always move in multiples of product.moq
// (Rising Brands: 12 packs per set. Fast Movers: 1 carton per set).
export function summariseCart(cart) {
  let subtotal = 0;
  let risingValue = 0;
  for (const [id, units] of Object.entries(cart)) {
    const p = productById(id);
    if (!p) continue;
    const line = p.price * units;
    subtotal += line;
    if (p.brandType === 'rising') risingValue += line;
  }
  const pct = subtotal > 0 ? (risingValue / subtotal) * 100 : 0; // Rising share of cart VALUE
  const tier = TIERS.find((t) => pct < t.max) || TIERS[TIERS.length - 1];
  const idx = TIERS.indexOf(tier);
  let next = null; // "add X more to reach next tier"
  if (idx < TIERS.length - 1) {
    const c = tier.max / 100;
    next = {
      amountNeeded: Math.max(0, (c * subtotal - risingValue) / (1 - c)),
      nextPct: TIERS[idx + 1].pct,
    };
  }
  const discount = subtotal * (tier.pct / 100); // applies to the whole order
  return { subtotal, risingValue, pct, tier, next, discount, total: subtotal - discount };
}

export function nextTierMessage(summary) {
  if (!summary.next) return 'You have reached the maximum 1.5% discount.';
  return (
    'Add ' +
    formatINR(summary.next.amountNeeded) +
    ' more of Rising Brands to reach ' +
    summary.next.nextPct.toFixed(1) +
    '% off.'
  );
}
