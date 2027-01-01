// Independent demonstration logic; never connects to production.
const MAX_DISTANCE_KM = 300;
export const DEFAULT_TARIFF = Object.freeze({base: 60, perKm: 15, minimum: 80});
function number(value, min, max, label) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max)
    throw new RangeError(label);
  return value;
}
export function estimateFare(km, tariff = DEFAULT_TARIFF) {
  number(km, 0.1, MAX_DISTANCE_KM, 'distance');
  const base = number(tariff.base, 0, 100000, 'base');
  const rate = number(tariff.perKm, 0, 100000, 'perKm');
  const minimum = number(tariff.minimum, 0, 100000, 'minimum');
  return Math.max(Math.ceil(minimum), Math.ceil(base + km * rate));
}
const transitions = Object.freeze({new:['accepted','cancelled'],accepted:['in_progress','cancelled'],in_progress:['completed'],completed:[],cancelled:[]});
export function createRide({pickup, destination, km, tariff = DEFAULT_TARIFF}, id) {
  const clean = (x) => {if(typeof x !== 'string' || x.trim().length < 2 || x.trim().length > 80) throw new RangeError('location'); return x.trim();};
  if (typeof id !== 'string' || !/^[a-zA-Z0-9-]{1,80}$/.test(id)) throw new RangeError('id');
  const from = clean(pickup), to = clean(destination);
  if(from.toLowerCase() === to.toLowerCase()) throw new RangeError('same location');
  return Object.freeze({id,pickup:from,destination:to,km,fare:estimateFare(km,tariff),status:'new'});
}
export function nextStatuses(status) { return Object.hasOwn(transitions,status) ? [...transitions[status]] : []; }
export function transition(ride, status) {
  if(!nextStatuses(ride.status).includes(status)) throw new RangeError('invalid transition');
  return Object.freeze({...ride,status});
}
