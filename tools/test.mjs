// Tests für Wiederholungsplan und Abgleich:  node --test tools/test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';

const mem = new Map();
globalThis.localStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, String(v)),
  removeItem: (k) => mem.delete(k),
};

const srs = await import('../js/srs.js');
const store = await import('../js/store.js');
const { AGAIN, HARD, GOOD, EASY, schedule, addDays, daysBetween, stage, isDue, isNew } = srs;

test('Datumshilfen', () => {
  assert.equal(addDays('2026-12-30', 3), '2027-01-02');
  assert.equal(daysBetween('2026-11-11', '2027-02-15'), 96);
  assert.equal(daysBetween('2026-10-24', '2026-10-26'), 2); // über die Zeitumstellung
});

test('neue Karte: Abstände je Bewertung', () => {
  const t = '2026-11-11';
  assert.equal(schedule(undefined, AGAIN, t).due, t);
  assert.equal(schedule(undefined, HARD, t).due, '2026-11-12');
  assert.equal(schedule(undefined, GOOD, t).due, '2026-11-13');
  assert.equal(schedule(undefined, EASY, t).due, '2026-11-15');
  assert.equal(schedule(undefined, GOOD, t).first, t);
  assert.ok(isNew(undefined));
});

test('Abstände wachsen bei "Gut" und bleiben unter der Obergrenze', () => {
  let s;
  let day = '2026-11-11';
  const ivls = [];
  for (let i = 0; i < 8; i += 1) {
    s = schedule(s, GOOD, day);
    ivls.push(s.ivl);
    day = s.due;
  }
  assert.deepEqual(ivls.slice(0, 4), [2, 5, 13, 30]);
  assert.ok(ivls.every((v) => v <= 30));
  assert.equal(stage(s), 'sicher');
});

test('"Nochmal" setzt zurück und senkt den Faktor', () => {
  let s = schedule(undefined, GOOD, '2026-11-11');
  s = schedule(s, GOOD, s.due);
  const lapsed = schedule(s, AGAIN, s.due);
  assert.equal(lapsed.ivl, 0);
  assert.equal(lapsed.due, s.due);
  assert.equal(lapsed.lapses, 1);
  assert.ok(lapsed.ease < s.ease);
  assert.ok(isDue(lapsed, s.due));
  assert.equal(schedule(lapsed, GOOD, s.due).ivl, 1);
});

test('vorzeitiges Üben verschiebt den Plan nicht, außer bei "Nochmal"', () => {
  const s = schedule(schedule(undefined, GOOD, '2026-11-11'), GOOD, '2026-11-13'); // fällig 18.11.
  const early = schedule(s, EASY, '2026-11-14');
  assert.equal(early.due, s.due);
  assert.equal(early.ivl, s.ivl);
  assert.equal(schedule(s, AGAIN, '2026-11-14').due, '2026-11-14');
});

test('kurz vor der Klausur werden die Abstände kürzer', () => {
  store.resetAll();
  store.setSettings({ examDate: '2026-11-21' });
  assert.equal(store.maxInterval('2026-11-11'), 5);
  store.setSettings({ examDate: '' });
  assert.equal(store.maxInterval('2026-11-11'), 30);
});

test('Abgleich: neuerer Eintrag gewinnt, lokale Änderungen landen im Ausgang', () => {
  store.resetAll();
  store.rate('a', GOOD, 'heute', '2026-11-11');
  store.rate('b', GOOD, 'heute', '2026-11-11');
  const row = (card_id, updated_at, reps) => ({
    card_id, due: '2026-12-01', interval_days: 9, ease: 2.5, reps, lapses: 0,
    first_seen: '2026-11-01', last_review: '2026-11-10', updated_at,
  });
  store.applyRemote({
    cards: [
      row('a', new Date(Date.now() + 60000).toISOString(), 7),   // Datenbank neuer
      row('b', new Date(Date.now() - 60000).toISOString(), 7),   // lokal neuer
      row('c', new Date().toISOString(), 3),                      // nur in der Datenbank
    ],
  });
  assert.equal(store.cardState('a').reps, 7);
  assert.equal(store.cardState('b').reps, 1);
  assert.equal(store.cardState('c').ivl, 9);

  const box = store.outbox();
  assert.deepEqual(box.cards.map((r) => r.card_id), ['b']);
  assert.equal(box.reviews.length, 2);
  store.markPushed(box);
  assert.equal(store.hasUnsynced(), false);
});

test('Abgleich: Bewertung während des Hochladens bleibt vorgemerkt', () => {
  store.resetAll();
  store.rate('a', GOOD, 'heute', '2026-11-11');
  const box = store.outbox();
  const later = Date.now() + 5;
  while (Date.now() < later) { /* kurz warten, damit sich der Zeitstempel ändert */ }
  store.rate('a', AGAIN, 'heute', '2026-11-11');
  store.markPushed(box);
  assert.equal(store.hasUnsynced(), true);
  assert.equal(store.outbox().cards.length, 1);
  assert.equal(store.outbox().reviews.length, 1);
});

