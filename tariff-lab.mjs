// Public, offline taxi tariff analysis. Illustrative prices only.
import {estimateFare, DEFAULT_TARIFF} from './core.mjs';

const MAX_CASES = 1000;
const MAX_PLANS = 20;
function boundedArray(items, limit, name) {
  if (!Array.isArray(items) || items.length === 0 || items.length > limit)
    throw new RangeError(name);
}
function label(value) {
  if (typeof value !== 'string' || value.trim().length < 1 || value.length > 80 || /[\u0000-\u001f\u007f]/u.test(value))
    throw new RangeError('plan label');
  return value.trim();
}
/** Compare illustrative tariffs using synthetic distances, without personal data. */
export function compareTariffs(distances, plans) {
  boundedArray(distances, MAX_CASES, 'distances');
  boundedArray(plans, MAX_PLANS, 'plans');
  for (const distance of distances) estimateFare(distance, DEFAULT_TARIFF);
  const used = new Set();
  const rows = plans.map(plan => {
    if (!plan || typeof plan !== 'object') throw new TypeError('plan');
    const name = label(plan.name);
    if (used.has(name.toLocaleLowerCase('en-US'))) throw new RangeError('duplicate plan label');
    used.add(name.toLocaleLowerCase('en-US'));
    const fares = distances.map(distance => estimateFare(distance, plan));
    const total = fares.reduce((a,b) => a+b, 0);
    return Object.freeze({
      name, tripCount: fares.length, totalSom: total,
      averageSom: Math.round(total / fares.length * 100) / 100,
      minimumSom: Math.min(...fares), maximumSom: Math.max(...fares),
      faresSom: Object.freeze(fares)
    });
  });
  const cheapestTotal = Math.min(...rows.map(r => r.totalSom));
  return Object.freeze({currency:'KGS', tripCount:distances.length,
    plans:Object.freeze(rows), cheapestPlans:Object.freeze(rows.filter(r=>r.totalSom===cheapestTotal).map(r=>r.name))});
}
