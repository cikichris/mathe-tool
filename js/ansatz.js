// Ansatz finden: Aufgaben aus Vorlesung und Übung, bei denen man nur
// entscheidet, womit man anfängt. Reine Logik ohne Oberfläche (testbar).
import { ANSAETZE, ANSATZ_REZEPT, ANSATZ_KARTE } from '../content/ansatz.js';

export const ansatzById = new Map(ANSAETZE.map((a) => [a.id, a]));

/** Ansatz einer Karte (oder null, wenn sie nicht im Training ist). */
export function ansatzFor(card) {
  if (card.typ !== 'aufgabe') return null;
  if (Object.hasOwn(ANSATZ_KARTE, card.id)) return ANSATZ_KARTE[card.id];
  return ANSATZ_REZEPT[card.rezept] || null;
}

/** Alle Trainingsaufgaben: { card, a } mit a = Ansatz-ID. */
export function ansatzItems(cards) {
  return cards.map((card) => ({ card, a: ansatzFor(card) })).filter((x) => x.a && ansatzById.has(x.a));
}

/** Schlüssel in den Statistiken von „Methode erkennen“ (user_data 'drill'). */
export const statKey = (cardId) => `a:${cardId}`;

/**
 * Antwortmöglichkeiten: der richtige Ansatz und bis zu drei falsche, zuerst
 * aus demselben Klausurthema und aus `nah`, sonst aus verwandten Themen.
 * rand: Zufallsfunktion (für Tests austauschbar).
 */
export function ansatzOptions(item, rand = Math.random, n = 4) {
  const right = ansatzById.get(item.a);
  const themen = new Set([item.card.klausurthema, right.thema]);
  const shuffle = (list) => list.map((x) => [rand(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  const near = shuffle([
    ...(right.nah || []),
    ...ANSAETZE.filter((a) => themen.has(a.thema)).map((a) => a.id),
  ].filter((id, i, all) => id !== right.id && all.indexOf(id) === i));
  const far = shuffle(ANSAETZE.map((a) => a.id).filter((id) => id !== right.id && !near.includes(id)));
  const wrong = [...near, ...far].slice(0, n - 1);
  return shuffle([right.id, ...wrong]);
}

/** Schlüssel für die letzten Antworten zu einem Ansatz (gleiche Statistik). */
export const verlaufKey = (ansatzId) => `s:${ansatzId}`;
/** So viele Antworten pro Ansatz zählen: Alte Fehler fallen dadurch wieder heraus. */
export const VERLAUF = 5;
const MIN = 3;

/** Aufgaben eines Klausurthemas: Karte oder Ansatz gehören dazu. */
export const imThema = (items, themaId) => items.filter((x) => x.card.klausurthema === themaId || ansatzById.get(x.a).thema === themaId);

/**
 * Wie gut sitzt jeder Ansatz? Gezählt werden nur die letzten 5 Antworten.
 * Ergebnis pro Ansatz: { id, right, wrong, total, rate }, rate null, wenn
 * noch nie geübt. „Sicher“ = mindestens 3 Antworten und 80 % richtig.
 */
export function ansatzStand(items, stats) {
  const out = new Map();
  for (const { a } of items) {
    if (out.has(a)) continue;
    const verlauf = stats[verlaufKey(a)]?.[3] || '';
    const total = verlauf.length;
    const right = [...verlauf].filter((x) => x === '1').length;
    out.set(a, { id: a, right, wrong: total - right, total, rate: total ? right / total : null });
  }
  return out;
}

export const sicher = (s) => s.total >= MIN && s.rate >= 0.8;

/**
 * Ansatz-Sicherheit (0 bis 1), eigener Balken neben der Klausurreife:
 * Durchschnitt über alle Ansätze. Sicher = voll, sonst Anteil richtiger
 * Antworten (bei weniger als 3 Antworten auf 3 gerechnet), neu = 0.
 */
export function ansatzWert(list) {
  const all = [...list];
  if (!all.length) return 0;
  return all.reduce((sum, s) => sum + (sicher(s) ? 1 : s.right / Math.max(MIN, s.total)), 0) / all.length;
}

export function ansatzLabel(wert) {
  if (wert <= 0) return 'Noch nicht geübt';
  if (wert < 0.4) return 'Am Anfang';
  if (wert < 0.7) return 'Wird besser';
  if (wert < 0.9) return 'Gutes Gespür';
  return 'Sehr sicher';
}

/**
 * Gewichtete Auswahl von n Aufgaben: neue und oft falsch beantwortete
 * Aufgaben kommen häufiger, dazu Ansätze, die noch nicht sicher sitzen.
 */
export function pickAnsatz(items, stats, n, rand = Math.random) {
  const stand = ansatzStand(items, stats);
  const pool = items.map((x) => {
    const [r = 0, w = 0] = stats[statKey(x.card.id)] || [];
    let wt = (r + w === 0 ? 3 : 1) + 3 * w - 0.5 * r;
    if (!sicher(stand.get(x.a))) wt += 1;
    return { x, w: Math.max(0.3, wt) };
  });
  const out = [];
  const seen = new Set();
  while (out.length < n && pool.length) {
    const total = pool.reduce((sum, p) => sum + p.w, 0);
    let roll = rand() * total;
    const idx = pool.findIndex((p) => (roll -= p.w) <= 0);
    const { x } = pool.splice(idx === -1 ? pool.length - 1 : idx, 1)[0];
    // Derselbe Ansatz höchstens zweimal pro Runde, solange es Auswahl gibt
    const twice = out.filter((o) => o.a === x.a).length >= 2;
    if (twice && pool.some((p) => !seen.has(p.x.a))) continue;
    seen.add(x.a);
    out.push(x);
  }
  return out;
}
