// =====================================================================
//  Baustelle des Tages und Richtfest
//
//  Jeder Turm der Skyline durchläuft drei Bauziele, gemessen an der
//  Klausurreife seines Themas: Rohbau (40 %, an einem Tag machbar, wenn
//  alles einmal gelernt ist), Richtfest (70 %) und klausurreif (80 %).
//  Jeden Tag ist ein Thema die „Baustelle des Tages“: Karten daraus
//  bringen doppelte Punkte. Gewählt wird das Thema, das dem nächsten
//  Richtfest am nächsten ist und heute offene Karten hat.
//  Alles wird aus dem Lernstand berechnet; erreichte Ziele werden als
//  Meilenstein-IDs `bau-<ziel>-<thema>` gemerkt (einmalig, mit Bonus).
// =====================================================================

export const ZIELE = [
  { id: 'rohbau', ab: 0.4, icon: '🧱', name: 'Rohbau', bonus: 30, text: 'Das Thema ist einmal komplett gelernt.' },
  { id: 'richtfest', ab: 0.7, icon: '🎉', name: 'Richtfest', bonus: 100, text: 'Das Thema sitzt auch nach ein paar Tagen noch.' },
  { id: 'reif', ab: 0.8, icon: '⭐', name: 'Klausurreif', bonus: 150, text: 'Das Thema ist bereit für die Klausur.' },
];

export const RICHTFEST = ZIELE[1].ab;
/** Punktefaktor für Karten aus der Baustelle des Tages. */
export const BAU_BONUS = 2;

export const bauId = (ziel, thema) => `bau-${ziel}-${thema}`;

/** Höchstes erreichtes Bauziel (oder null). */
export function zielFor(r) {
  return ZIELE.filter((z) => r >= z.ab).pop() || null;
}

/** Nächstes noch nicht erreichtes Bauziel (oder null). */
export function nextZiel(r) {
  return ZIELE.find((z) => r < z.ab) || null;
}

/**
 * Baustelle des Tages. towers: [{ id, ready, offen }], offen = Karten, die
 * man heute noch lernen kann. Eigene Wahl (gewaehlt) gilt, solange dort
 * etwas offen ist. Sonst: das Thema unter 70 % mit der höchsten Reife, dann
 * das schwächste unter 80 %, dann irgendeins mit offenen Karten.
 */
export function baustelle(towers, gewaehlt = null) {
  const open = towers.filter((t) => t.offen > 0);
  const own = gewaehlt && open.find((t) => t.id === gewaehlt);
  if (own) return own.id;
  const best = (list, cmp) => list.slice().sort(cmp)[0]?.id || null;
  return best(open.filter((t) => t.ready < RICHTFEST), (a, b) => b.ready - a.ready)
    || best(open.filter((t) => t.ready < ZIELE[2].ab), (a, b) => a.ready - b.ready)
    || best(open, (a, b) => a.ready - b.ready);
}

/** Ziele, die ein Turm erreicht hat, aber noch nicht gefeiert wurden. */
export function neueZiele(towers, got) {
  const out = [];
  for (const t of towers) {
    for (const z of ZIELE) {
      if (t.ready >= z.ab && !got[bauId(z.id, t.id)]) out.push({ thema: t.id, ziel: z });
    }
  }
  return out;
}

/** Wie viele Türme ein Ziel schon einmal erreicht haben (aus den Meilensteinen). */
export function zielCount(got, ziel) {
  const p = `bau-${ziel}-`;
  return Object.keys(got).filter((k) => k.startsWith(p)).length;
}
