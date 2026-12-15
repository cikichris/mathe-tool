// =====================================================================
//  Endspurt: Tagesstufen und Adventskalender
//
//  Alles wird aus den Antworten pro Tag berechnet (store.activityDays():
//  beantwortete Karten und Antworten bei „Methode erkennen“). Dafür ist
//  kein neuer Speicher nötig, und der Abgleich zwischen Geräten klappt
//  automatisch.
//
//  Reine Rechenfunktionen ohne Oberfläche, getestet in tools/test.mjs.
// =====================================================================

/** Tagesstufen: ab so vielen Antworten am Tag gibt es mehr Punkte pro Karte. */
export const STUFEN = [
  { id: 'bronze', ab: 50, faktor: 1.25, icon: '🥉', name: 'Bronze' },
  { id: 'silber', ab: 100, faktor: 1.5, icon: '🥈', name: 'Silber' },
  { id: 'gold', ab: 150, faktor: 1.75, icon: '🥇', name: 'Gold' },
  { id: 'diamant', ab: 200, faktor: 2, icon: '💎', name: 'Diamant' },
];

/** Erreichte Stufe bei n Antworten (oder null). */
export function stufeFor(n) {
  let s = null;
  for (const x of STUFEN) if (n >= x.ab) s = x;
  return s;
}

/** Nächste Stufe über n (oder null, wenn Diamant erreicht). */
export const nextStufe = (n) => STUFEN.find((x) => n < x.ab) || null;

/** Punkte-Faktor bei n Antworten. */
export const faktorFor = (n) => stufeFor(n)?.faktor || 1;

/** Wie viele Tage haben mindestens die Stufe mit dieser id erreicht? */
export function stufenTage(days, id) {
  const ab = STUFEN.find((x) => x.id === id).ab;
  return Object.values(days).filter((n) => n >= ab).length;
}

// ---------------------------------------------------------------------
//  Adventskalender bis Silvester
// ---------------------------------------------------------------------

export const ADVENT = { start: '2026-12-15', ende: '2026-12-31', ziel: 100 };

/** Pro Tag ein Türchen mit einem exklusiven Skyline-Extra (id beginnt mit „adv-“). */
export const TUERCHEN = [
  { d: '2026-12-15', id: 'adv-schneemann', icon: '⛄', titel: 'Schneemann' },
  { d: '2026-12-16', id: 'adv-tanne', icon: '🎄', titel: 'Weihnachtsbaum' },
  { d: '2026-12-17', id: 'adv-stand1', icon: '🍷', titel: 'Glühweinstand' },
  { d: '2026-12-18', id: 'adv-stand2', icon: '🍪', titel: 'Lebkuchenstand' },
  { d: '2026-12-19', id: 'adv-stand3', icon: '🎁', titel: 'Geschenkestand' },
  { d: '2026-12-20', id: 'adv-schneedach', icon: '🏔️', titel: 'Schnee auf den Dächern' },
  { d: '2026-12-21', id: 'adv-laternen', icon: '🏮', titel: 'Laternen' },
  { d: '2026-12-22', id: 'adv-eisbahn', icon: '⛸️', titel: 'Eisbahn' },
  { d: '2026-12-23', id: 'adv-schlitten', icon: '🛷', titel: 'Rentierschlitten' },
  { d: '2026-12-24', id: 'adv-stern', icon: '⭐', titel: 'Stern über der Stadt' },
  { d: '2026-12-25', id: 'adv-sternschnuppe', icon: '🌠', titel: 'Sternschnuppen' },
  { d: '2026-12-26', id: 'adv-karussell', icon: '🎠', titel: 'Karussell' },
  { d: '2026-12-27', id: 'adv-polarlicht', icon: '🌌', titel: 'Polarlicht' },
  { d: '2026-12-28', id: 'adv-pinguine', icon: '🐧', titel: 'Pinguine' },
  { d: '2026-12-29', id: 'adv-uhr', icon: '🕛', titel: 'Turmuhr' },
  { d: '2026-12-30', id: 'adv-wunderkerzen', icon: '✨', titel: 'Wunderkerzen' },
  { d: '2026-12-31', id: 'adv-silvester', icon: '🎆', titel: 'Silvester-Feuerwerk' },
];

/** Antworten, ab denen ein Diamant-Tag zusätzlich ein verpasstes Türchen öffnet. */
export const NACHHOL_AB = STUFEN[STUFEN.length - 1].ab;

/**
 * Welche Türchen sind offen?
 * Ein Türchen öffnet sich, wenn an seinem Tag mindestens ADVENT.ziel Antworten
 * gegeben wurden. Ein Diamant-Tag (ab NACHHOL_AB) öffnet zusätzlich das
 * früheste verpasste Türchen davor.
 *
 * @returns Map datum -> 'tag' | 'nachgeholt'
 */
export function offeneTuerchen(days, today) {
  const offen = new Map();
  const verpasst = [];
  for (const t of TUERCHEN) {
    if (t.d > today) break;
    const n = days[t.d] || 0;
    if (n >= ADVENT.ziel) offen.set(t.d, 'tag');
    if (n >= NACHHOL_AB && verpasst.length) offen.set(verpasst.shift(), 'nachgeholt');
    if (n < ADVENT.ziel && t.d < today) verpasst.push(t.d);
  }
  return offen;
}

/** Skyline-Extras aus geöffneten Türchen. */
export function adventExtras(days, today) {
  const offen = offeneTuerchen(days, today);
  return TUERCHEN.filter((t) => offen.has(t.d)).map((t) => t.id);
}

export const adventLaeuft = (today) => today >= ADVENT.start && today <= ADVENT.ende;