test('Einstellungen und Formelblatt werden abgeglichen', () => {
  store.resetAll();
  store.applyRemote({ userData: [
    { key: 'settings', value: { examDate: '2027-02-10', newPerDay: 20 }, updated_at: new Date().toISOString() },
    { key: 'sheet', value: { sel: { 'fb-x': false } }, updated_at: new Date().toISOString() },
  ] });
  assert.equal(store.settings().examDate, '2027-02-10');
  assert.equal(store.sheetSelected({ id: 'fb-x' }), false);
  assert.equal(store.sheetSelected({ id: 'fb-y' }), true);
  assert.equal(store.sheetSelected({ id: 'fb-z', standard: false }), false);
  assert.equal(store.hasUnsynced(), false);
});

test('nächste Übung: heute zählt mit, danach das letzte Blatt', async () => {
  const { nextUebung, uebungen } = await import('../js/content.js');
  assert.ok(uebungen.length >= 1);
  assert.equal(nextUebung('2026-11-17').id, 'ue05');
  assert.equal(nextUebung('2026-11-23').id, 'ue06');
  assert.equal(nextUebung('2026-11-04').id, 'ue03');
  assert.equal(nextUebung('2026-10-01').id, 'ue01');
  assert.equal(nextUebung('2027-03-01').id, uebungen[uebungen.length - 1].id);
});

test('Schnelltraining: Statistik wird gespeichert und abgeglichen', () => {
  store.resetAll();
  store.recordDrill('m-p01', true, '2026-11-17');
  store.recordDrill('m-p01', false, '2026-11-17');
  assert.deepEqual(store.drillStats()['m-p01'], [1, 1, '2026-11-17']);
  const box = store.outbox();
  assert.equal(box.userData.find((r) => r.key === 'drill').value.stats['m-p01'][0], 1);
  store.markPushed(box);
  assert.equal(store.hasUnsynced(), false);
  store.applyRemote({ userData: [{ key: 'drill', value: { stats: { 'm-e01': [3, 0, '2026-11-18'] } }, updated_at: new Date(Date.now() + 60000).toISOString() }] });
  assert.deepEqual(store.drillStats(), { 'm-e01': [3, 0, '2026-11-18'] });
});

test('Lernserie: Zählung, laufende Serie, Rekord', async () => {
  const { computeStreak, lastDays } = await import('../js/streak.js');
  // 20.11. (Fr) verpasst: der Joker der Woche 16.–22.11. überbrückt ihn
  const days = { '2026-11-18': 12, '2026-11-19': 10, '2026-11-20': 3, '2026-11-21': 15, '2026-11-22': 11 };
  let st = computeStreak(days, '2026-11-23', 10);
  assert.equal(st.current, 4);          // 18., 19., (Joker), 21., 22.; heute noch offen
  assert.equal(st.todayDone, false);
  assert.equal(st.best, 4);
  assert.ok(st.bridged.has('2026-11-20'));
  assert.equal(st.jokerFree, true);     // neue Woche ab Mo 23.11.
  st = computeStreak({ ...days, '2026-11-23': 10 }, '2026-11-23', 10);
  assert.equal(st.current, 5);
  assert.equal(st.todayDone, true);
  st = computeStreak(days, '2026-11-24', 10); // gestern (23.) nichts: Joker der neuen Woche greift
  assert.equal(st.current, 4);
  assert.equal(st.jokerYesterday, true);
  assert.equal(st.jokerFree, false);
  st = computeStreak(days, '2026-11-25', 10); // zwei Tage verpasst: Serie gerissen, Joker zurück
  assert.equal(st.current, 0);
  assert.equal(st.jokerFree, true);
  assert.equal(computeStreak(days, '2026-11-23', 3).best, 5);
  // Tagesmission zählt auch ohne Tagesziel
  st = computeStreak({ '2026-11-23': 4 }, '2026-11-23', 10, { '2026-11-23': true });
  assert.equal(st.todayDone, true);
  assert.equal(st.current, 1);
  assert.equal(st.weekDone, 1);
  const ld = lastDays(days, '2026-11-23', 3, 10);
  assert.deepEqual(ld.map((x) => x.done), [true, true, false]);
});

test('Lernserie: Zählen, Abgleich und Übernahme aus dem Verlauf', () => {
  store.resetAll();
  store.rate('a', GOOD, 'heute', '2026-11-23');
  store.recordDrill('m-p01', true, '2026-11-23');
  assert.equal(store.activityDays()['2026-11-23'], 2);
  store.applyRemote({ userData: [{ key: 'activity', value: { days: { '2026-11-22': 12, '2026-11-23': 1 }, backfilled: true }, updated_at: new Date().toISOString() }] });
  assert.equal(store.activityDays()['2026-11-22'], 12);
  assert.equal(store.activityDays()['2026-11-23'], 2);
  assert.equal(store.activityBackfilled(), true);
  const box = store.outbox();
  assert.equal(box.userData.find((r) => r.key === 'activity').value.days['2026-11-23'], 2);
  store.markPushed(box);
  assert.equal(store.hasUnsynced(), false);
  store.resetAll();
  store.backfillActivity(['2026-11-20T10:00:00Z', '2026-11-20T11:00:00Z', '2026-11-21T09:00:00Z']);
  assert.equal(store.activityDays()['2026-11-20'], 2);
  assert.equal(store.activityBackfilled(), true);
});

