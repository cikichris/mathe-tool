// =====================================================================
//  Skyline: Lernpunkte werden zu Hochhäusern
//
//  Jedes Klausurthema ist ein Turm. Punkte aus Karten dieses Themas
//  lassen ihn wachsen (ein Stockwerk je PUNKTE_PRO_STOCK Punkte).
//  Die Fenster leuchten je nach Klausurreife des Themas.
//  Alle Punkte zusammen sind außerdem Währung für Extras.
//  Gezeichnet wird als SVG direkt in der App, ganz ohne Bilder.
// =====================================================================

export const PUNKTE_PRO_STOCK = 5;
export const PUNKTE_MISSION = 15;
export const PUNKTE_MEILENSTEIN = 20;

export const REGELN = [
  ['Karte beantwortet', '1'],
  ['Rechenaufgabe gelöst', '3'],
  ['… ohne Tipp', '+2'],
  ['Eigene Lösung geprüft', '5'],
  ['Methode richtig erkannt', '1'],
  ['Fokusblock geschafft', '3'],
  ['Vorlesungsabschnitt verstanden', '2'],
  ['Übungsaufgabe vorbereitet', '5'],
  ['Schritt mitgedacht (Live-Modus)', '1'],
  ['Übung live komplett', '25'],
  ['Tagesmission geschafft', String(PUNKTE_MISSION)],
  ['Meilenstein erreicht', String(PUNKTE_MEILENSTEIN)],
];

// Reihenfolge = Reihenfolge im Laden (nach Preis). Extras mit „reif“ zeigen
// sich nur an klausurreifen Türmen: Sie belohnen echtes Lernen.
export const SHOP = [
  { id: 'wolken', icon: '☁️', titel: 'Wolken', text: 'Ziehen langsam über den Himmel', preis: 25 },
  { id: 'baeume', icon: '🌳', titel: 'Bäume', text: 'Grün zwischen den Türmen', preis: 30 },
  { id: 'mond', icon: '🌙', titel: 'Mond und Sterne', text: 'Für lange Lernabende', preis: 40 },
  { id: 'schnee', icon: '❄️', titel: 'Schneefall', text: 'Winterstimmung für die Lernphase', preis: 45 },
  { id: 'kran', icon: '🏗️', titel: 'Baukran', text: 'Steht beim kleinsten Turm, da wird noch gebaut', preis: 50 },
  { id: 'park', icon: '⛲', titel: 'Park', text: 'Wiese, Bank und Büsche vor der Skyline', preis: 60 },
  { id: 'lichter', icon: '✨', titel: 'Lichterketten', text: 'Bunte Lichter an den Dachkanten', preis: 65 },
  { id: 'antenne', icon: '📡', titel: 'Antenne', text: 'Blinkt auf deinem höchsten Turm', preis: 70 },
  { id: 'fluss', icon: '🌊', titel: 'Fluss', text: 'Ein Fluss vor der Skyline', preis: 80 },
  { id: 'ballon', icon: '🎈', titel: 'Heißluftballon', text: 'Schwebt über der Stadt', preis: 90 },
  { id: 'fahnen', icon: '🚩', titel: 'Siegesfahnen', text: 'Wehen auf jedem klausurreifen Turm', preis: 95, reif: true },
  { id: 'schiff', icon: '⛴️', titel: 'Ausflugsschiff', text: 'Fährt auf dem Fluss', preis: 100, braucht: 'fluss' },
  { id: 'tram', icon: '🚋', titel: 'Straßenbahn', text: 'Fährt am Fuß der Türme entlang', preis: 110 },
  { id: 'flugzeug', icon: '✈️', titel: 'Flugzeug mit Banner', text: 'Zieht den Countdown bis zur Klausur über die Stadt', preis: 120 },
  { id: 'heli', icon: '🚁', titel: 'Hubschrauber', text: 'Dreht seine Runden', preis: 130 },
  { id: 'riesenrad', icon: '🎡', titel: 'Riesenrad', text: 'Dreht sich am Stadtrand', preis: 150 },
  { id: 'bruecke', icon: '🌉', titel: 'Brücke', text: 'Stahlbrücke über den Fluss', preis: 160, braucht: 'fluss' },
  { id: 'scheinwerfer', icon: '🔦', titel: 'Scheinwerfer', text: 'Lichtkegel von klausurreifen Türmen, nachts', preis: 180, reif: true },
  { id: 'feuerwerk', icon: '🎆', titel: 'Feuerwerk', text: 'Für die Feier nach der Klausur', preis: 200 },
  { id: 'gold', icon: '👑', titel: 'Goldene Türme', text: 'Jeder klausurreife Turm glänzt golden', preis: 250, reif: true },
  // Wahrzeichen: große Bauwerke für viele Punkte
  { id: 'seilbahn', icon: '🚡', titel: 'Seilbahn', text: 'Gondel zwischen deinen zwei höchsten Türmen', preis: 400, wahrzeichen: true },
  { id: 'hochbahn', icon: '🚝', titel: 'Hochbahn', text: 'Zug auf Stelzen quer durch die Stadt', preis: 550, wahrzeichen: true },
  { id: 'stadion', icon: '🏟️', titel: 'Stadion', text: 'Mit Flutlicht am Stadtrand', preis: 600, wahrzeichen: true },
  { id: 'hafen', icon: '⚓', titel: 'Hafen', text: 'Containerkran und Kai am Fluss', preis: 700, braucht: 'fluss', wahrzeichen: true },
  { id: 'fernsehturm', icon: '🗼', titel: 'Fernsehturm', text: 'Überragt die ganze Skyline', preis: 800, wahrzeichen: true },
  { id: 'regenbogen', icon: '🌈', titel: 'Regenbogen', text: 'Spannt sich über die Stadt, braucht 50 % Klausurreife gesamt', preis: 1000, minReif: 0.5, wahrzeichen: true },
];

/**
 * Türme ausbauen: pro Klausurthema fünf Stufen, gespeichert wie Extras als
 * Shop-Eintrag `ausbau-<thema>-<n>`. Die oberen Stufen brauchen Klausurreife.
 */
