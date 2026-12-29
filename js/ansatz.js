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

/**
 * Wie gut sitzt jeder Ansatz? stats: drill-Statistik (Schlüssel a:<card>).
 * Ergebnis pro Ansatz: { id, right, wrong, total, rate } – rate null, wenn
 * noch nie geübt. Ein Ansatz gilt als „sicher“ ab 3 Antworten und 80 %.
 */
export function ansatzStand(items, stats) {
  const out = new Map();
  for (const { card, a } of items) {
    const s = out.get(a) || { id: a, right: 0, wrong: 0, total: 0, aufgaben: 0 };
    const [r = 0, w = 0] = stats[statKey(card.id)] || [];
    s.right += r;
    s.wrong += w;
    s.total += r + w;
    s.aufgaben += 1;
    out.set(a, s);
  }
  for (const s of out.values()) s.rate = s.total ? s.right / s.total : null;
  return out;
}

export const sicher = (s) => s.total >= 3 && s.rate >= 0.8;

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