test('Übungsvorbereitung: Status und Fragen werden gespeichert und abgeglichen', () => {
  store.resetAll();
  store.setPrepStatus('ue06-a6a', 'hilfe');
  store.setPrepNote('ue06-a6a', 'Warum durch 4?');
  assert.equal(store.prepStatus('ue06-a6a'), 'hilfe');
  assert.equal(store.prepNote('ue06-a6a'), 'Warum durch 4?');
  const box = store.outbox();
  const row = box.userData.find((r) => r.key === 'prep');
  assert.equal(row.value.status['ue06-a6a'], 'hilfe');
  store.markPushed(box);
  assert.equal(store.hasUnsynced(), false);
  store.setPrepStatus('ue06-a6a', '');
  store.setPrepNote('ue06-a6a', '   ');
  assert.equal(store.prepStatus('ue06-a6a'), '');
  assert.equal(store.prepNote('ue06-a6a'), '');
  store.applyRemote({ userData: [{ key: 'prep', value: { status: { x: 'selbst' }, notes: {} }, updated_at: new Date(Date.now() + 60000).toISOString() }] });
  assert.equal(store.prepStatus('x'), 'selbst');
});

test('Eigene Lösung prüfen: Kontrollen werden gespeichert und abgeglichen', () => {
  store.resetAll();
  for (let i = 0; i < 12; i += 1) store.addCheck('ue06-a6a', { d: '2026-11-23', gleich: i, anders: 0, fehlt: 1, of: 5, result: 'falsch' });
  assert.equal(store.checksFor('ue06-a6a').length, 10, 'nur die letzten 10 bleiben');
  assert.equal(store.checksFor('ue06-a6a').at(-1).gleich, 11);
  const box = store.outbox();
  assert.equal(box.userData.find((r) => r.key === 'checks').value.list['ue06-a6a'].length, 10);
  store.markPushed(box);
  assert.equal(store.hasUnsynced(), false);
  store.applyRemote({ userData: [{ key: 'checks', value: { list: { x: [{ d: '2026-11-22', result: 'richtig' }] } }, updated_at: new Date(Date.now() + 60000).toISOString() }] });
  assert.equal(store.checksFor('x')[0].result, 'richtig');
  assert.deepEqual(store.checksFor('nichts'), []);
});

test('Lernserie: höchstens ein Joker pro Woche, Wochenziel', async () => {
  const { computeStreak, weeksReached, weekStart } = await import('../js/streak.js');
  assert.equal(weekStart('2026-11-29'), '2026-11-23'); // Sonntag gehört zur Woche ab Montag
  assert.equal(weekStart('2026-11-23'), '2026-11-23');
  // Mo, (Di verpasst), Mi, (Do verpasst), Fr: zweiter verpasster Tag in derselben Woche beendet die Serie
  const days = { '2026-11-23': 10, '2026-11-25': 10, '2026-11-27': 10 };
  const st = computeStreak(days, '2026-11-27', 10);
  assert.equal(st.current, 1);
  assert.equal(st.best, 2);
  assert.equal(st.weekDone, 3);
  const full = { '2026-11-16': 10, '2026-11-17': 10, '2026-11-18': 10, '2026-11-19': 10, '2026-11-20': 10, ...days };
  assert.equal(weeksReached(full, '2026-11-29', 10, {}, 5), 1);
  assert.equal(weeksReached(full, '2026-11-29', 10, {}, 3), 2);
});

test('Tagesmission und Meilensteine: Zählen und Abgleich', () => {
  store.resetAll();
  store.countPart('k', '2026-11-23');
  store.countPart('k', '2026-11-23');
  store.countPart('m', '2026-11-23');
  assert.deepEqual(store.partsToday('2026-11-23'), { k: 2, a: 0, m: 1, f: 0 });
  store.markMission('2026-11-23');
  store.bump('ohneTipp');
  assert.deepEqual(store.award(['serie-3', 'mission-1'], '2026-11-23'), ['serie-3', 'mission-1']);
  assert.deepEqual(store.award(['serie-3'], '2026-11-24'), []);
  const box = store.outbox();
  const act = box.userData.find((r) => r.key === 'activity').value;
  assert.equal(act.parts['2026-11-23'].k, 2);
  assert.equal(act.mission['2026-11-23'], true);
  assert.equal(box.userData.find((r) => r.key === 'badges').value.cnt.ohneTipp, 1);
  store.markPushed(box);
  assert.equal(store.hasUnsynced(), false);
  // Anderes Gerät: mehr Karten, ein anderer Meilenstein, früheres Datum
  store.applyRemote({ userData: [
    { key: 'activity', value: { days: {}, parts: { '2026-11-23': { k: 5, a: 1, m: 0 } }, mission: { '2026-11-22': true } }, updated_at: new Date().toISOString() },
    { key: 'badges', value: { got: { 'karten-25': '2026-11-20', 'serie-3': '2026-11-21' }, cnt: { ohneTipp: 3 } }, updated_at: new Date().toISOString() },
  ] });
  assert.deepEqual(store.partsToday('2026-11-23'), { k: 5, a: 1, m: 1, f: 0 });
  assert.equal(store.missionDays()['2026-11-22'], true);
  assert.equal(store.badgesGot()['serie-3'], '2026-11-21');
  assert.equal(store.badgesGot()['mission-1'], '2026-11-23');
  assert.equal(store.counter('ohneTipp'), 3);
  assert.equal(store.hasUnsynced(), true); // lokal gibt es mehr (m, mission-1, Mission 23.)
});