export const AUSBAU = [
  { n: 1, titel: 'Fassadenlicht', preis: 80 },
  { n: 2, titel: 'Dachgarten', preis: 160 },
  { n: 3, titel: 'Glasfassade', preis: 320 },
  { n: 4, titel: 'Leuchtschrift', preis: 640, minReif: 0.5 },
  { n: 5, titel: 'Krone', preis: 1280, minReif: 0.8 },
];
export const ausbauId = (thema, n) => `ausbau-${thema}-${n}`;

/** Preis eines gekauften Eintrags (Extra oder Ausbaustufe), sonst 0. */
export function preisVon(id) {
  const x = SHOP.find((s) => s.id === id);
  if (x) return x.preis;
  const m = /^ausbau-(.+)-(\d)$/.exec(id);
  const a = m && AUSBAU.find((s) => s.n === Number(m[2]));
  return a ? a.preis : 0;
}

/** Erreichte Ausbaustufe eines Turms (0 bis 5). */
export function ausbauStufe(items, thema) {
  let n = 0;
  for (const a of AUSBAU) if (items.has(ausbauId(thema, a.n))) n = a.n;
  return n;
}

export const floorsFor = (points) => Math.floor(Math.max(0, points) / PUNKTE_PRO_STOCK);

const W = 400;
const H = 260;
const GROUND = 204;
const TOP_SPACE = 34;
/** Höhe, die der Körper des höchsten Turms höchstens bekommt. */
const TOWER_SPACE = GROUND - TOP_SPACE - 32;
const MAX_ROWS = 56;

