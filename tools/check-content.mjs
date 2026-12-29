// Prüft alle Inhaltsdateien: Pflichtfelder, eindeutige IDs, Verweise,
// und ob sich jede Formel mit KaTeX setzen lässt.
//
//   node tools/check-content.mjs
import { createRequire } from 'node:module';
import { WOCHEN } from '../content/index.js';
import { METHODEN, GRUPPEN, AUFGABEN } from '../content/methoden.js';
import { THEMEN, OHNE_THEMA } from '../content/themen.js';
import { DURCHGAENGE } from '../content/durchgang/index.js';
import { ANSAETZE, ANSATZ_REZEPT, ANSATZ_KARTE } from '../content/ansatz.js';

const require = createRequire(import.meta.url);
const katex = require('../vendor/katex/katex.min.js');

const THEMA_BEKANNT = new Set([...THEMEN.flatMap((t) => t.themen), ...OHNE_THEMA]);
const TYPEN = ['definition', 'satz', 'formel', 'verfahren', 'verstaendnis', 'aufgabe'];
const HERKUNFT = ['offiziell', 'vorlesung', 'claude', 'zusatz'];
const errors = [];
const ids = new Set();
const sheetIds = new Set();
const allCards = [];
let formulas = 0;

function checkMath(where, text) {
  if (text === undefined || text === null) return;
  if (typeof text !== 'string') { errors.push(`${where}: kein Text`); return; }
  if (/undefined|\[object Object\]/.test(text)) errors.push(`${where}: enthält "undefined" (\${...} im Text?)`);
  const parts = text.split('$$');
  if (parts.length % 2 === 0) errors.push(`${where}: ungerade Anzahl $$`);
  parts.forEach((part, i) => {
    if (i % 2 === 1) return render(where, part, true);
    const inline = part.split('$');
    if (inline.length % 2 === 0) errors.push(`${where}: ungerade Anzahl $`);
    inline.forEach((m, k) => { if (k % 2 === 1) render(where, m, false); });
  });
}

function render(where, tex, displayMode) {
  formulas += 1;
  try {
    katex.renderToString(tex, { displayMode, throwOnError: true, strict: 'error' });
  } catch (err) {
    errors.push(`${where}: Formel "${tex}" -> ${err.message}`);
  }
}