test('Klausurreife: neu 0, sicher 1, Aufgaben zählen doppelt', async () => {
  const { cardReadiness, readiness, milestones } = await import('../js/progress.js');
  const today = '2026-11-23';
  assert.equal(cardReadiness(undefined, today), 0);
  assert.equal(cardReadiness({ first: '2026-11-01', ivl: 10, due: '2026-11-30' }, today), 1);
  assert.equal(cardReadiness({ first: '2026-11-01', ivl: 10, due: '2026-11-20' }, today), 0.85);
  const mid = cardReadiness({ first: '2026-11-20', ivl: 3, due: '2026-11-24' }, today);
  assert.ok(mid > 0.25 && mid < 0.75);
  const list = [{ id: 'a', typ: 'aufgabe' }, { id: 'b', typ: 'definition' }];
  const states = { a: { first: '2026-11-01', ivl: 10, due: '2026-12-01' } };
  assert.equal(readiness(list, (id) => states[id], today), 2 / 3);
  const ctx = {
    bestStreak: 3, missions: 0, weeks: 0, sicher: 0, begonnen: 0, total: 10, ohneTipp: 0, aufgabenSicher: 0,
    checks: 0, checksPerfect: 0, drillRight: 0, drillCovered: 0, drillTotal: 5, prepFull: 0, overall: 0,
    blaetter: [{ id: 'ue01', kurz: 'Blatt 1', total: 2, sicher: 2 }], themen: [{ id: 'x', titel: 'X', r: 0.5 }],
  };
  const ms = milestones(ctx);
  const done = new Set(ms.filter((m) => m.done).map((m) => m.id));
  assert.ok(done.has('serie-3') && done.has('blatt-ue01'));
  assert.ok(!done.has('serie-7') && !done.has('thema-x') && !done.has('karten-alle'));
  assert.equal(new Set(ms.map((m) => m.id)).size, ms.length, 'IDs eindeutig');
});

test('Konto wechseln: fremder Lernstand wird verworfen, Lernen ohne Login übernommen', () => {
  store.resetAll();
  store.rate('a', GOOD, 'heute', '2026-11-23');   // ohne Login gelernt
  assert.equal(store.adoptOwner('nutzer-1'), false);
  assert.ok(store.cardState('a'), 'Stand ohne Login wird ins Konto übernommen');
  assert.equal(store.adoptOwner('nutzer-1'), false); // gleiches Konto: nichts passiert
  store.resetAll();
  assert.equal(store.owner(), 'nutzer-1', 'Zurücksetzen behält das Konto');
  store.rate('b', GOOD, 'heute', '2026-11-23');
  assert.equal(store.adoptOwner('nutzer-2'), true);
  assert.equal(store.cardState('b'), undefined, 'Stand von Konto 1 ist weg');
  assert.equal(store.owner(), 'nutzer-2');
  assert.equal(store.hasUnsynced(), false);
});

test('Skyline: Punkte sammeln, Startkapital, Extras und Abgleich', async () => {
  store.resetAll();
  store.pointsInit({ polynome: 12, _: 3 });
  store.pointsInit({ polynome: 99 }); // nur einmal
  store.earn('polynome', 3, '2026-11-23');
  store.earn(null, 1, '2026-11-23');
  store.earn('ableitungen', 5, '2026-11-23');
  assert.deepEqual(store.pointsByKey(), { polynome: 15, _: 4, ableitungen: 5 });
  store.buy('mond', '2026-11-23');
  store.buy('mond', '2026-11-24');
  assert.equal(store.shop().mond, '2026-11-23');
  const box = store.outbox();
  assert.equal(box.userData.find((r) => r.key === 'points').value.log['2026-11-23'].polynome, 3);
  store.markPushed(box);
  assert.equal(store.hasUnsynced(), false);
  // Anderes Gerät hat am selben Tag mehr Polynom-Punkte und ein anderes Extra
  store.applyRemote({ userData: [{ key: 'points', value: { log: { '2026-11-23': { polynome: 7 }, '2026-11-22': { explog: 4 } }, shop: { kran: '2026-11-22' }, init: true }, updated_at: new Date().toISOString() }] });
  assert.deepEqual(store.pointsByKey(), { polynome: 19, _: 4, ableitungen: 5, explog: 4 });
  assert.ok(store.shop().kran && store.shop().mond);
  assert.equal(store.hasUnsynced(), true);

  const { skylineSVG, floorsFor, SHOP } = await import('../js/skyline.js');
  assert.equal(floorsFor(14), 2);
  assert.equal(floorsFor(-3), 0);
  const towers = Array.from({ length: 8 }, (_, i) => ({ id: `t${i}`, kurz: `T${i}`, floors: i * 7, ready: i / 8, reif: i === 7 }));
  for (const opts of [{ night: true }, { night: false, mini: true }]) {
    const svg = skylineSVG(towers, new Set(SHOP.map((x) => x.id)), opts);
    assert.ok(svg.startsWith('<svg') && !/NaN|undefined/.test(svg), 'SVG ohne NaN');
  }
  assert.equal(new Set(SHOP.map((x) => x.id)).size, SHOP.length);
});