/** Fester Zufallswert je Fenster, damit die Lichter nicht springen. */
function rand(a, b, c) {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const r1 = (n) => Math.round(n * 10) / 10;

function roof(style, x, w, top, h) {
  const cx = x + w / 2;
  switch (style) {
    case 0: return `<rect class="tw-body" x="${r1(x + w * 0.25)}" y="${r1(top - h * 0.5)}" width="${r1(w * 0.5)}" height="${r1(h * 0.5)}"/>`;
    case 1: return `<rect class="tw-body" x="${r1(x + 3)}" y="${r1(top - h * 0.45)}" width="${r1(w - 6)}" height="${r1(h * 0.45)}"/><rect class="tw-body" x="${r1(x + 7)}" y="${r1(top - h * 0.85)}" width="${r1(w - 14)}" height="${r1(h * 0.42)}"/>`;
    case 2: return `<polygon class="tw-body" points="${r1(x + 2)},${top} ${r1(x + w - 2)},${top} ${cx},${r1(top - h)}"/><line class="tw-needle" x1="${cx}" y1="${r1(top - h)}" x2="${cx}" y2="${r1(top - h * 1.6)}"/>`;
    case 3: return `<polygon class="tw-body" points="${x},${top} ${x + w},${top} ${x + w},${r1(top - h)}"/>`;
    case 4: return `<path class="tw-body" d="M${x} ${top} A ${r1(w / 2)} ${r1(h * 0.9)} 0 0 1 ${x + w} ${top} Z"/>`;
    case 5: return `<rect class="tw-body" x="${x}" y="${r1(top - h * 0.7)}" width="${r1(w * 0.36)}" height="${r1(h * 0.7)}"/><rect class="tw-body" x="${r1(x + w * 0.64)}" y="${r1(top - h * 0.7)}" width="${r1(w * 0.36)}" height="${r1(h * 0.7)}"/>`;
    case 6: return `<polygon class="tw-body" points="${x},${top} ${x},${r1(top - h * 0.7)} ${r1(x + w * 0.25)},${r1(top - h * 0.35)} ${cx},${r1(top - h)} ${r1(x + w * 0.75)},${r1(top - h * 0.35)} ${x + w},${r1(top - h * 0.7)} ${x + w},${top}"/>`;
    default: return `<polygon class="tw-body" points="${x},${top} ${x + w},${top} ${r1(cx + 3)},${r1(top - h)} ${r1(cx - 3)},${r1(top - h)}"/>`;
  }
}

function tree(x, y, s = 1) {
  return `<g class="sk-tree"><rect x="${r1(x - 0.8 * s)}" y="${r1(y - 7 * s)}" width="${r1(1.6 * s)}" height="${r1(7 * s)}"/><circle cx="${x}" cy="${r1(y - 9 * s)}" r="${r1(5 * s)}"/></g>`;
}

/**
 * towers: [{ id, kurz, floors, ready (0–1), reif (bool) }] in fester Reihenfolge
 * items:  Set der gebauten Extras
 * opts:   { night, mini, animate, banner } (banner: Text für das Flugzeug)
 */
export function skylineSVG(towersIn, items, opts = {}) {
  const has = (id) => items.has(id);
  // Sehr hohe Türme werden gemeinsam gestaucht, damit alles ins Bild passt:
  // höchstens MAX_ROWS Fensterreihen, Platz oben für Dach, Krone und Kranz.
  const realMax = Math.max(0, ...towersIn.map((t) => t.floors));
  const scale = realMax > MAX_ROWS ? MAX_ROWS / realMax : 1;
  const towers = towersIn.map((t) => ({ ...t, floors: t.floors > 0 ? Math.max(1, Math.round(t.floors * scale)) : 0 }));
  const maxFloors = Math.max(12, ...towers.map((t) => t.floors));
  const floorPx = Math.min(9, TOWER_SPACE / maxFloors);
  const river = has('fluss') && !opts.mini;
  const parts = [];

  // Himmel
  parts.push(`<rect class="sk-sky" x="0" y="0" width="${W}" height="${GROUND}"/>`);
  if (has('mond')) {
    if (opts.night) {
      for (let i = 0; i < 26; i += 1) {
        parts.push(`<circle class="sk-star" cx="${r1(rand(i, 7, 1) * W)}" cy="${r1(rand(i, 3, 2) * (GROUND - 70))}" r="${r1(0.5 + rand(i, 5, 9) * 0.9)}" style="animation-delay:${r1(rand(i, 1, 1) * 4)}s"/>`);
      }
    }
    parts.push(`<circle class="sk-moon" cx="352" cy="40" r="13"/><circle class="sk-sky-cut" cx="358" cy="35" r="11"/>`);
  }
  if (has('wolken')) {
    // gleichmäßig über die 80-Sekunden-Runde verteilt, damit immer Wolken zu sehen sind
    const clouds = [[30, 1, 0], [52, 0.8, -27], [22, 1.1, -54]];
    for (const [y, s, delay] of clouds) {
      parts.push(`<g class="sk-cloud" style="animation-delay:${delay}s"><g transform="translate(0 ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="14" ry="6"/><ellipse cx="-9" cy="2" rx="9" ry="5"/><ellipse cx="9" cy="2" rx="10" ry="5"/><ellipse cx="2" cy="-4" rx="8" ry="6"/></g></g>`);
    }
  }
  // Adventskalender: Himmel
  if (has('adv-polarlicht') && opts.night && !opts.mini) {
    parts.push(`<path class="sk-aurora sk-aurora-a" d="M-10 70 C 60 30, 120 90, 200 50 S 340 30, 410 60"/><path class="sk-aurora sk-aurora-b" d="M-10 90 C 80 60, 150 110, 230 70 S 360 60, 410 85"/>`);
  }
  if (has('adv-stern')) {
    const star = [];
    for (let k = 0; k < 10; k += 1) {
      const a = -Math.PI / 2 + (k * Math.PI) / 5;
      const rr = k % 2 ? 4 : 10;
      star.push(`${r1(200 + Math.cos(a) * rr)},${r1(24 + Math.sin(a) * rr)}`);
    }
    parts.push(`<polygon class="sk-xstar" points="${star.join(' ')}"/>`);
  }
  if (has('adv-sternschnuppe') && !opts.mini) {
    for (const [x, y, delay] of [[80, 20, 0], [260, 34, 3.5]]) {
      parts.push(`<g class="sk-shoot" style="animation-delay:${delay}s"><line x1="${x}" y1="${y}" x2="${x - 26}" y2="${y - 9}"/><circle cx="${x}" cy="${y}" r="1.4"/></g>`);
    }
  }
  if (has('adv-silvester') && !opts.mini) {
    const bursts = [[60, 50, 0, 'a', 22], [140, 30, 0.8, 'c', 18], [255, 45, 1.6, 'b', 24], [345, 28, 2.4, 'a', 18], [110, 88, 3.1, 'c', 20]];
    for (const [x, y, delay, c, len] of bursts) {
      let rays = '';
      for (let k = 0; k < 16; k += 1) {
        const a = (k / 16) * Math.PI * 2;
        rays += `<line x1="0" y1="0" x2="${r1(Math.cos(a) * len)}" y2="${r1(Math.sin(a) * len)}"/>`;
      }
      parts.push(`<g transform="translate(${x} ${y})"><g class="sk-firework sk-fw-${c}" style="animation-delay:${delay}s">${rays}</g></g>`);
    }
    parts.push(`<text class="sk-2027" x="300" y="100" text-anchor="middle">2027</text>`);
  }
  if (has('regenbogen')) {
    const cols = ['#e2553f', '#f39c32', '#f4d03f', '#5ac36a', '#4a90d9', '#8e6bd6'];
    parts.push(`<g class="sk-rainbow">${cols.map((c, k) => `<path d="M${20 + k * 4} ${GROUND} A ${180 - k * 4} ${150 - k * 4} 0 0 1 ${380 - k * 4} ${GROUND}" stroke="${c}"/>`).join('')}</g>`);
  }
  if (has('fernsehturm')) {
    // in die Lücke zwischen zwei niedrigen Nachbartürmen, nicht hinter den Ballon
    const nT = Math.max(1, towers.length);
    let fx = W - 12;
    let best = Infinity;
    for (let k = 1; k < nT; k += 1) {
      const bx = (k * W) / nT;
      if (bx > 36 && bx < 88) continue;
      const h = Math.max(towers[k - 1].floors, towers[k].floors);
      if (h < best) { best = h; fx = r1(bx); }
    }
    parts.push(`<g class="sk-tvtower"><path class="sk-tv-shaft" d="M${fx - 3} ${GROUND} L${fx - 1.2} 62 L${fx + 1.2} 62 L${fx + 3} ${GROUND} Z"/><circle class="sk-tv-ball" cx="${fx}" cy="58" r="7"/><rect class="sk-tv-ring" x="${fx - 8}" y="56.5" width="16" height="2" rx="1"/><line class="sk-mast" x1="${fx}" y1="51" x2="${fx}" y2="22"/><circle class="sk-blink" cx="${fx}" cy="21" r="1.6"/></g>`);
  }
  if (has('feuerwerk') && !opts.mini) {
    const bursts = [[90, 60, 0, 'a'], [210, 42, 1.3, 'b'], [310, 72, 2.4, 'c']];
    for (const [x, y, delay, c] of bursts) {
      let rays = '';
      for (let k = 0; k < 12; k += 1) {
        const a = (k / 12) * Math.PI * 2;
        rays += `<line x1="0" y1="0" x2="${r1(Math.cos(a) * 16)}" y2="${r1(Math.sin(a) * 16)}"/>`;
      }
      parts.push(`<g transform="translate(${x} ${y})"><g class="sk-firework sk-fw-${c}" style="animation-delay:${delay}s">${rays}</g></g>`);
    }
  }
  // Türme
  let tallest = null;
  let smallest = null;
  const infos = [];
  // Breite pro Turm richtet sich nach der Zahl der Klausurthemen
  const n = Math.max(1, towers.length);
  const SLOT = W / n;
  const shrink = Math.min(1, 8 / n);
  towers.forEach((t, i) => {
    const w = r1([30, 32, 26, 30, 32, 28, 30, 28][i % 8] * shrink);
    const x = r1(i * SLOT + (SLOT - w) / 2);
    const bodyH = t.floors * floorPx;
    const top = r1(GROUND - bodyH);
    const roofH = Math.min(18, 6 + t.floors * 0.6);
    const g = [];
    if (t.floors === 0) {
      // Baustelle
      g.push(`<rect class="tw-site" x="${x}" y="${GROUND - 3}" width="${w}" height="3"/>`);
      for (let k = 0; k <= 4; k += 1) g.push(`<line class="tw-fence" x1="${r1(x + (k * w) / 4)}" y1="${GROUND}" x2="${r1(x + (k * w) / 4)}" y2="${GROUND - 7}"/>`);
      g.push(`<line class="tw-fence" x1="${x}" y1="${GROUND - 5}" x2="${x + w}" y2="${GROUND - 5}"/>`);
    } else {
      g.push(`<rect class="tw-body" x="${x}" y="${top}" width="${w}" height="${r1(bodyH)}"/>`);
      if (t.floors >= 2) g.push(roof(i % 8, x, w, top, roofH));
      const cols = 3;
      const ww = (w - 8) / cols - 2;
      const wh = Math.max(1, floorPx * 0.55);
      for (let f = 0; f < t.floors; f += 1) {
        const y = r1(GROUND - (f + 1) * floorPx + (floorPx - wh) / 2);
        for (let c = 0; c < cols; c += 1) {
          const lit = rand(i + 1, f + 1, c + 1) < t.ready;
          g.push(`<rect class="tw-win ${lit ? 'is-lit' : ''}" x="${r1(x + 4 + c * (ww + 2) + 1)}" y="${y}" width="${r1(ww)}" height="${r1(wh)}"/>`);
        }
      }
      if (t.reif) g.push(`<circle class="tw-beacon" cx="${r1(x + w / 2)}" cy="${r1(top - (t.floors >= 2 ? roofH : 0) - 4)}" r="2.4"/>`);
    }
    const gold = has('gold') && t.reif && t.floors > 0;
    const lvl = t.floors > 0 ? ausbauStufe(items, t.id) : 0;
    if (lvl >= 1) g.unshift(`<rect class="tw-glow" x="${r1(x - 1)}" y="${r1(top - 1)}" width="${r1(w + 2)}" height="${r1(bodyH + 1)}" rx="1"/>`);
    if (lvl >= 2) {
      for (const bx of [x + 3, x + w - 3]) g.push(`<circle class="tw-garden" cx="${r1(bx)}" cy="${r1(top - 1.5)}" r="2.6"/>`);
      g.push(`<circle class="tw-garden" cx="${r1(x + w / 2)}" cy="${r1(top - 2)}" r="2"/>`);
    }
    if (lvl >= 4 && t.floors >= 4) {
      const label = String(t.kurz || '').replace(/[<>&"]/g, '').slice(0, 7);
      g.push(`<rect class="tw-sign" x="${r1(x + 1.5)}" y="${r1(top + 4)}" width="${r1(w - 3)}" height="8" rx="1.5"/><text class="tw-sign-text" x="${r1(x + w / 2)}" y="${r1(top + 10)}" text-anchor="middle">${label}</text>`);
    }
    if (lvl >= 5) {
      const cx = x + w / 2;
      const cy = top - (t.floors >= 2 ? roofH : 0) - 9;
      g.push(`<path class="tw-crown" d="M${r1(cx - 6)} ${r1(cy + 5)} L${r1(cx - 6)} ${r1(cy - 1)} L${r1(cx - 3)} ${r1(cy + 2)} L${r1(cx)} ${r1(cy - 3)} L${r1(cx + 3)} ${r1(cy + 2)} L${r1(cx + 6)} ${r1(cy - 1)} L${r1(cx + 6)} ${r1(cy + 5)} Z"/>`);
    }
    const roofTop = top - (t.floors >= 2 ? roofH : 0);
    if (t.richtfest && t.floors > 0 && lvl < 5) {
      // Richtkranz: grüner Kranz mit bunten Bändern über dem Dach
      const cx = r1(x + w / 2 + (t.reif ? 7 : 0));
      const cy = r1(roofTop - (t.reif ? 6 : 8));
      g.push(`<g class="tw-wreath"><line class="sk-mast" x1="${cx}" y1="${r1(cy + 4)}" x2="${cx}" y2="${r1(roofTop + 1)}"/><circle class="tw-wreath-ring" cx="${cx}" cy="${cy}" r="3.6"/>${['#e2553f', '#f4c542', '#4a90d9'].map((c, k) => `<path class="tw-ribbon" stroke="${c}" d="M${r1(cx - 2 + k * 2)} ${r1(cy + 3)} q1 3 0 6"/>`).join('')}</g>`);
    }
    if (t.baustelle) {
      // Baukran neben der Baustelle des Tages
      const mx = r1(Math.min(W - 3, x + w + 2.5));
      const jy = r1(Math.max(TOP_SPACE - 6, roofTop - 14));
      const jl = r1(Math.min(w + 6, mx - 2));
      g.push(`<g class="tw-bau"><line class="tw-bau-mast" x1="${mx}" y1="${GROUND}" x2="${mx}" y2="${jy - 4}"/><line class="tw-bau-jib" x1="${r1(mx - jl)}" y1="${jy}" x2="${r1(mx + 6)}" y2="${jy}"/><line class="tw-bau-tie" x1="${r1(mx - jl)}" y1="${jy}" x2="${mx}" y2="${jy - 4}"/><rect class="tw-bau-weight" x="${r1(mx + 3)}" y="${jy}" width="4" height="3"/><line class="tw-bau-rope" x1="${r1(mx - jl / 2)}" y1="${jy}" x2="${r1(mx - jl / 2)}" y2="${r1(jy + 10)}"/><rect class="tw-bau-load" x="${r1(mx - jl / 2 - 3)}" y="${r1(jy + 10)}" width="6" height="3"/><circle class="sk-blink" cx="${mx}" cy="${r1(jy - 5)}" r="1.3"/></g>`);
    }
    const cls = `tw tw-c${i % 3}${lvl >= 3 ? ' tw-glass' : ''}${gold ? ' tw-gold' : ''}${lvl >= 1 ? ` tw-lvl${lvl}` : ''}`;
    parts.push(`<g class="${cls}">${g.join('')}</g>`);
    const info = { i, x, w, body: top, top: t.floors === 0 ? GROUND : top - (t.floors >= 2 ? roofH : 0), floors: t.floors, reif: t.reif };
    infos.push(info);
    if (!tallest || info.floors > tallest.floors) tallest = info;
    if (!smallest || info.floors < smallest.floors) smallest = info;
  });

  if (has('adv-schneedach')) {
    for (const t of infos) {
      if (t.floors < 1) continue;
      parts.push(`<rect class="sk-snowcap" x="${r1(t.x - 0.8)}" y="${r1(t.body - 2.2)}" width="${r1(t.w + 1.6)}" height="3" rx="1.5"/>`);
    }
  }
  if (has('adv-wunderkerzen')) {
    let k = 0;
    for (const t of infos) {
      if (t.floors < 3) continue;
      for (let j = 0; j < 2; j += 1, k += 1) {
        const sx = r1(t.x + 4 + rand(t.i, j, 7) * (t.w - 8));
        const sy = r1(t.body + 4 + rand(t.i, j, 9) * (GROUND - t.body - 10));
        parts.push(`<g class="sk-sparkle" style="animation-delay:${r1((k % 5) * 0.35)}s"><line x1="${sx - 2.5}" y1="${sy}" x2="${sx + 2.5}" y2="${sy}"/><line x1="${sx}" y1="${sy - 2.5}" x2="${sx}" y2="${sy + 2.5}"/></g>`);
      }
    }
  }
  if (has('lichter')) {
    for (const t of infos) {
      if (t.floors < 1) continue;
      let k = 0;
      for (let lx = t.x + 2; lx <= t.x + t.w - 1; lx += 3.5, k += 1) {
        parts.push(`<circle class="sk-light sk-light-${k % 4}" cx="${r1(lx)}" cy="${r1(t.body + 0.8)}" r="1.3" style="animation-delay:${r1((k % 4) * 0.4)}s"/>`);
      }
    }
  }
  if (has('fahnen')) {
    for (const t of infos) {
      if (!t.reif || t.floors < 1) continue;
      const px = r1(t.x + t.w - 2.5);
      const py = r1(t.body - 13);
      parts.push(`<g class="sk-flag-pole"><line class="sk-mast" x1="${px}" y1="${r1(t.body)}" x2="${px}" y2="${py}"/><path class="sk-flag" d="M${px} ${py} l9 2.5 l-9 2.5 Z"/></g>`);
    }
  }
  if (has('scheinwerfer') && opts.night && !opts.mini) {
    const reif = infos.filter((t) => t.reif && t.floors > 0);
    reif.forEach((t, k) => {
      const cx = r1(t.x + t.w / 2);
      const by = r1(t.top);
      parts.push(`<polygon class="sk-beam" points="${cx},${by} ${r1(cx - 16)},${r1(by - 150)} ${r1(cx + 16)},${r1(by - 150)}" style="transform-origin:${cx}px ${by}px;animation-delay:${r1(-k * 1.7)}s"/>`);
    });
  }
  if (has('seilbahn')) {
    const two = infos.filter((t) => t.floors >= 3).sort((a, b) => b.floors - a.floors).slice(0, 2).sort((a, b) => a.x - b.x);
    if (two.length === 2) {
      const [a, b] = two;
      const x1 = r1(a.x + a.w / 2);
      const y1 = r1(a.body + 2);
      const x2 = r1(b.x + b.w / 2);
      const y2 = r1(b.body + 2);
      const mx = r1((x1 + x2) / 2);
      const my = r1(Math.max(y1, y2) + 18);
      const path = `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`;
      const cab = '<g><line class="sk-cable" x1="0" y1="-4" x2="0" y2="0"/><rect class="sk-gondola" x="-4" y="0" width="8" height="6" rx="1.5"/><rect class="sk-gondola-win" x="-2.8" y="1.2" width="5.6" height="2.2"/></g>';
      const move = opts.mini || opts.animate === false
        ? `<g transform="translate(${mx} ${r1((y1 + y2 + 2 * my) / 4)})">${cab}</g>`
        : `<g>${cab}<animateMotion dur="16s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" path="${path}"/></g>`;
      parts.push(`<g class="sk-ropeway"><path class="sk-cable" d="${path}"/>${move}</g>`);
    }
  }
  if (has('hochbahn')) {
    const hy = GROUND - 30;
    let pillars = '';
    for (let px = 10; px < W; px += 48) pillars += `<rect class="sk-elev-pillar" x="${px - 1.2}" y="${hy}" width="2.4" height="${GROUND - hy}"/>`;
    const cars = [0, 17, 34].map((cx) => `<rect class="sk-elev-car" x="${cx}" y="${hy - 8}" width="15" height="7" rx="2"/>${[3, 8].map((wx) => `<rect class="sk-tram-win" x="${cx + wx}" y="${hy - 6.5}" width="3.5" height="2.5"/>`).join('')}`).join('');
    parts.push(`<g class="sk-elevated">${pillars}<rect class="sk-elev-track" x="0" y="${hy}" width="${W}" height="2.2"/><g class="${opts.mini ? '' : 'sk-elev-train'}">${cars}</g></g>`);
  }
  if (has('adv-uhr') && tallest && tallest.floors >= 4) {
    const t = infos[tallest.i];
    const cx = r1(t.x + t.w / 2);
    const cy = r1(t.body + 9);
    // Silvester: fünf vor zwölf
    parts.push(`<g class="sk-clock"><circle cx="${cx}" cy="${cy}" r="5.5"/><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${r1(cy - 4.2)}"/><line x1="${cx}" y1="${cy}" x2="${r1(cx - 1.6)}" y2="${r1(cy - 2.8)}"/></g>`);
  }
  if (has('adv-schlitten') && !opts.mini) {
    const deer = (dx) => `<path class="sk-sleigh" d="M${dx} 0 l7 0 l2 -3 l1.5 0 l-1 3 l0 3 l-1.2 0 l0 -2 l-6 0 l0 2 l-1.2 0 Z"/><line class="sk-sleigh-line" x1="${dx + 9}" y1="-3" x2="${dx + 10.5}" y2="-6"/>`;
    parts.push(`<g class="sk-santa"><g transform="translate(0 40)"><path class="sk-sleigh-red" d="M0 0 l12 0 l3 -5 l2 0 l-2 7 l-15 0 Z"/><line class="sk-sleigh-line" x1="-2" y1="4" x2="17" y2="4"/><line class="sk-sleigh-line" x1="15" y1="-1" x2="22" y2="-1"/>${deer(22)}${deer(34)}</g></g>`);
  }
  if (has('ballon') && !opts.mini) {
    parts.push(`<g class="sk-balloon"><path class="sk-balloon-env" d="M60 52 C46 52 44 70 55 80 L58 86 L62 86 L65 80 C76 70 74 52 60 52 Z"/><path class="sk-balloon-stripe" d="M60 52 C55 60 55 74 58 86 L62 86 C65 74 65 60 60 52 Z"/><rect class="sk-basket" x="57" y="89" width="6" height="5" rx="1"/><line class="sk-rope" x1="58" y1="86" x2="57.5" y2="89"/><line class="sk-rope" x1="62" y1="86" x2="62.5" y2="89"/></g>`);
  }
  if (has('heli') && !opts.mini) {
    parts.push(`<g class="sk-heli"><g transform="translate(0 26)"><ellipse class="sk-heli-body" cx="0" cy="0" rx="9" ry="4.5"/><rect class="sk-heli-body" x="6" y="-1.5" width="14" height="2"/><rect class="sk-heli-body" x="19" y="-4" width="2" height="5"/><line class="sk-heli-rotor" x1="-12" y1="-6" x2="12" y2="-6"/><line class="sk-heli-mast" x1="0" y1="-6" x2="0" y2="-4"/><line class="sk-heli-mast" x1="-5" y1="6" x2="5" y2="6"/></g></g>`);
  }

  if (has('antenne') && tallest && tallest.floors > 0) {
    const cx = r1(tallest.x + tallest.w / 2);
    parts.push(`<line class="sk-mast" x1="${cx}" y1="${r1(tallest.top)}" x2="${cx}" y2="${r1(tallest.top - 22)}"/><line class="sk-mast" x1="${r1(cx - 3)}" y1="${r1(tallest.top - 8)}" x2="${r1(cx + 3)}" y2="${r1(tallest.top - 8)}"/><circle class="sk-blink" cx="${cx}" cy="${r1(tallest.top - 23)}" r="1.8"/>`);
  }
  if (has('kran') && smallest) {
    const mx = r1(smallest.x + smallest.w + 5);
    const mastTop = r1(Math.min(GROUND - 60, smallest.top - 26));
    let lattice = '';
    for (let y = GROUND; y > mastTop + 4; y -= 6) lattice += `<line class="sk-crane-thin" x1="${mx - 2}" y1="${y}" x2="${mx + 2}" y2="${y - 6}"/>`;
    parts.push(`<g class="sk-crane"><line class="sk-crane-mast" x1="${mx}" y1="${GROUND}" x2="${mx}" y2="${mastTop}"/>${lattice}<line class="sk-crane-jib" x1="${r1(mx - 30)}" y1="${mastTop}" x2="${r1(mx + 12)}" y2="${mastTop}"/><rect class="sk-crane-weight" x="${r1(mx + 7)}" y="${mastTop}" width="6" height="4"/><line class="sk-crane-thin sk-crane-hook" x1="${r1(mx - 22)}" y1="${mastTop}" x2="${r1(mx - 22)}" y2="${r1(mastTop + 22)}"/><rect class="sk-crane-weight" x="${r1(mx - 24)}" y="${r1(mastTop + 22)}" width="4" height="3"/></g>`);
  }

  if (has('flugzeug') && !opts.mini) {
    const text = String(opts.banner || 'Mathe – du schaffst das!').replace(/[<>&"]/g, '');
    const bw = Math.max(60, Math.round(text.length * 3.3 + 10));
    parts.push(`<g class="sk-plane"><g transform="translate(0 66)"><line class="sk-rope" x1="${-bw}" y1="0" x2="-4" y2="0"/><rect class="sk-banner" x="${-bw - 4}" y="-5" width="${bw}" height="10" rx="1"/><text class="sk-banner-text" x="${-bw / 2 - 4}" y="2.2" text-anchor="middle">${text}</text><path class="sk-plane-body" d="M0 -2 L18 -2 Q24 0 18 2 L0 2 Z"/><path class="sk-plane-body" d="M8 -2 L5 -9 L9 -9 L13 -2 Z"/><path class="sk-plane-body" d="M8 2 L5 8 L9 8 L13 2 Z"/><path class="sk-plane-body" d="M0 -2 L-2 -7 L2 -7 L3 -2 Z"/></g></g>`);
  }
  if (has('riesenrad')) {
    const cx = 372;
    const cy = GROUND - 27;
    const rad = 22;
    let spokes = '';
    for (let k = 0; k < 8; k += 1) {
      const a = (k / 8) * Math.PI * 2;
      const ex = r1(cx + Math.cos(a) * rad);
      const ey = r1(cy + Math.sin(a) * rad);
      spokes += `<line class="sk-wheel-spoke" x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}"/><rect class="sk-wheel-cab sk-light-${k % 4}" x="${r1(ex - 2)}" y="${r1(ey - 1.5)}" width="4" height="3" rx="0.8"/>`;
    }
    parts.push(`<g class="sk-wheel"><line class="sk-wheel-leg" x1="${cx}" y1="${cy}" x2="${cx - 12}" y2="${GROUND}"/><line class="sk-wheel-leg" x1="${cx}" y1="${cy}" x2="${cx + 12}" y2="${GROUND}"/><g class="sk-wheel-rot" style="transform-origin:${cx}px ${cy}px"><circle class="sk-wheel-rim" cx="${cx}" cy="${cy}" r="${rad}"/>${spokes}</g><circle class="sk-wheel-hub" cx="${cx}" cy="${cy}" r="2"/></g>`);
  }

  // Boden
  parts.push(`<rect class="sk-street" x="0" y="${GROUND}" width="${W}" height="${H - GROUND}"/>`);
  if (has('tram') && !opts.mini) {
    parts.push(`<line class="sk-rail" x1="0" y1="${GROUND + 0.5}" x2="${W}" y2="${GROUND + 0.5}"/><g class="sk-tram"><rect class="sk-tram-body" x="0" y="${GROUND - 9}" width="34" height="8.5" rx="2"/>${[3, 10, 17, 24].map((wx) => `<rect class="sk-tram-win" x="${wx}" y="${GROUND - 7.5}" width="5" height="3"/>`).join('')}<line class="sk-mast" x1="17" y1="${GROUND - 9}" x2="22" y2="${GROUND - 15}"/></g>`);
  }
  if (has('baeume')) {
    for (let i = 1; i < n; i += 1) parts.push(tree(i * SLOT, GROUND, i % 2 ? 1 : 0.8));
  }
  if (has('park') && !opts.mini) {
    parts.push(`<rect class="sk-grass" x="0" y="${GROUND + 2}" width="${W}" height="9"/>`);
    for (const [x, s] of [[18, 0.9], [130, 0.7], [255, 0.8], [385, 0.9]]) parts.push(tree(x, GROUND + 9, s));
    for (const x of [60, 175, 300, 340]) parts.push(`<circle class="sk-bush" cx="${x}" cy="${GROUND + 9}" r="3.2"/>`);
    parts.push(`<g class="sk-bench"><rect x="205" y="${GROUND + 5}" width="12" height="1.6"/><rect x="205" y="${GROUND + 2.5}" width="12" height="1.2"/><rect x="206" y="${GROUND + 6.5}" width="1.2" height="3"/><rect x="214.8" y="${GROUND + 6.5}" width="1.2" height="3"/></g>`);
  }
  if (has('stadion')) {
    const sx = 72;
    parts.push(`<g class="sk-stadium"><path class="sk-stadium-bowl" d="M${sx - 30} ${GROUND} L${sx - 26} ${GROUND - 11} Q${sx} ${GROUND - 16} ${sx + 26} ${GROUND - 11} L${sx + 30} ${GROUND} Z"/><path class="sk-stadium-rim" d="M${sx - 26} ${GROUND - 11} Q${sx} ${GROUND - 16} ${sx + 26} ${GROUND - 11}"/>${[-24, 24].map((dx) => `<line class="sk-mast" x1="${sx + dx}" y1="${GROUND - 11}" x2="${sx + dx}" y2="${GROUND - 30}"/><rect class="sk-floodlight" x="${sx + dx - 3}" y="${GROUND - 33}" width="6" height="3" rx="0.6"/>`).join('')}</g>`);
  }
  // Adventskalender: Platz vor den Türmen
  if (has('adv-laternen')) {
    for (let k = 0; k < 9; k += 1) {
      const lx = 14 + k * 47;
      parts.push(`<g class="sk-lantern"><line x1="${lx}" y1="${GROUND + 3}" x2="${lx}" y2="${GROUND - 13}"/><circle cx="${lx}" cy="${GROUND - 14}" r="2"/></g>`);
    }
  }
  if (has('adv-eisbahn')) {
    parts.push(`<ellipse class="sk-ice" cx="330" cy="${GROUND + 7}" rx="32" ry="5.5"/>`);
  }
  if (has('adv-pinguine')) {
    const iy = GROUND + (has('adv-eisbahn') ? 6 : 2);
    for (const [px, s] of [[316, 1], [329, 0.8], [343, 1]]) {
      parts.push(`<g class="sk-penguin" transform="translate(${px} ${iy}) scale(${s})"><ellipse cx="0" cy="-4" rx="2.6" ry="4"/><ellipse class="sk-penguin-belly" cx="0.5" cy="-3.6" rx="1.5" ry="2.8"/><circle cx="0" cy="-8.5" r="1.9"/><path class="sk-penguin-beak" d="M1.6 -8.8 l1.8 0.5 l-1.8 0.5 Z"/></g>`);
    }
  }
  const stand = (x, roofCls, steam) => `<g class="sk-stand"><rect class="sk-stand-body" x="${x - 9}" y="${GROUND - 9}" width="18" height="9"/><rect class="sk-stand-counter" x="${x - 9}" y="${GROUND - 4}" width="18" height="1.5"/><path class="${roofCls}" d="M${x - 11} ${GROUND - 9} L${x} ${GROUND - 16} L${x + 11} ${GROUND - 9} Z"/>${steam ? `<path class="sk-steam" d="M${x - 3} ${GROUND - 17} q-2 -3 0 -6 q2 -3 0 -6"/><path class="sk-steam" style="animation-delay:1s" d="M${x + 3} ${GROUND - 17} q-2 -3 0 -6 q2 -3 0 -6"/>` : ''}</g>`;
  if (has('adv-stand1')) parts.push(stand(150, 'sk-stand-roof-a', !opts.mini));
  if (has('adv-stand2')) parts.push(stand(250, 'sk-stand-roof-b', false));
  if (has('adv-stand3')) parts.push(stand(110, 'sk-stand-roof-c', false));
  if (has('adv-karussell')) {
    const kx = 288;
    parts.push(`<g class="sk-carousel"><rect class="sk-carousel-base" x="${kx - 13}" y="${GROUND - 3}" width="26" height="3" rx="1"/>${[-9, -3, 3, 9].map((dx) => `<line class="sk-carousel-pole" x1="${kx + dx}" y1="${GROUND - 3}" x2="${kx + dx}" y2="${GROUND - 15}"/>`).join('')}${[-9, 3].map((dx, k) => `<rect class="sk-light-${k + 1}" x="${kx + dx - 2}" y="${GROUND - 9}" width="4" height="3" rx="1"/>`).join('')}<path class="sk-carousel-roof" d="M${kx - 15} ${GROUND - 15} L${kx} ${GROUND - 25} L${kx + 15} ${GROUND - 15} Z"/><circle class="sk-light-1" cx="${kx}" cy="${GROUND - 26}" r="1.4"/></g>`);
  }
  if (has('adv-tanne')) {
    const tx = 200;
    const ornaments = [[-6, -12], [5, -16], [-3, -22], [4, -27], [-7, -6], [7, -8]];
    parts.push(`<g class="sk-xtree"><rect class="sk-xtree-trunk" x="${tx - 2}" y="${GROUND - 5}" width="4" height="5"/><path d="M${tx - 13} ${GROUND - 5} L${tx} ${GROUND - 22} L${tx + 13} ${GROUND - 5} Z"/><path d="M${tx - 10} ${GROUND - 15} L${tx} ${GROUND - 30} L${tx + 10} ${GROUND - 15} Z"/><path d="M${tx - 7} ${GROUND - 24} L${tx} ${GROUND - 37} L${tx + 7} ${GROUND - 24} Z"/>${ornaments.map(([dx, dy], k) => `<circle class="sk-light sk-light-${k % 4}" cx="${tx + dx}" cy="${GROUND + dy}" r="1.3" style="animation-delay:${r1(k * 0.3)}s"/>`).join('')}<polygon class="sk-xstar" points="${tx},${GROUND - 42} ${tx + 1.6},${GROUND - 38.5} ${tx + 4},${GROUND - 38.5} ${tx + 2},${GROUND - 36.5} ${tx + 2.8},${GROUND - 33.5} ${tx},${GROUND - 35.3} ${tx - 2.8},${GROUND - 33.5} ${tx - 2},${GROUND - 36.5} ${tx - 4},${GROUND - 38.5} ${tx - 1.6},${GROUND - 38.5}"/></g>`);
  }
  if (has('adv-schneemann')) {
    const sx = 24;
    parts.push(`<g class="sk-snowman"><circle cx="${sx}" cy="${GROUND - 6}" r="6"/><circle cx="${sx}" cy="${GROUND - 15.5}" r="4.5"/><circle cx="${sx}" cy="${GROUND - 23}" r="3.4"/><circle class="sk-snowman-eye" cx="${sx - 1.2}" cy="${GROUND - 23.8}" r="0.5"/><circle class="sk-snowman-eye" cx="${sx + 1.2}" cy="${GROUND - 23.8}" r="0.5"/><path class="sk-snowman-nose" d="M${sx} ${GROUND - 22.6} l4 0.6 l-4 0.6 Z"/><rect class="sk-snowman-hat" x="${sx - 3.5}" y="${GROUND - 27}" width="7" height="1.2"/><rect class="sk-snowman-hat" x="${sx - 2.3}" y="${GROUND - 31}" width="4.6" height="4.2"/></g>`);
  }
  if (river) {
    const ry = GROUND + 14;
    parts.push(`<rect class="sk-river" x="0" y="${ry}" width="${W}" height="${H - ry}"/>`);
    let waves = '';
    for (let k = 0; k < 4; k += 1) {
      const y = ry + 8 + k * 9;
      let d = `M-20 ${y}`;
      for (let x = -20; x < W + 20; x += 20) d += ` q5 -2.5 10 0 t10 0`;
      waves += `<path class="sk-wave" d="${d}" style="animation-delay:${k * 0.7}s"/>`;
    }
    parts.push(waves);
    if (has('bruecke')) {
      const by = ry + 12;
      let truss = '';
      for (let x = 70; x < 330; x += 20) truss += `<line class="sk-bridge-thin" x1="${x}" y1="${by}" x2="${x + 10}" y2="${by - 12}"/><line class="sk-bridge-thin" x1="${x + 10}" y1="${by - 12}" x2="${x + 20}" y2="${by}"/>`;
      parts.push(`<g class="sk-bridge"><line class="sk-bridge-main" x1="40" y1="${by}" x2="360" y2="${by}"/><line class="sk-bridge-main" x1="70" y1="${by - 12}" x2="330" y2="${by - 12}"/><line class="sk-bridge-main" x1="40" y1="${by}" x2="70" y2="${by - 12}"/><line class="sk-bridge-main" x1="330" y1="${by - 12}" x2="360" y2="${by}"/>${truss}${[120, 200, 280].map((x) => `<rect class="sk-bridge-pier" x="${x - 3}" y="${by}" width="6" height="${H - by}"/>`).join('')}</g>`);
    }
    if (has('hafen')) {
      const hx = 318;
      const colors = ['#d33b2f', '#2748b8', '#2e8b57', '#f0a020'];
      let boxes = '';
      for (let k = 0; k < 8; k += 1) boxes += `<rect x="${hx + 6 + (k % 4) * 15}" y="${ry - 1 - Math.floor(k / 4) * 6 + 2}" width="14" height="5.5" fill="${colors[k % 4]}"/>`;
      parts.push(`<g class="sk-harbour"><rect class="sk-quay" x="${hx}" y="${ry + 3}" width="${W - hx}" height="7"/>${boxes}<g class="sk-gantry"><line x1="${hx + 20}" y1="${ry + 3}" x2="${hx + 20}" y2="${ry - 32}"/><line x1="${hx + 46}" y1="${ry + 3}" x2="${hx + 46}" y2="${ry - 32}"/><line x1="${hx + 4}" y1="${ry - 30}" x2="${hx + 60}" y2="${ry - 30}"/><line class="sk-crane-thin sk-crane-hook" x1="${hx + 10}" y1="${ry - 30}" x2="${hx + 10}" y2="${ry - 12}"/></g></g>`);
    }
    if (has('schiff')) {
      const sy = ry + 30;
      parts.push(`<g class="sk-ship"><path class="sk-ship-hull" d="M0 ${sy} L44 ${sy} L39 ${sy + 6} L5 ${sy + 6} Z"/><rect class="sk-ship-deck" x="8" y="${sy - 6}" width="26" height="6" rx="1"/>${[11, 17, 23, 29].map((wx) => `<rect class="sk-tram-win" x="${wx}" y="${sy - 4.5}" width="3" height="2.5"/>`).join('')}<rect class="sk-ship-funnel" x="18" y="${sy - 10}" width="4" height="4"/></g>`);
    }
  }

  if (has('schnee') && !opts.mini) {
    for (let k = 0; k < 45; k += 1) {
      const dur = r1(7 + rand(k, 11, 3) * 7);
      parts.push(`<circle class="sk-snow" cx="${r1(rand(k, 2, 8) * W)}" cy="-6" r="${r1(0.7 + rand(k, 9, 4) * 1.1)}" style="animation-duration:${dur}s;animation-delay:${r1(-rand(k, 4, 6) * dur)}s"/>`);
    }
  }

  const label = towersIn.map((t) => `${t.kurz}: ${t.floors} Stockwerke`).join(', ');
  return `<svg class="skyline ${opts.night ? 'is-night' : 'is-day'} ${opts.animate === false ? 'no-anim' : ''} ${opts.mini ? 'is-mini' : ''}" viewBox="0 ${opts.mini ? 24 : 0} ${W} ${opts.mini ? GROUND - 18 : H}" role="img" aria-label="Deine Skyline. ${label}">${parts.join('')}</svg>`;
}
