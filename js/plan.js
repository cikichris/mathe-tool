// =====================================================================
//  Lernplan bis zum Zieldatum
//
//  Simuliert den Wiederholungsplan (js/srs.js) Tag für Tag und sucht die
//  kleinste Zahl neuer Karten pro Tag, mit der am Zieldatum alle Karten
//  „sicher“ sind (Abstand mindestens SAFE_INTERVAL Tage).
//
//  Annahmen (bewusst einfach, in der Oberfläche genannt):
//  - Jede Wiederholung wird mit „Gut“ beantwortet. Weil in Wahrheit auch
//    mal „Nochmal“ kommt, endet die Simulation PUFFER Tage vor dem Ziel.
//  - Fällige Karten werden am Fälligkeitstag wiederholt.
//  - Neue Karten kommen in Inhaltsreihenfolge dran.
//  - Karten aus kommenden Vorlesungen kommen geschätzt dazu (upcoming).
//
//  Reine Rechenfunktionen ohne Oberfläche, getestet in tools/test.mjs.
// =====================================================================
import { schedule, isNew, addDays, daysBetween, GOOD, SAFE_INTERVAL } from './srs.js';

/**
 * Lerntage pro Woche: An den übrigen Tagen wird in der Simulation gar nicht
 * gelernt (Wiederholungen bleiben liegen bis zum nächsten Lerntag). Die
 * freien Tage sind über die Woche verteilt (0 = Montag). Heute zählt immer
 * als Lerntag, denn die App ist ja gerade offen.
 */
const FREIE_TAGE = { 7: [], 6: [6], 5: [2, 6], 4: [1, 3, 6], 3: [1, 3, 5, 6], 2: [0, 1, 3, 4, 6], 1: [0, 1, 2, 3, 4, 6] };

export function isLearnDay(day, perWeek = 7, today = null) {
  if (day === today) return true;
  const [y, m, d] = day.split('-').map(Number);
  const wd = (new Date(y, m - 1, d).getDay() + 6) % 7;
  return !(FREIE_TAGE[Math.max(1, Math.min(7, perWeek))] || []).includes(wd);
}

/** So viele Tage vor dem Ziel soll laut Simulation alles sicher sein. */
export const PUFFER = 3;

/**
 * Mindestabstand zwischen dem ersten Lernen und „sicher“ bei lauter „Gut“:
 * Abstand 2, dann 5, dann 13 Tage, also nach 2 + 5 = 7 Tagen sicher.
 * Karten, die später als (Ziel − PUFFER − FRUEHESTENS_SICHER) dazukommen,
 * können bis zum Ziel nicht sicher werden.
 */
export const FRUEHESTENS_SICHER = 7;

/**
 * Geschätzte Karten aus kommenden Vorlesungen.
 * Eine Lieferung pro Vorlesungswoche (immer montags), nur innerhalb der
 * Vorlesungszeiten `phases` ([[von, bis], ...]). Die laufende Woche
 * bekommt nur den Rest bis zum Wochenschnitt.
 *
 * @returns [{ date, n }]
 */
export function upcomingCards({ today, phases = [], perWeek, thisWeek = 0 }) {
  const out = [];
  const inPhase = (day) => phases.some(([a, b]) => day >= a && day <= b);
  if (perWeek <= 0 || !phases.length) return out;
  const rest = Math.max(0, Math.round(perWeek - thisWeek));
  if (rest > 0 && inPhase(today)) out.push({ date: addDays(today, 2), n: rest });
  const end = phases.reduce((m, [, b]) => (b > m ? b : m), today);
  const [y, m, d] = today.split('-').map(Number);
  const wd = (new Date(y, m - 1, d).getDay() + 6) % 7; // 0 = Montag
  for (let day = addDays(today, 7 - wd); day <= end; day = addDays(day, 7)) {
    if (inPhase(day)) out.push({ date: day, n: Math.round(perWeek) });
  }
  return out;
}

/**
 * Simuliert bis zum Tag `until` (einschließlich).
 *
 * @param states    Zustände der vorhandenen Karten in Inhaltsreihenfolge (null = neu)
 * @param newToday  heute schon neu gelernte Karten (zählen aufs Tageslimit)
 * @param maxIvl    (tag) => größter erlaubter Abstand (wie store.maxInterval)
 * @returns { safe, total, counted, late, loads: [{ date, reviews, fresh }], allSafeOn }
 *   counted = Karten, die bis zum Ziel sicher werden können; safe = davon sicher
 */