test('Vorlesung durchgehen: Stand speichern, Punkte nur beim ersten Mal, Abgleich', () => {
  store.resetAll();
  assert.equal(store.setWalkStatus('vl12-d01', 'ok'), true);
  assert.equal(store.setWalkStatus('vl12-d01', ''), false);
  assert.equal(store.setWalkStatus('vl12-d01', 'ok'), false, 'kein zweites Mal Punkte');
  store.setWalkStatus('vl12-d02', 'unklar');
  store.setWalkNote('vl12-d02', 'Warum minus?');
  assert.equal(store.walkStatus('vl12-d02'), 'unklar');
  assert.equal(store.walkNote('vl12-d02'), 'Warum minus?');
  const box = store.outbox();
  assert.equal(box.userData.find((r) => r.key === 'walk').value.status['vl12-d01'], 'ok');
  store.markPushed(box);
  assert.equal(store.hasUnsynced(), false);
  store.applyRemote({ userData: [{ key: 'walk', value: { status: { 'vl11-d01': 'ok' }, notes: {} }, updated_at: new Date(Date.now() + 60000).toISOString() }] });
  assert.equal(store.walkStatus('vl11-d01'), 'ok');
});

test('Lernmodus: Fokus, Pause, Weiterzählen über gesperrte Zeit', async () => {
  const fokus = await import('../js/fokus.js');
  const { breathAt, cycleSeconds } = await import('../js/atmen.js');
  fokus._reset();
  const c = { work: 20, brk: 5, long: 15, every: 2 };
  const t0 = Date.UTC(2026, 10, 24, 9, 0);
  fokus.startFocus(c, '2026-11-24', t0);
  assert.equal(fokus.status(c, t0 + 60000).remaining, 19 * 60000);
  // Handy 30 Minuten gesperrt: Fokus (20) und Pause (5) sind vorbei
  const ev = fokus.advance(c, t0 + 30 * 60000);
  assert.deepEqual(ev.map((e) => e.type), ['fokus-ende', 'pause-ende']);
  assert.equal(fokus.status(c, t0 + 30 * 60000).phase, 'bereit');
  // Zweiter Block: danach lange Pause (every = 2)
  const t1 = t0 + 31 * 60000;
  fokus.startFocus(c, '2026-11-24', t1);
  fokus.advance(c, t1 + 20 * 60000);
  const st = fokus.status(c, t1 + 20 * 60000);
  assert.equal(st.phase, 'pause');
  assert.equal(st.long, true);
  assert.equal(st.remaining, 15 * 60000);
  // Anhalten friert die Zeit ein
  fokus.pause(t1 + 21 * 60000);
  assert.deepEqual(fokus.advance(c, t1 + 90 * 60000), []);
  fokus.resume(t1 + 90 * 60000);
  assert.equal(fokus.status(c, t1 + 90 * 60000).remaining, 14 * 60000);
  fokus.stop();
  assert.equal(fokus.status(c).phase, 'aus');
  // Atemmuster 4 ein, 6 aus
  assert.equal(cycleSeconds('ruhig'), 10);
  assert.equal(breathAt('ruhig', 1000).art, 'ein');
  assert.equal(breathAt('ruhig', 5000).art, 'aus');
  assert.equal(breathAt('ruhig', 12000).cycle, 1);
  assert.equal(breathAt('box', 13000).art, 'leer');
});