for (const woche of WOCHEN) {
  for (const unit of woche.einheiten) {
    for (const key of ['id', 'art', 'nummer', 'datum', 'titel', 'ueberblick', 'karten']) {
      if (unit[key] === undefined) errors.push(`${unit.id}: Feld "${key}" fehlt`);
    }
    checkMath(`${unit.id}.ueberblick`, unit.ueberblick);
    for (const d of unit.besprechung || []) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) errors.push(`${unit.id}: Besprechungsdatum "${d}" nicht im Format JJJJ-MM-TT`);
    }
    for (const card of unit.karten) {
      const w = card.id || `${unit.id}/(ohne id)`;
      allCards.push(card);
      if (!card.id) errors.push(`${w}: id fehlt`);
      if (ids.has(card.id)) errors.push(`${w}: id doppelt vergeben`);
      ids.add(card.id);
      if (!card.id?.startsWith(`${unit.id}-`)) errors.push(`${w}: id muss mit "${unit.id}-" beginnen`);
      if (!TYPEN.includes(card.typ)) errors.push(`${w}: unbekannter typ "${card.typ}"`);
      for (const key of ['thema', 'quelle', 'frage']) if (!card[key]) errors.push(`${w}: Feld "${key}" fehlt`);
      if (card.thema && !THEMA_BEKANNT.has(card.thema)) errors.push(`${w}: Thema "${card.thema}" fehlt in content/themen.js`);
      if (card.herkunft && !HERKUNFT.includes(card.herkunft)) errors.push(`${w}: unbekannte herkunft`);
      for (const [i, f] of (card.rueckmeldung || []).entries()) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(f.datum || '')) errors.push(`${w}: rueckmeldung[${i}].datum fehlt oder falsches Format`);
        if (!f.text) errors.push(`${w}: rueckmeldung[${i}].text fehlt`);
        checkMath(`${w}.rueckmeldung[${i}]`, f.text);
      }
      if (card.abgleich) {
        const a = card.abgleich;
        if (!['bestaetigt', 'abweichung', 'ergaenzt'].includes(a.status)) errors.push(`${w}: abgleich.status unbekannt`);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(a.datum || '')) errors.push(`${w}: abgleich.datum fehlt oder falsches Format`);
        if (!a.text) errors.push(`${w}: abgleich.text fehlt`);
        checkMath(`${w}.abgleich.text`, a.text);
      }
      if (card.teil) {
        if (!['besprechung', 'praesenz'].includes(card.teil)) errors.push(`${w}: unbekannter teil "${card.teil}"`);
        if (unit.art !== 'uebung') errors.push(`${w}: teil gibt es nur bei Übungen`);
        if (!card.nr) errors.push(`${w}: Aufgaben mit teil brauchen eine nr`);
        if (!['aufgabe', 'verstaendnis'].includes(card.typ)) errors.push(`${w}: teil nur für Aufgaben und Verständnisfragen`);
      }
      checkMath(`${w}.frage`, card.frage);
      checkMath(`${w}.merke`, card.merke);

      if (card.typ === 'verstaendnis') {
        if (!Array.isArray(card.optionen) || card.optionen.length < 2) errors.push(`${w}: optionen fehlen`);
        if (!Number.isInteger(card.richtig) || !card.optionen?.[card.richtig]) errors.push(`${w}: "richtig" zeigt auf keine Option`);
        if (!card.erklaerung) errors.push(`${w}: erklaerung fehlt`);
        (card.optionen || []).forEach((o, i) => checkMath(`${w}.optionen[${i}]`, o));
        checkMath(`${w}.erklaerung`, card.erklaerung);
      } else if (card.typ === 'aufgabe') {
        if (!card.tipps?.length) errors.push(`${w}: tipps fehlen`);
        if (!card.schritte?.length) errors.push(`${w}: schritte fehlen`);
        if (!card.ergebnis) errors.push(`${w}: ergebnis fehlt`);
        if (!card.herkunft) errors.push(`${w}: herkunft fehlt`);
        (card.tipps || []).forEach((t, i) => checkMath(`${w}.tipps[${i}]`, t));
        (card.schritte || []).forEach((s, i) => { checkMath(`${w}.schritte[${i}].t`, s.t); checkMath(`${w}.schritte[${i}].w`, s.w); checkMath(`${w}.schritte[${i}].q`, s.q); checkMath(`${w}.schritte[${i}].denk`, s.denk); });
        (card.fehler || []).forEach((f, i) => checkMath(`${w}.fehler[${i}]`, f));
        checkMath(`${w}.ergebnis`, card.ergebnis);
      } else {
        if (!card.antwort) errors.push(`${w}: antwort fehlt`);
        checkMath(`${w}.antwort`, card.antwort);
      }
      for (const key of ['plot', 'plotAntwort', 'plotLoesung']) {
        const p = card[key];
        if (!p) continue;
        if (!p.alt) errors.push(`${w}.${key}: alt-Text fehlt`);
        for (const fn of p.fns || []) if (!Number.isFinite(fn.f(0.123))) errors.push(`${w}.${key}: Funktion liefert keine Zahl`);
      }
    }
    for (const item of unit.formelblatt || []) {
      if (!item.id?.startsWith('fb-')) errors.push(`${unit.id}: Formelblatt-id "${item.id}" muss mit "fb-" beginnen`);
      if (sheetIds.has(item.id)) errors.push(`${item.id}: id doppelt vergeben`);
      sheetIds.add(item.id);
      checkMath(`${item.id}.titel`, item.titel);
      checkMath(`${item.id}.inhalt`, item.inhalt);
    }
  }
}

for (const card of allCards) {
  if (card.rezept && !ids.has(card.rezept)) errors.push(`${card.id}: rezept "${card.rezept}" gibt es nicht`);
}

// Schnelltraining „Methode erkennen“
const drillIds = new Set();
const gruppen = new Map(GRUPPEN.map((g) => [g.id, g]));
for (const [key, label] of Object.entries(METHODEN)) checkMath(`methode ${key}`, label);
for (const g of GRUPPEN) for (const m of g.methoden) if (!METHODEN[m]) errors.push(`Gruppe ${g.id}: Methode "${m}" unbekannt`);
for (const a of AUFGABEN) {
  const w = a.id || '(Methoden-Aufgabe ohne id)';
  if (drillIds.has(a.id)) errors.push(`${w}: id doppelt`);
  drillIds.add(a.id);
  if (!gruppen.has(a.g)) errors.push(`${w}: Gruppe "${a.g}" unbekannt`);
  if (!METHODEN[a.m]) errors.push(`${w}: Methode "${a.m}" unbekannt`);
  for (const m of a.auch || []) if (!METHODEN[m]) errors.push(`${w}: auch-Methode "${m}" unbekannt`);
  if (gruppen.has(a.g) && gruppen.get(a.g).methoden.filter((m) => m !== a.m && !(a.auch || []).includes(m)).length < 2) {
    errors.push(`${w}: zu wenige falsche Antwortmöglichkeiten`);
  }
  for (const key of ['a', 'w', 'q']) { if (!a[key]) errors.push(`${w}: Feld "${key}" fehlt`); checkMath(`${w}.${key}`, a[key]); }
}
console.log(`${AUFGABEN.length} Aufgaben im Schnelltraining`);