export function simulate({ states, today, until, perDay, newToday = 0, upcoming = [], maxIvl = () => 30, target = until, stopWhenSafe = false, daysPerWeek = 7 }) {
  const pool = states.map((s) => (s && !isNew(s) ? { ...s } : null));
  const arrive = pool.map(() => today);
  for (const u of upcoming) for (let k = 0; k < u.n; k += 1) { pool.push(null); arrive.push(u.date); }
  const lastUseful = addDays(target, -(PUFFER + FRUEHESTENS_SICHER));
  const loads = [];
  let allSafeOn = null;
  let next = 0; // Index der nächsten neuen Karte (Reihenfolge = pool)
  const order = pool.map((s, i) => i).filter((i) => pool[i] === null);

  for (let day = today; day <= until; day = addDays(day, 1)) {
    if (!isLearnDay(day, daysPerWeek, today)) { loads.push({ date: day, reviews: 0, fresh: 0, frei: true }); continue; }
    let reviews = 0;
    const cap = maxIvl(day);
    for (let i = 0; i < pool.length; i += 1) {
      const s = pool[i];
      if (s && s.due <= day) { pool[i] = schedule(s, GOOD, day, cap); reviews += 1; }
    }
    let fresh = 0;
    const limit = Math.max(0, perDay - (day === today ? newToday : 0));
    while (fresh < limit && next < order.length && arrive[order[next]] <= day) {
      const i = order[next];
      pool[i] = schedule(null, GOOD, day, cap);
      next += 1;
      fresh += 1;
    }
    loads.push({ date: day, reviews, fresh });
    if (allSafeOn === null && next >= order.length && arrive.every((a) => a <= day)
      && pool.every((s) => s && s.ivl >= SAFE_INTERVAL)) {
      allSafeOn = day;
      if (stopWhenSafe) break;
    }
  }

  let safe = 0;
  let counted = 0;
  let late = 0;
  pool.forEach((s, i) => {
    // Nur Karten aus kommenden Vorlesungen können „zu spät“ sein, vorhandene zählen immer.
    if (arrive[i] > today && arrive[i] > lastUseful) { late += 1; return; }
    counted += 1;
    if (s && s.ivl >= SAFE_INTERVAL) safe += 1;
  });
  return { safe, counted, late, total: pool.length, loads, allSafeOn };
}

/** Durchschnitt und Spitze der täglichen Karten (neu + Wiederholungen). */
export function loadStats(loads, days = 14) {
  const part = loads.slice(0, days).filter((l) => !l.frei);
  if (!part.length) return { avg: 0, max: 0 };
  const sums = part.map((l) => l.reviews + l.fresh);
  return { avg: Math.round(sums.reduce((a, b) => a + b, 0) / part.length), max: Math.max(...sums) };
}

/**
 * Empfehlung: kleinste Zahl neuer Karten pro Tag, mit der PUFFER Tage vor
 * dem Ziel alle rechtzeitig verfügbaren Karten sicher sind.
 *
 * @returns { perDay, reachable, sim, current }
 *   reachable = false, wenn selbst MAX_PRO_TAG nicht reicht (Ziel zu nah)
 */
export const MAX_PRO_TAG = 80;

export function recommend({ states, today, target, newToday = 0, upcoming = [], maxIvl, currentPerDay = 0, daysPerWeek = 7 }) {
  const until = addDays(target, -PUFFER);
  const run = (perDay) => simulate({ states, today, until, perDay, newToday, upcoming, maxIvl, target, daysPerWeek });
  const ok = (sim) => sim.safe >= sim.counted;
  if (daysBetween(today, until) < 0) {
    const sim = run(currentPerDay);
    return { perDay: null, reachable: false, sim, current: sim };
  }
  let lo = 1;
  let hi = MAX_PRO_TAG;
  let best = run(hi);
  if (!ok(best)) return { perDay: MAX_PRO_TAG, reachable: false, sim: best, current: run(currentPerDay) };
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const sim = run(mid);
    if (ok(sim)) { hi = mid; best = sim; } else lo = mid + 1;
  }
  const sim = run(hi);
  return { perDay: hi, reachable: true, sim, current: currentPerDay === hi ? sim : run(currentPerDay) };
}

/** Ab wann wäre mit perDay alles sicher? (null, wenn nicht bis `limit`) */
export function allSafeDate({ states, today, perDay, newToday = 0, upcoming = [], maxIvl, limit, daysPerWeek = 7 }) {
  if (perDay <= 0) return null;
  return simulate({ states, today, until: limit, perDay, newToday, upcoming, maxIvl, stopWhenSafe: true, daysPerWeek }).allSafeOn;
}