test('Lernplan: Empfehlung, kommende Karten, Puffer und zu späte Karten', async () => {
  const P = await import('../js/plan.js');
  const today = '2026-12-02';
  // kommende Karten: Rest der laufenden Woche, dann montags, nicht in der Weihnachtspause
  const up = P.upcomingCards({ today, phases: [['2026-10-05', '2026-12-18'], ['2027-01-04', '2027-01-29']], perWeek: 40, thisWeek: 16 });
  assert.deepEqual(up.slice(0, 3), [{ date: '2026-12-04', n: 24 }, { date: '2026-12-07', n: 40 }, { date: '2026-12-14', n: 40 }]);
  assert.ok(!up.some((u) => u.date > '2026-12-18' && u.date < '2027-01-04'));

  // 100 neue Karten, Ziel in 30 Tagen: Empfehlung reicht genau, eins weniger nicht
  const states = Array(100).fill(null);
  const rec = P.recommend({ states, today, target: '2027-01-01', currentPerDay: 2 });
  assert.ok(rec.reachable);
  assert.equal(rec.sim.safe, 100);
  const less = P.simulate({ states, today, until: addDays('2027-01-01', -P.PUFFER), perDay: rec.perDay - 1 });
  assert.ok(less.safe < 100);
  assert.ok(rec.current.safe < 100);

  // sichere Karten brauchen nichts Neues
  const safe = { due: '2026-12-20', ivl: 14, ease: 2.5, reps: 4, lapses: 0, first: '2026-11-01', last: '2026-12-01' };
  assert.equal(P.recommend({ states: [safe, safe], today, target: '2027-01-01' }).sim.safe, 2);

  // Karten, die zu spät kommen, zählen nicht gegen das Ziel
  const late = P.simulate({ states: [], today, until: '2026-12-28', perDay: 10, upcoming: [{ date: '2026-12-27', n: 5 }], target: '2026-12-31' });
  assert.equal(late.late, 5);
  assert.equal(late.counted, 0);

  // Ziel zu nah: nicht erreichbar
  const tight = P.recommend({ states: Array(50).fill(null), today, target: '2026-12-08' });
  assert.equal(tight.reachable, false);

  // Tageslimit berücksichtigt heute schon gelernte Karten
  const sim = P.simulate({ states: Array(10).fill(null), today, until: today, perDay: 5, newToday: 3 });
  assert.equal(sim.loads[0].fresh, 2);

  // Wann ist alles sicher?
  const d = P.allSafeDate({ states: Array(20).fill(null), today, perDay: 10, limit: '2027-02-01' });
  assert.ok(d && d > today && d < '2026-12-20');
});

test('Lernplan: weniger Lerntage pro Woche brauchen mehr neue Karten pro Lerntag', async () => {
  const P = await import('../js/plan.js');
  const today = '2026-12-02'; // Mittwoch, laut Muster bei 5 Tagen frei, zählt aber als Lerntag
  assert.equal(P.isLearnDay(today, 5, today), true);
  assert.equal(P.isLearnDay('2026-12-09', 5, today), false); // Mittwoch eine Woche später
  assert.equal(P.isLearnDay('2026-12-06', 5, today), false); // Sonntag
  assert.equal(P.isLearnDay('2026-12-07', 5, today), true); // Montag
  // genau 5 Lerntage in jeder vollen Woche
  let n = 0;
  for (let d = '2026-12-07'; d <= '2026-12-13'; d = addDays(d, 1)) if (P.isLearnDay(d, 5, today)) n += 1;
  assert.equal(n, 5);

  const states = Array(150).fill(null);
  const r7 = P.recommend({ states, today, target: '2027-01-06', daysPerWeek: 7 });
  const r5 = P.recommend({ states, today, target: '2027-01-06', daysPerWeek: 5 });
  assert.ok(r5.perDay > r7.perDay);
  // an freien Tagen wird nichts gelernt
  assert.ok(r5.sim.loads.filter((l) => l.frei).every((l) => l.reviews === 0 && l.fresh === 0));
  // mit 5-Tage-Empfehlung an 7 Tagen lernen: Ziel wird früher erreicht
  const d5 = P.allSafeDate({ states, today, perDay: r5.perDay, daysPerWeek: 5, limit: '2027-03-01' });
  const d7 = P.allSafeDate({ states, today, perDay: r5.perDay, daysPerWeek: 7, limit: '2027-03-01' });
  assert.ok(d7 < d5);
});

test('Endspurt: Tagesstufen und Adventskalender mit Nachholen', async () => {
  const E = await import('../js/endspurt.js');
  assert.equal(E.stufeFor(49), null);
  assert.equal(E.stufeFor(50).id, 'bronze');
  assert.equal(E.stufeFor(199).id, 'gold');
  assert.equal(E.stufeFor(250).id, 'diamant');
  assert.equal(E.nextStufe(120).id, 'gold');
  assert.equal(E.nextStufe(200), null);
  assert.equal(E.faktorFor(10), 1);
  assert.equal(E.faktorFor(100), 1.5);
  assert.equal(E.stufenTage({ a: 160, b: 90, c: 220 }, 'gold'), 2);

  // 17 Türchen vom 15. bis 31.12., jeden Tag eins
  assert.equal(E.TUERCHEN.length, 17);
  assert.equal(new Set(E.TUERCHEN.map((t) => t.d)).size, 17);
  assert.equal(E.TUERCHEN[0].d, E.ADVENT.start);
  assert.equal(E.TUERCHEN.at(-1).d, E.ADVENT.ende);

  // 15.: geschafft, 16.: verpasst, 17.: verpasst, 18.: Diamant -> eigenes + 16. nachgeholt
  const days = { '2026-12-15': 120, '2026-12-16': 30, '2026-12-17': 0, '2026-12-18': 210 };
  const offen = E.offeneTuerchen(days, '2026-12-19');
  assert.equal(offen.get('2026-12-15'), 'tag');
  assert.equal(offen.get('2026-12-16'), 'nachgeholt');
  assert.equal(offen.has('2026-12-17'), false);
  assert.equal(offen.get('2026-12-18'), 'tag');
  // heute noch offen, nicht als verpasst gezählt; Zukunft zählt nicht
  assert.equal(E.offeneTuerchen({ '2026-12-20': 50 }, '2026-12-20').size, 0);
  assert.equal(E.offeneTuerchen({ '2026-12-25': 300 }, '2026-12-20').size, 0);
  assert.deepEqual(E.adventExtras(days, '2026-12-19'), ['adv-schneemann', 'adv-tanne', 'adv-stand2']);
  assert.equal(E.adventLaeuft('2026-12-14'), false);
  assert.equal(E.adventLaeuft('2026-12-31'), true);

  // Skyline zeichnet alle Türchen-Extras ohne Fehler
  const { skylineSVG } = await import('../js/skyline.js');
  const towers = [{ id: 'a', kurz: 'A', floors: 8, ready: 0.9, reif: true }, { id: 'b', kurz: 'B', floors: 0, ready: 0, reif: false }];
  for (const night of [true, false]) {
    const svg = skylineSVG(towers, new Set(E.TUERCHEN.map((t) => t.id)), { night });
    assert.ok(svg.includes('sk-snowman') && svg.includes('sk-xtree') && svg.includes('sk-clock'));
    assert.ok(!/NaN|undefined/.test(svg));
  }
});