// Ansatz finden
const ansatzIds = new Set();
const themaIds = new Set(THEMEN.map((t) => t.id));
for (const a of ANSAETZE) {
  if (ansatzIds.has(a.id)) errors.push(`Ansatz ${a.id}: id doppelt`);
  ansatzIds.add(a.id);
  if (!themaIds.has(a.thema)) errors.push(`Ansatz ${a.id}: Klausurthema "${a.thema}" unbekannt`);
  checkMath(`Ansatz ${a.id}.name`, a.name);
  checkMath(`Ansatz ${a.id}.erkennen`, a.erkennen);
}
for (const a of ANSAETZE) for (const n of a.nah || []) if (!ansatzIds.has(n)) errors.push(`Ansatz ${a.id}: nah "${n}" unbekannt`);
for (const [k, v] of Object.entries(ANSATZ_REZEPT)) {
  if (!ids.has(k)) errors.push(`ANSATZ_REZEPT: Karte "${k}" gibt es nicht`);
  if (!ansatzIds.has(v)) errors.push(`ANSATZ_REZEPT ${k}: Ansatz "${v}" unbekannt`);
}
for (const [k, v] of Object.entries(ANSATZ_KARTE)) {
  if (!ids.has(k)) errors.push(`ANSATZ_KARTE: Karte "${k}" gibt es nicht`);
  if (v !== null && !ansatzIds.has(v)) errors.push(`ANSATZ_KARTE ${k}: Ansatz "${v}" unbekannt`);
}
const ansatzAufgaben = allCards.filter((c) => c.typ === 'aufgabe' && (Object.hasOwn(ANSATZ_KARTE, c.id) ? ANSATZ_KARTE[c.id] : ANSATZ_REZEPT[c.rezept]));
console.log(`${ansatzAufgaben.length} Aufgaben in „Ansatz finden“, ${ANSAETZE.length} Ansätze`);

const byType = {};
for (const c of allCards) byType[c.typ] = (byType[c.typ] || 0) + 1;
console.log(`${allCards.length} Karten, ${sheetIds.size} Formelblatt-Einträge, ${formulas} Formeln geprüft`);
console.log(Object.entries(byType).map(([t, n]) => `${t}: ${n}`).join(' · '));
// Vorlesung durchgehen
const walkIds = new Set();
for (const [unitId, d] of Object.entries(DURCHGAENGE)) {
  const unit = WOCHEN.flatMap((w) => w.einheiten).find((u) => u.id === unitId);
  if (!unit) errors.push(`durchgang/${unitId}: Einheit gibt es nicht`);
  if (!d.abschnitte?.length) errors.push(`durchgang/${unitId}: keine Abschnitte`);
  for (const a of d.abschnitte || []) {
    const w = `durchgang/${a.id}`;
    if (!a.id?.startsWith(`${unitId}-d`)) errors.push(`${w}: id muss mit "${unitId}-d" beginnen`);
    if (walkIds.has(a.id)) errors.push(`${w}: id doppelt`);
    walkIds.add(a.id);
    for (const key of ['folien', 'titel', 'kern']) if (!a[key]) errors.push(`${w}: Feld "${key}" fehlt`);
    const texts = [a.titel, a.folie, a.kern, ...(a.notizen || []).flatMap((n) => [n.t, n.w]), a.check?.frage, a.check?.antwort].filter(Boolean);
    if (texts.some((t) => /[\t\f\v\b\r]/.test(t))) errors.push(`${w}: Steuerzeichen im Text (String ohne r\`…\` mit Backslash?)`);
    checkMath(`${w}.titel`, a.titel);
    checkMath(`${w}.folie`, a.folie);
    checkMath(`${w}.kern`, a.kern);
    (a.notizen || []).forEach((n, i) => { checkMath(`${w}.notizen[${i}].t`, n.t); checkMath(`${w}.notizen[${i}].w`, n.w); });
    if (a.check) { checkMath(`${w}.check.frage`, a.check.frage); checkMath(`${w}.check.antwort`, a.check.antwort); }
    for (const id of a.karten || []) if (!ids.has(id)) errors.push(`${w}: Karte "${id}" gibt es nicht`);
  }
}
console.log(`Vorlesung durchgehen: ${Object.keys(DURCHGAENGE).length} Vorlesungen, ${walkIds.size} Abschnitte`);

if (errors.length) {
  console.error(`\n${errors.length} Fehler:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log('Alles in Ordnung.');