test('Übungs-Belohnungen: nur einmal, beim Abgleich zusammengeführt', () => {
  assert.equal(store.setPrepLohn('vor:x1', '2026-12-15'), true);
  assert.equal(store.setPrepLohn('vor:x1', '2026-12-15'), false);
  assert.equal(store.prepLohn('vor:x1'), true);
  store.setPrepLohn('live:ue99', '2026-12-15');
  assert.equal(store.prepLohnCount('live:'), 1);
  // Server hat eine andere Belohnung und ist neuer: beide bleiben erhalten, die lokale wird hochgeladen
  store.applyRemote({ userData: [{ key: 'prep', value: { status: {}, notes: {}, lohn: { 'vor:x2': '2026-12-14' } }, updated_at: new Date(Date.now() + 60000).toISOString() }] });
  assert.equal(store.prepLohn('vor:x1'), true);
  assert.equal(store.prepLohn('vor:x2'), true);
  const before = store.activityDays()['2026-12-15'] || 0;
  store.countAnswer('2026-12-15');
  assert.equal(store.activityDays()['2026-12-15'], before + 1);
});

test('Skyline: Wahrzeichen und Turm-Ausbau', async () => {
  const S = await import('../js/skyline.js');
  assert.equal(S.preisVon('fernsehturm'), 800);
  assert.equal(S.preisVon(S.ausbauId('dgl', 5)), 1280);
  assert.equal(S.preisVon('gibt-es-nicht'), 0);
  const items = new Set([S.ausbauId('dgl', 1), S.ausbauId('dgl', 2), S.ausbauId('komplex', 1)]);
  assert.equal(S.ausbauStufe(items, 'dgl'), 2);
  assert.equal(S.ausbauStufe(items, 'integrale'), 0);
  const towers = [0, 3, 12, 20, 7].map((floors, i) => ({ id: `t${i}`, kurz: `T${i}`, floors, ready: 0.9, reif: true }));
  const all = new Set([...S.SHOP.map((x) => x.id), ...towers.flatMap((t) => S.AUSBAU.map((a) => S.ausbauId(t.id, a.n)))]);
  for (const night of [false, true]) {
    const svg = S.skylineSVG(towers, all, { night });
    for (const cls of ['sk-rainbow', 'sk-tvtower', 'sk-ropeway', 'sk-elevated', 'sk-stadium', 'sk-harbour', 'tw-crown', 'tw-sign', 'tw-glass']) assert.ok(svg.includes(cls), cls);
    assert.ok(!/NaN|undefined/.test(svg));
  }
  // Baustelle (0 Stockwerke) bekommt keinen Ausbau gezeichnet
  const mini = S.skylineSVG([{ id: 'x', kurz: 'X', floors: 0, ready: 0, reif: false }], new Set([S.ausbauId('x', 5)]), {});
  assert.ok(!mini.includes('tw-crown'));
});

test('Baustelle des Tages und Richtfest', async () => {
  const B = await import('../js/baustelle.js');
  assert.equal(B.zielFor(0.39), null);
  assert.equal(B.zielFor(0.4).id, 'rohbau');
  assert.equal(B.zielFor(0.75).id, 'richtfest');
  assert.equal(B.nextZiel(0.75).id, 'reif');
  assert.equal(B.nextZiel(0.9), null);
  const towers = [
    { id: 'a', ready: 0.65, offen: 4 },
    { id: 'b', ready: 0.68, offen: 0 }, // nichts offen: keine Baustelle
    { id: 'c', ready: 0.2, offen: 30 },
    { id: 'd', ready: 0.75, offen: 3 },
  ];
  assert.equal(B.baustelle(towers), 'a'); // am nächsten am Richtfest, mit offenen Karten
  assert.equal(B.baustelle(towers, 'c'), 'c'); // eigene Wahl
  assert.equal(B.baustelle(towers, 'b'), 'a'); // eigene Wahl ohne offene Karten gilt nicht
  assert.equal(B.baustelle([{ id: 'd', ready: 0.75, offen: 3 }]), 'd');
  assert.equal(B.baustelle([{ id: 'x', ready: 0.1, offen: 0 }]), null);
  const got = { 'bau-rohbau-a': '2026-12-28' };
  const neu = B.neueZiele([{ id: 'a', ready: 0.72 }, { id: 'c', ready: 0.1 }], got);
  assert.deepEqual(neu.map((f) => `${f.ziel.id}-${f.thema}`), ['richtfest-a']);
  assert.equal(B.zielCount({ 'bau-richtfest-a': 'x', 'bau-richtfest-b': 'y', 'bau-rohbau-c': 'z' }, 'richtfest'), 2);
});

test('Skyline: sehr hohe Türme passen ins Bild', async () => {
  const S = await import('../js/skyline.js');
  const towers = [0, 40, 900, 2500, 120].map((floors, i) => ({ id: `t${i}`, kurz: `T${i}`, floors, ready: 0.75, reif: false, richtfest: true, baustelle: i === 2 }));
  const svg = S.skylineSVG(towers, new Set(), {});
  const ys = [...svg.matchAll(/class="tw-body" x="[^"]+" y="([-\d.]+)"/g)].map((m) => Number(m[1]));
  assert.ok(ys.length === 4 && Math.min(...ys) >= 50, `Turmspitzen zu hoch: ${ys}`);
  assert.ok(svg.includes('tw-wreath') && svg.includes('tw-bau'));
  assert.ok(svg.includes('T3: 2500 Stockwerke')); // Beschriftung mit echten Zahlen
  assert.ok(!/NaN|undefined/.test(svg));
});

test('Ansatz finden: Zuordnung, Antworten, Auswahl', async () => {
  const { cards } = await import('../js/content.js');
  const A = await import('../js/ansatz.js');
  const items = A.ansatzItems(cards);
  assert.ok(items.length >= 200);
  let seed = 1;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const item of items) {
    const opts = A.ansatzOptions(item, rand);
    assert.equal(opts.length, 4, item.card.id);
    assert.equal(new Set(opts).size, 4, item.card.id);
    assert.ok(opts.includes(item.a));
  }
  // Ableitungsaufgaben: falsche Antworten kommen aus den Ableitungsregeln
  const kette = items.find((x) => x.card.id === 'ue07-a1abc');
  assert.equal(kette.a, 'kettenregel');
  const opts = A.ansatzOptions(kette, rand);
  assert.ok(opts.every((id) => A.ansatzById.get(id).thema === 'ableitungen'));
  // Auswahl: oft falsche Aufgaben kommen bevorzugt
  const stats = { [A.statKey('ue07-a1abc')]: [0, 9, '2026-12-29'] };
  const counts = { hit: 0 };
  for (let k = 0; k < 50; k += 1) if (A.pickAnsatz(items, stats, 10, rand).some((x) => x.card.id === 'ue07-a1abc')) counts.hit += 1;
  assert.ok(counts.hit > 10, `nur ${counts.hit}`); // ohne Gewichtung wären es etwa 2
  const stand = A.ansatzStand(items, { [A.verlaufKey('kettenregel')]: [0, 0, 'x', '111'] });
  assert.ok(A.sicher(stand.get('kettenregel')));
  assert.ok(!A.sicher(stand.get('produktregel')));
});

test('Ansatz-Sicherheit: eigener Balken, nur die letzten Antworten zählen', async () => {
  const { cards, themen } = await import('../js/content.js');
  const A = await import('../js/ansatz.js');
  const items = A.ansatzItems(cards);
  const key = A.verlaufKey('kettenregel');
  const reif = JSON.stringify(store.drillStats()['m-p01'] || null);
  for (const ok of [false, false, false, false, false]) store.recordAnsatz(key, ok, A.VERLAUF, '2026-12-30');
  assert.equal(A.ansatzWert(A.ansatzStand(items, store.drillStats()).values()), 0);
  for (const ok of [true, true, true, true]) store.recordAnsatz(key, ok, A.VERLAUF, '2026-12-30');
  assert.equal(store.drillStats()[key][3], '01111'); // alte Fehler fallen heraus
  const s = A.ansatzStand(items, store.drillStats());
  assert.ok(A.sicher(s.get('kettenregel')));
  assert.ok(Math.abs(A.ansatzWert(s.values()) - 1 / s.size) < 1e-9);
  assert.equal(JSON.stringify(store.drillStats()['m-p01'] || null), reif);
  // Alles sicher = 100 %, zwei von zwei richtig noch nicht
  const alle = Object.fromEntries([...s.keys()].map((a) => [A.verlaufKey(a), [0, 0, 'x', '111']]));
  assert.equal(A.ansatzWert(A.ansatzStand(items, alle).values()), 1);
  assert.ok(A.ansatzWert([{ total: 2, right: 2, rate: 1 }]) < 1);
  // Jeder Ansatz lässt sich beim Üben seines eigenen Themas erreichen
  for (const t of themen) {
    const pool = new Set(A.imThema(items, t.id).map((x) => x.a));
    for (const a of s.keys()) if (A.ansatzById.get(a).thema === t.id) assert.ok(pool.has(a), `${a} fehlt in ${t.id}`);
  }
});
