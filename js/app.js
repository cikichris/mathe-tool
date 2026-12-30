// =====================================================================
//  Mathe-Tool: Oberfläche
//
//  Ansichten (über den Teil hinter # in der Adresse):
//    #/                 Heute (Abfrage starten, Fortschritt)
//    #/lernen           laufende Abfrage
//    #/inhalte          alle Wochen und Einheiten
//    #/inhalte/vl01     eine Einheit mit allen Karten
//    #/fortschritt      Klausurreife, Lernserie, Meilensteine
//    #/skyline          Lernpunkte und Skyline
//    #/fokus            Lernmodus (Pomodoro) mit Atemübung in der Pause
//    #/atmen            Atemübung
//    #/durchgang/vl12   Vorlesung Folie für Folie mit den handschriftlichen Schritten
//    #/formelblatt      Formelblatt-Builder
//    #/plan             Lernplan: neue Karten pro Tag bis zum Zieldatum
//    #/pauken/thema     Durchpauken: ein Klausurthema am Stück
//    #/pauken/<thema>   Durchpauken, Baustelle des Tages
//    #/einstellungen    Klausurtermin, Login, Daten
// =====================================================================
import * as store from './store.js';
import * as sync from './sync.js';
import {
  weeks, units, cards, cardById, unitById, sheetItems, uebungen, nextUebung, themen, themaById, abschnittById,
  TYP_LABEL, HERKUNFT_LABEL, HERKUNFT_KURZ, TEIL_LABEL,
} from './content.js';
import { fmt, esc, typeset } from './render.js';
import { plotSVG } from './plot.js';
import {
  AGAIN, HARD, GOOD, EASY, RATING_LABELS,
  dateStr, daysBetween, addDays, isNew, isDue, stage, schedule, intervalLabel,
} from './srs.js';
import { COURSE_NAME } from '../config.js';
import { METHODEN, GRUPPEN, AUFGABEN } from '../content/methoden.js';
import { ANSAETZE } from '../content/ansatz.js';
import {
  ansatzById, ansatzItems, ansatzOptions, ansatzStand, ansatzWert, ansatzLabel, imThema, sicher, pickAnsatz,
  statKey, verlaufKey, VERLAUF,
} from './ansatz.js';
import {
  computeStreak, lastDays, weekDays, weeksReached, weekStart, DEFAULT_GOAL, DEFAULT_WEEK_GOAL,
} from './streak.js';
import { readiness, readinessLabel, milestones, cardReadiness, THEMA_REIF } from './progress.js';
import * as photos from './photos.js';
import * as fokus from './fokus.js';
import { MUSTER, PHASE_TEXT, breathAt } from './atmen.js';
import {
  skylineSVG, floorsFor, SHOP, AUSBAU, ausbauId, ausbauStufe, preisVon, REGELN, PUNKTE_PRO_STOCK, PUNKTE_MISSION, PUNKTE_MEILENSTEIN,
} from './skyline.js';
import {
  recommend, upcomingCards, loadStats, allSafeDate, PUFFER, FRUEHESTENS_SICHER, MAX_PRO_TAG,
} from './plan.js';
import { VORLESUNGSZEIT } from '../content/index.js';
import { ZIELE, RICHTFEST, BAU_BONUS, bauId, zielFor, nextZiel, baustelle, neueZiele, zielCount } from './baustelle.js';
import {
  STUFEN, stufeFor, nextStufe, faktorFor, stufenTage, TUERCHEN, offeneTuerchen, adventExtras,
} from './endspurt.js';

/** Ansatz finden: alle Trainingsaufgaben (siehe content/ansatz.js). */
const ANSATZ_ITEMS = ansatzItems(cards);
const ANSATZ_ITEM = new Map(ANSATZ_ITEMS.map((x) => [x.card.id, x]));

const view = document.getElementById('view');
let session = null;

const EINFACH = new Set(['definition', 'satz', 'formel', 'verfahren']);

// ---------------------------------------------------------------------
//  Hilfen
// ---------------------------------------------------------------------

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

function germanDate(str) {
  if (!str) return '';
  const [y, m, d] = str.split('-');
  return `${d}.${m}.${y}`;
}

const WOCHENTAG = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

/** '2026-11-17' -> 'Di 17.11.' */
function shortDate(str) {
  const [y, m, d] = str.split('-').map(Number);
  return `${WOCHENTAG[new Date(y, m - 1, d).getDay()]} ${String(d).padStart(2, '0')}.${String(m).padStart(2, '0')}.`;
}

function shuffled(n) {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function stageCounts(list) {
  const counts = { neu: 0, lernend: 0, sicher: 0 };
  for (const card of list) counts[stage(store.cardState(card.id))] += 1;
  return counts;
}

function todayPlan() {
  const today = dateStr();
  const due = cards
    .filter((c) => isDue(store.cardState(c.id), today))
    .sort((a, b) => store.cardState(a.id).due.localeCompare(store.cardState(b.id).due));
  const fresh = cards.filter((c) => isNew(store.cardState(c.id)));
  const left = Math.max(0, newPerDayNow() - store.newCardsToday(today));
  return { due, fresh: fresh.slice(0, left), freshTotal: fresh.length };
}

function progressBar(counts) {
  const total = counts.neu + counts.lernend + counts.sicher || 1;
  const pct = (n) => `${(n / total) * 100}%`;
  return `<span class="bar" role="img" aria-label="${counts.sicher} sicher, ${counts.lernend} in Arbeit, ${counts.neu} neu">`
    + `<span class="bar-safe" style="width:${pct(counts.sicher)}"></span>`
    + `<span class="bar-learn" style="width:${pct(counts.lernend)}"></span></span>`;
}

function show(html) {
  view.innerHTML = html;
  typeset(view);
}

// ---------------------------------------------------------------------
//  Eine Karte darstellen
// ---------------------------------------------------------------------

function cardHead(card) {
  return `<header class="card-head">
    <span class="badge badge-${card.typ}">${TYP_LABEL[card.typ]}</span>
    <span class="card-thema">${esc(card.thema)}</span>
    <span class="card-quelle">${esc(card.quelle)}</span>
  </header>`;
}

function stepsHtml(card, stepsShown) {
  const steps = (card.schritte || []).slice(0, stepsShown);
  return `<ol class="steps">${steps.map((s) => `<li><div class="step-text">${fmt(s.t)}</div>${s.w ? `<div class="step-why">${fmt(s.w)}</div>` : ''}${s.q ? `<div class="step-source"><span class="step-source-label">Woher?</span>${fmt(s.q)}</div>` : ''}</li>`).join('')}</ol>`;
}

function resultHtml(card) {
  return `<div class="result"><span class="result-label">Ergebnis</span>${fmt(card.ergebnis)}</div>`;
}

const ABGLEICH_LABEL = {
  bestaetigt: 'In der Übung bestätigt',
  abweichung: 'Abweichung zur Übung',
  ergaenzt: 'Weg aus der Übung',
};

function originHtml(card) {
  if (card.abgleich) {
    return card.abgleich.status === 'bestaetigt'
      ? `<p class="origin origin-abgeglichen">Lösung in der Übung am ${shortDate(card.abgleich.datum)} bestätigt</p>`
      : `<p class="origin origin-abgeglichen">Am ${shortDate(card.abgleich.datum)} mit der Übung abgeglichen, Hinweis oben beachten</p>`;
  }
  return card.herkunft ? `<p class="origin origin-${card.herkunft}">${esc(HERKUNFT_LABEL[card.herkunft])}</p>` : '';
}

/** Ergebnis des Abgleichs mit der Musterlösung bzw. Mitschrift aus der Übung. */
function abgleichHtml(card) {
  const a = card.abgleich;
  if (!a) return '';
  return `<div class="abgleich abgleich-${a.status}">
    <span class="abgleich-label">${ABGLEICH_LABEL[a.status]} · ${shortDate(a.datum)}</span>
    ${fmt(a.text)}
  </div>`;
}

/** Alles, was nach dem letzten Schritt kommt: Skizze, Ergebnis, Fehler, Rezept, Herkunft. */
function solutionEndHtml(card, withResult = true) {
  let html = '';
  if (card.plotLoesung) html += plotSVG(card.plotLoesung);
  if (withResult) html += resultHtml(card);
  html += abgleichHtml(card);
  if (card.fehler?.length) {
    html += `<div class="pitfalls"><h3>Typische Fehler</h3><ul>${card.fehler.map((f) => `<li>${fmt(f)}</li>`).join('')}</ul></div>`;
  }
  const rezept = card.rezept && cardById.get(card.rezept);
  if (rezept) {
    html += `<details class="recipe"><summary>Rezept für diesen Aufgabentyp</summary>
      <p class="recipe-q">${fmt(rezept.frage)}</p>${fmt(rezept.antwort)}</details>`;
  }
  return html + originHtml(card);
}

function tipsHtml(card, shown) {
  const tips = (card.tipps || []).slice(0, shown);
  if (!tips.length) return '';
  return `<div class="tips">${tips.map((t, i) => `<div class="tip"><span class="tip-label">Tipp ${i + 1}</span>${fmt(t)}</div>`).join('')}</div>`;
}

function solutionHtml(card, stepsShown) {
  const total = (card.schritte || []).length;
  let html = `<div class="solution"><h3>Lösungsweg</h3>${stepsHtml(card, stepsShown)}`;
  if (stepsShown < total) {
    return `${html}<div class="step-actions">
      <button class="btn" data-action="step">Nächster Schritt (${stepsShown + 1}/${total})</button>
      <button class="btn btn-quiet" data-action="steps-all">Alle zeigen</button>
    </div></div>`;
  }
  return `${html}${solutionEndHtml(card)}</div>`;
}

/** ui = { revealed, tips, steps, picked, order }; in der Inhaltsübersicht ist alles aufgedeckt. */
function cardBody(card, ui, browse = false) {
  // In der Inhaltsübersicht steht die Frage schon in der Kopfzeile
  let html = browse ? '' : `<div class="frage">${fmt(card.frage)}</div>`;
  if (card.plot) html += plotSVG(card.plot);

  if (EINFACH.has(card.typ)) {
    if (ui.revealed || browse) {
      html += `<div class="antwort">${fmt(card.antwort)}</div>`;
      if (card.plotAntwort) html += plotSVG(card.plotAntwort);
      if (card.merke) html += `<div class="merke"><span class="merke-label">Merke</span>${fmt(card.merke)}</div>`;
      if (card.herkunft === 'zusatz') html += '<p class="origin origin-zusatz">Ergänzung von Claude, steht so nicht in den Folien</p>';
    }
    return html;
  }

  if (card.typ === 'verstaendnis') {
    const order = ui.order || card.optionen.map((_, i) => i);
    const answered = browse || ui.picked !== null;
    html += '<div class="options">';
    for (const i of order) {
      let cls = 'option';
      if (answered && i === card.richtig) cls += ' is-right';
      else if (!browse && ui.picked === i) cls += ' is-wrong';
      html += `<button class="${cls}" data-action="pick" data-i="${i}" ${answered ? 'disabled' : ''}>${fmt(card.optionen[i])}</button>`;
    }
    html += '</div>';
    if (answered) {
      if (!browse) {
        html += ui.picked === card.richtig
          ? '<p class="verdict verdict-right">Richtig.</p>'
          : '<p class="verdict verdict-wrong">Das stimmt nicht. Die richtige Antwort ist markiert.</p>';
      }
      html += `<div class="antwort">${fmt(card.erklaerung)}</div>${abgleichHtml(card)}`;
      if (card.herkunft === 'claude' || card.herkunft === 'zusatz' || card.abgleich) html += originHtml(card);
    }
    return html;
  }

  // Aufgabe
  const tipsShown = browse ? Infinity : ui.tips;
  if (!browse && !ui.revealed && tipsShown === 0) {
    html += '<p class="hint-paper">Rechne die Aufgabe zuerst selbst auf Papier. Wenn du hängst, hol dir einen Tipp.</p>';
  }
  html += tipsHtml(card, tipsShown);
  if (ui.revealed || browse) html += solutionHtml(card, browse ? Infinity : ui.steps);
  return html;
}

// ---------------------------------------------------------------------
//  Abfrage
// ---------------------------------------------------------------------

function freshUi(card) {
  return {
    revealed: false,
    tips: 0,
    steps: 1,
    picked: null,
    order: card?.typ === 'verstaendnis' && !card.optionenFest ? shuffled(card.optionen.length) : null,
  };
}

function startSession(list, mode, title) {
  if (!list.length) return;
  session = {
    queue: list.map((c) => c.id),
    total: list.length,
    done: 0,
    again: 0,
    mode,
    title,
    ui: freshUi(list[0]),
    finished: false,
    points: 0,
  };
  if (location.hash === '#/lernen') route();
  else location.hash = '#/lernen';
}

function ratingButtons(card, allowed = [AGAIN, HARD, GOOD, EASY]) {
  const today = dateStr();
  const state = store.cardState(card.id);
  const early = !isNew(state) && state.due > today;
  const buttons = allowed.map((r) => {
    const next = schedule(state, r, today, store.maxInterval(today));
    const when = early && r !== AGAIN ? 'Plan bleibt' : intervalLabel(next.ivl);
    return `<button class="rate rate-${r}" data-action="rate" data-r="${r}"><span>${RATING_LABELS[r]}</span><small>${when}</small></button>`;
  }).join('');
  return `<div class="rating" style="--n:${allowed.length}">${buttons}</div>`;
}

function sessionActions(card, ui) {
  if (EINFACH.has(card.typ)) {
    return ui.revealed
      ? `<p class="rating-q">Wie gut wusstest du es?</p>${ratingButtons(card)}`
      : '<button class="btn btn-primary btn-wide" data-action="reveal">Antwort zeigen</button>';
  }
  if (card.typ === 'verstaendnis') {
    if (ui.picked === null) return '<p class="rating-q">Wähle eine Antwort.</p>';
    return ui.picked === card.richtig
      ? `<p class="rating-q">Wie sicher warst du?</p>${ratingButtons(card, [HARD, GOOD, EASY])}`
      : `<button class="btn btn-primary btn-wide" data-action="rate" data-r="${AGAIN}">Weiter (kommt gleich nochmal)</button>`;
  }
  // Aufgabe
  if (ui.revealed) return `<p class="rating-q">Wie lief die Aufgabe?</p>${ratingButtons(card)}<p class="check-hint"><a href="#/pruefen/${card.id}">Lieber mit Foto deiner Rechnung vergleichen</a></p>`;
  const tips = card.tipps || [];
  const tipBtn = ui.tips < tips.length
    ? `<button class="btn" data-action="tip">Tipp zeigen (${ui.tips + 1}/${tips.length})</button>`
    : '';
  return `<div class="action-row">${tipBtn}<button class="btn btn-primary" data-action="reveal">Lösung zeigen</button></div>`;
}

function renderSession() {
  document.body.classList.add('in-session');
  if (session.finished || !session.queue.length) {
    session.finished = true;
    const plan = todayPlan();
    const more = plan.due.length + plan.fresh.length;
    if (session.mode === 'pauken' && session.thema) {
      show(paukenSummary());
      return;
    }
    if (session.mission) {
      show(missionSummary(`${plural(session.done, 'Karte', 'Karten')} bearbeitet${session.again ? `, ${session.again}-mal „Nochmal“` : ''}.`, session.points));
      return;
    }
    show(`<section class="summary">
      <h1>Geschafft</h1>
      <p class="summary-main">${plural(session.done, 'Karte', 'Karten')} bearbeitet${session.again ? `, ${session.again}-mal „Nochmal“` : ''}.</p>
      ${pointsNote(session.points)}
      ${streakNote()}
      <p class="muted">Jede Karte kommt automatisch wieder, bevor du sie vergisst.</p>
      <div class="action-row">
        ${more ? `<button class="btn" data-action="start-today">Weitere ${plural(more, 'Karte', 'Karten')} für heute</button>` : ''}
        <a class="btn btn-primary" href="#/">Zur Übersicht</a>
      </div>
    </section>`);
    return;
  }
  if (session.pause) {
    show(rundeHtml());
    return;
  }
  const card = cardById.get(session.queue[0]);
  const ui = session.ui;
  const pct = Math.round((session.done / session.total) * 100);
  show(`<section class="session">
    <div class="session-bar">
      <a class="session-close" href="#/" aria-label="Abfrage beenden">Beenden</a>
      <div class="session-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${session.total}" aria-valuenow="${session.done}"><span style="width:${pct}%"></span></div>
      <span class="session-count">${session.done} / ${session.total}</span>
      <span class="session-tier" title="Antworten heute">${stufeFor(answersToday())?.icon || '⚡'} ${answersToday()}</span>
    </div>
    ${session.mode === 'pauken' && session.thema ? bauLive(session.thema) : ''}
    <article class="card card-${card.typ}">
      ${cardHead(card)}
      ${cardBody(card, ui)}
    </article>
    <div class="actions">${sessionActions(card, ui)}</div>
  </section>`);
}

function rateCurrent(rating) {
  const id = session.queue.shift();
  const card = cardById.get(id);
  const before = answersToday();
  const bau = card.klausurthema && card.klausurthema === baustelleHeute();
  store.rate(id, rating, session.mode);
  store.countPart('k');
  let pts = 1;
  if (card.typ === 'aufgabe') {
    store.countPart('a');
    if (rating !== AGAIN) pts = 3;
    if (rating >= GOOD && session.ui.tips === 0) { store.bump('ohneTipp'); pts += 2; }
  }
  pts = Math.round(pts * faktorFor(answersToday()) * (bau ? BAU_BONUS : 1));
  store.earn(card.klausurthema, pts);
  session.points += pts;
  afterAnswer(before);
  if (rating === AGAIN) {
    session.again += 1;
    session.queue.push(id);
  } else {
    session.done += 1;
    if (session.done % RUNDE === 0 && session.queue.length && session.total > RUNDE && !session.mission) session.pause = true;
  }
  session.ui = freshUi(cardById.get(session.queue[0]));
  renderSession();
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------------
//  Heute
// ---------------------------------------------------------------------

// ---------------------------------------------------------------------
//  Lernserie
// ---------------------------------------------------------------------

function streakNow() {
  const set = store.settings();
  return computeStreak(store.activityDays(), dateStr(), set.dailyGoal || DEFAULT_GOAL, store.missionDays(), set.weekGoal || DEFAULT_WEEK_GOAL);
}

const WT = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

function weekRow(st) {
  const cells = weekDays(store.activityDays(), dateStr(), st.goal, store.missionDays(), st.bridged).map((x, i) => {
    const cls = x.done ? 'is-done' : x.joker ? 'is-joker' : x.future ? 'is-future' : x.today ? '' : 'is-missed';
    const what = x.done ? (store.missionDays()[x.d] ? 'Mission geschafft' : 'Tagesziel erreicht') : x.joker ? 'Joker eingesetzt' : x.future ? 'kommt noch' : x.today ? 'heute, noch offen' : 'nicht gelernt';
    const mark = x.done ? '✓' : x.joker ? '🛡️' : '';
    return `<span class="wk-day ${cls} ${x.today ? 'is-today' : ''}" title="${shortDate(x.d)}: ${what}"><span class="wk-dot" aria-hidden="true">${mark}</span><span class="wk-label">${WT[i]}</span><span class="visually-hidden">${what}</span></span>`;
  }).join('');
  return `<div class="wk-row" aria-label="Diese Woche">${cells}</div>`;
}

function streakPanel() {
  const st = streakNow();
  let headline;
  let sub;
  if (st.todayDone) {
    headline = `${plural(st.current, 'Tag', 'Tage')} in Folge`;
    sub = 'Heute geschafft. Morgen geht es weiter.';
  } else if (st.current > 0) {
    headline = `${plural(st.current, 'Tag', 'Tage')} in Folge`;
    sub = st.jokerYesterday
      ? `Gestern hat dein Joker die Serie gerettet. Schaff heute die Mission, dann sind es ${st.current + 1}.`
      : `Schaff heute die Tagesmission, dann sind es ${st.current + 1}.`;
  } else {
    headline = 'Starte heute eine Serie';
    sub = 'Schaff die Tagesmission, dann zählt der Tag.';
  }
  const weekOk = st.weekDone >= st.weekGoal;
  return `<div class="panel streak ${st.todayDone ? 'is-done' : ''}">
    <div class="streak-top">
      <span class="streak-flame" aria-hidden="true">${st.current > 0 || st.todayDone ? '🔥' : '○'}</span>
      <div class="streak-text"><strong>${headline}</strong><span class="muted small">${sub}</span></div>
      ${st.best > 1 ? `<span class="streak-best" title="Längste Serie">Rekord ${st.best}</span>` : ''}
    </div>
    ${weekRow(st)}
    <div class="streak-meta">
      <span class="${weekOk ? 'is-ok' : ''}">${weekOk ? '✓ ' : ''}Wochenziel ${st.weekDone} / ${st.weekGoal} Tage</span>
      <span class="joker ${st.jokerFree ? 'is-free' : ''}" title="Ein verpasster Tag pro Woche wird automatisch überbrückt">🛡️ ${st.jokerFree ? 'Joker bereit' : 'Joker verbraucht'}</span>
    </div>
  </div>`;
}

/** Kurze Rückmeldung zur Serie am Ende einer Abfrage oder Trainingsrunde. */
function streakNote() {
  const st = streakNow();
  if (st.todayDone) return `<p class="streak-note is-done">🔥 Heute geschafft · ${plural(st.current, 'Tag', 'Tage')} in Folge</p>`;
  const left = st.goal - st.todayCount;
  return `<p class="streak-note">Damit der Tag zählt: Tagesmission schaffen oder noch ${plural(left, 'Frage', 'Fragen')} beantworten.</p>`;
}

// ---------------------------------------------------------------------
//  Tagesmission: Karten wiederholen, Aufgabe des Tages, Methode erkennen
// ---------------------------------------------------------------------

const MISSION_CARDS = 8;
const MISSION_DRILL = 5;

/** Die Rechenaufgabe des Tages: zuerst fällige, dann wacklige, dann neue Aufgaben. */
function missionTask(today) {
  const pick = store.missionPick();
  if (pick.d === today && cardById.has(pick.card)) return cardById.get(pick.card);
  const tasks = cards.filter((c) => c.typ === 'aufgabe');
  const st = (c) => store.cardState(c.id);
  const due = tasks.filter((c) => isDue(st(c), today)).sort((a, b) => st(a).due.localeCompare(st(b).due));
  const wobbly = tasks.filter((c) => stage(st(c)) === 'lernend')
    .sort((a, b) => (st(b).lapses - st(a).lapses) || (st(a).ivl - st(b).ivl));
  const fresh = tasks.filter((c) => isNew(st(c)));
  const card = due[0] || wobbly[0] || fresh[0] || tasks[Math.floor(Math.random() * tasks.length)];
  store.setMissionPick(today, card.id);
  return card;
}

function missionState(today = dateStr()) {
  const parts = store.partsToday(today);
  const task = missionTask(today);
  const plan = todayPlan();
  const pool = [...plan.due, ...plan.fresh].filter((c) => c.id !== task.id);
  const kGoal = Math.min(MISSION_CARDS, parts.k + pool.length);
  const k = Math.min(parts.k, kGoal);
  const aDone = store.cardState(task.id)?.last === today;
  const m = Math.min(parts.m, MISSION_DRILL);
  const steps = [
    { id: 'k', done: k >= kGoal, titel: 'Karten wiederholen', info: kGoal ? `${k} / ${kGoal}` : 'heute nichts fällig', n: k, of: kGoal },
    { id: 'a', done: aDone, titel: 'Aufgabe des Tages', info: `${task.unit.kurz} · ${task.thema}`, n: aDone ? 1 : 0, of: 1 },
    { id: 'm', done: m >= MISSION_DRILL, titel: 'Methode erkennen', info: `${m} / ${MISSION_DRILL}`, n: m, of: MISSION_DRILL },
  ];
  return { steps, task, pool, kGoal, k, m, done: steps.every((x) => x.done), marked: Boolean(store.missionDays()[today]) };
}

function missionPanel(ms = missionState()) {
  const doneCount = ms.steps.filter((x) => x.done).length;
  const next = ms.steps.find((x) => !x.done);
  const list = ms.steps.map((x, i) => `<li class="${x.done ? 'is-done' : ''} ${x === next ? 'is-next' : ''}">
      <button class="mission-step" data-action="mission-part" data-part="${x.id}" ${x.done && x.id !== 'a' ? 'disabled' : ''}>
        <span class="mission-check" aria-hidden="true">${x.done ? '✓' : i + 1}</span>
        <span class="mission-text"><strong>${x.titel}</strong><small>${esc(x.info)}</small></span>
        ${x.of > 1 ? `<span class="mission-mini" aria-hidden="true"><span style="width:${Math.round((x.n / x.of) * 100)}%"></span></span>` : ''}
      </button>
    </li>`).join('');
  const foot = ms.done
    ? '<p class="mission-done">🎉 Mission geschafft! Alles Weitere ist Bonus.</p>'
    : `<button class="btn btn-primary btn-wide" data-action="mission-go">${doneCount ? `Weiter: ${next.titel}` : 'Mission starten'}</button>`;
  return `<div class="panel mission ${ms.done ? 'is-done' : ''}">
    <div class="mission-head"><strong>Tagesmission</strong><span class="muted small">ca. 10 Minuten</span><span class="mission-count">${doneCount} / 3</span></div>
    <ol class="mission-list">${list}</ol>
    ${ms.done ? '' : `<p class="muted small mission-task-hint">Aufgabe des Tages auf Papier rechnen. Danach Lösung aufdecken oder <a href="#/pruefen/${ms.task.id}">mit Foto prüfen</a>.</p>`}
    ${foot}
  </div>`;
}

/** Zusammenfassung am Ende eines Missionsteils. */
function missionSummary(line, pts = 0) {
  const ms = missionState();
  const next = ms.steps.find((x) => !x.done);
  return `<section class="summary">
    ${ms.done ? '<div class="party" aria-hidden="true">🎉</div><h1>Tagesmission geschafft!</h1>' : '<h1>Teil geschafft</h1>'}
    <p class="summary-main">${line}</p>
    ${pointsNote(pts + (ms.done && !ms.marked ? PUNKTE_MISSION : 0))}
    ${streakNote()}
    ${missionPanel(ms)}
    <div class="action-row">
      ${next ? '' : '<a class="btn btn-primary" href="#/">Zur Übersicht</a>'}
      ${next ? '<a class="btn btn-quiet" href="#/">Später weitermachen</a>' : ''}
    </div>
  </section>`;
}

function startMissionPart(part) {
  const ms = missionState();
  if (part === 'k') {
    const list = ms.pool.slice(0, Math.max(1, ms.kGoal - ms.k));
    if (!list.length) return;
    startSession(list, 'heute', 'Tagesmission');
    session.mission = true;
  } else if (part === 'a') {
    startSession([ms.task], 'mission', 'Aufgabe des Tages');
    session.mission = true;
  } else if (part === 'm') {
    if (location.hash !== '#/methoden') location.hash = '#/methoden';
    drillFilter = 'alle';
    startDrill(Math.max(1, MISSION_DRILL - ms.m), true);
  }
}

// ---------------------------------------------------------------------
//  Meilensteine und kurze Meldungen
// ---------------------------------------------------------------------

function toast(html, cls = '') {
  let box = document.getElementById('toasts');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toasts';
    box.className = 'toasts';
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    document.body.append(box);
  }
  const el = document.createElement('div');
  el.className = `toast ${cls}`;
  el.innerHTML = html;
  box.append(el);
  setTimeout(() => el.classList.add('is-out'), 4200);
  setTimeout(() => el.remove(), 4700);
}

function stateOf(id) {
  return store.cardState(id);
}

function milestoneContext() {
  const today = dateStr();
  const set = store.settings();
  const st = streakNow();
  const counts = stageCounts(cards);
  const aufgaben = cards.filter((c) => c.typ === 'aufgabe');
  const checks = Object.values(store.allChecks()).flat();
  const drillStats = store.drillStats();
  const blaetter = units.filter((u) => u.art === 'uebung').map((u) => {
    const t = u.karten.filter((c) => c.typ === 'aufgabe');
    return { id: u.id, kurz: `Blatt ${u.nummer}`, total: t.length, sicher: t.filter((c) => stage(stateOf(c.id)) === 'sicher').length };
  }).filter((b) => b.total);
  const prepFull = uebungen.filter((u) => {
    const pr = prepProgress(u);
    return pr.total && pr.done >= pr.total;
  }).length;
  const themenR = themen.map((t) => ({ ...t, r: readiness(t.karten, stateOf, today) }));
  return {
    bestStreak: st.best,
    missions: Object.keys(store.missionDays()).length,
    weeks: weeksReached(store.activityDays(), today, st.goal, store.missionDays(), set.weekGoal || DEFAULT_WEEK_GOAL),
    sicher: counts.sicher,
    begonnen: counts.sicher + counts.lernend,
    total: cards.length,
    ohneTipp: store.counter('ohneTipp'),
    aufgabenSicher: aufgaben.filter((c) => stage(stateOf(c.id)) === 'sicher').length,
    checks: checks.length,
    checksPerfect: checks.filter((c) => c.result === 'richtig' && !c.fehlt).length,
    fokus: store.partTotal('f'),
    walkOk: [...abschnittById.values()].filter((a) => store.walkStatus(a.id) === 'ok').length,
    walkUnits: units.filter((u) => { const w = walkProgress(u); return w && w.ok === w.total; }).length,
    walkUnitsTotal: units.filter((u) => u.durchgang).length,
    drillRight: Object.values(drillStats).reduce((sum, [r = 0]) => sum + r, 0),
    drillCovered: AUFGABEN.filter((a) => (drillStats[a.id]?.[0] || 0) > 0).length,
    drillTotal: AUFGABEN.length,
    prepFull,
    overall: readiness(themen.flatMap((t) => t.karten), stateOf, today),
    blaetter,
    themen: themenR,
    goldTage: stufenTage(store.activityDays(), 'gold'),
    diamantTage: stufenTage(store.activityDays(), 'diamant'),
    richtfest: zielCount(store.badgesGot(), 'richtfest'),
    ansatzSicher: ansatzGesamt().ok,
    ansatzTotal: ansatzGesamt().total,
    richtfestTotal: themen.length,
    liveUebungen: store.prepLohnCount('live:'),
    wahrzeichen: SHOP.filter((x) => x.wahrzeichen && store.shop()[x.id]).length,
    wahrzeichenTotal: SHOP.filter((x) => x.wahrzeichen).length,
    kronen: Object.keys(store.shop()).filter((id) => /^ausbau-.+-5$/.test(id)).length,
  };
}

let watchTimer = null;
let watchReady = false;
/** Nach jeder Änderung: Tagesmission abhaken und neue Meilensteine melden. */
function watchProgress() {
  clearTimeout(watchTimer);
  watchTimer = setTimeout(() => {
    const today = dateStr();
    if (!store.pointsInitDone()) store.pointsInit(startCapital());
    const ms = missionState(today);
    if (ms.done && !ms.marked) {
      store.markMission(today);
      if (watchReady) toast(`🎯 <strong>Tagesmission geschafft!</strong> ${streakNow().current > 1 ? `${streakNow().current} Tage in Folge.` : 'Die Serie läuft.'}`, 'is-good');
    }
    feiereBauziele(watchReady);
    const list = milestones(milestoneContext());
    const fresh = store.award(list.filter((m) => m.done).map((m) => m.id), today);
    if (fresh.length && watchReady && fresh.length <= 3) toast(`⭐ +${fresh.length * PUNKTE_MEILENSTEIN} Punkte für deine <a href="#/skyline">Skyline</a>`);
    if (fresh.length && watchReady) {
      const byId = new Map(list.map((m) => [m.id, m]));
      if (fresh.length > 3) toast(`🏅 <strong>${fresh.length} Meilensteine freigeschaltet</strong> <a href="#/fortschritt">ansehen</a>`);
      else fresh.forEach((id) => toast(`${byId.get(id).icon} <strong>Meilenstein: ${esc(byId.get(id).titel)}</strong><br><span>${esc(byId.get(id).text)}</span>`));
    }
    watchReady = true;
  }, 250);
}

function examChip() {
  const exam = store.settings().examDate;
  if (!exam) return '<a class="chip chip-link" href="#/einstellungen">Klausurtermin eintragen</a>';
  const left = daysBetween(dateStr(), exam);
  if (left < 0) return '<span class="chip">Klausur ist vorbei</span>';
  if (left === 0) return '<span class="chip chip-strong">Heute ist Klausur</span>';
  return `<span class="chip chip-strong">Noch ${plural(left, 'Tag', 'Tage')} bis zur Klausur</span>`;
}

function weekList(detailed) {
  return weeks.map((w) => {
    const rows = w.einheiten.map((u) => {
      const c = stageCounts(u.karten);
      const meta = detailed
        ? `<span class="unit-meta">${plural(u.karten.length, 'Karte', 'Karten')}, davon ${plural(u.karten.filter((k) => k.typ === 'aufgabe').length, 'Aufgabe', 'Aufgaben')}</span>`
        : `<span class="unit-meta">${c.sicher} von ${u.karten.length} sicher</span>`;
      const w = walkProgress(u);
      const walkMeta = w ? `<span class="unit-meta unit-walk ${w.ok === w.total ? 'is-done' : ''}">📖 ${w.ok}/${w.total} verstanden</span>` : '';
      return `<a class="unit-row" href="#/inhalte/${u.id}">
        <span class="unit-kind unit-kind-${u.art}">${u.kurz}</span>
        <span class="unit-title">${esc(u.titel)}</span>
        ${progressBar(c)}
        ${meta}${walkMeta}
      </a>`;
    }).join('');
    return `<section class="week"><h3>Woche ${w.nr} <span>${esc(w.titel)}</span></h3>${rows}</section>`;
  }).join('');
}

function readinessTeaser() {
  const today = dateStr();
  const all = readiness(themen.flatMap((t) => t.karten), stateOf, today);
  const weakest = themen
    .map((t) => ({ t, r: readiness(t.karten, stateOf, today), started: t.karten.some((c) => !isNew(stateOf(c.id))) }))
    .filter((x) => x.started)
    .sort((a, b) => a.r - b.r)
    .slice(0, 2);
  return `<a class="panel ready-teaser" href="#/fortschritt">
    <span class="ready-num">${Math.round(all * 100)}<small>%</small></span>
    <span class="ready-text"><strong>Klausurreife</strong><span class="muted small">${weakest.length ? `Am meisten Luft: ${weakest.map((x) => esc(x.t.titel)).join(', ')}` : 'Wächst mit jeder sicheren Karte'}</span></span>
    <span class="prep-teaser-go" aria-hidden="true">›</span>
  </a>`;
}

function renderHome() {
  const plan = todayPlan();
  const n = plan.due.length + plan.fresh.length;
  const weak = cards
    .filter((c) => (store.cardState(c.id)?.lapses || 0) > 0)
    .sort((a, b) => store.cardState(b.id).lapses - store.cardState(a.id).lapses)
    .slice(0, 5);

  let today;
  if (n) {
    today = `<p class="panel-title">Alle fälligen Karten</p>
      <div class="today-numbers">
        <div><strong>${plan.due.length}</strong><span>${plan.due.length === 1 ? 'Wiederholung' : 'Wiederholungen'}</span></div>
        <div><strong>${plan.fresh.length}</strong><span>${plan.fresh.length === 1 ? 'neue Karte' : 'neue Karten'}</span></div>
      </div>
      <button class="btn btn-wide" data-action="start-today">Abfrage starten</button>`;
  } else if (plan.freshTotal) {
    today = `<p class="today-done">Für heute ist alles erledigt.</p>
      <p class="muted">Es warten noch ${plural(plan.freshTotal, 'neue Karte', 'neue Karten')}. Dein Tageslimit ist erreicht.</p>
      <button class="btn btn-wide" data-action="start-extra">25 weitere neue Karten lernen</button>`;
  } else {
    today = `<p class="today-done">Für heute ist alles erledigt.</p>
      <p class="muted">Alle Karten sind eingeplant. Unter „Inhalte“ kannst du jederzeit frei üben.</p>`;
  }

  show(`<section class="home">
    <header class="page-head">
      <p class="eyebrow">${esc(COURSE_NAME)}</p>
      <h1>Heute</h1>
      ${examChip()}
    </header>
    ${streakPanel()}
    ${missionPanel()}
    ${baustellePanel()}
    ${prepTeaser()}
    ${planTeaser()}
    ${readinessTeaser()}
    ${ansatzTeaser()}
    <a class="panel prep-teaser" href="#/pauken"><span><strong>⚡ Durchpauken</strong><span class="muted"> · ein Thema am Stück, ohne Tageslimit</span></span><span class="prep-teaser-go" aria-hidden="true">›</span></a>
    ${skylineTeaser()}
    <div class="panel today">${today}</div>
    ${drillTeaser()}
    ${fokusTeaser()}

    ${weak.length ? `<h2>Schwachstellen</h2>
      <div class="panel">
        <ul class="weak-list">${weak.map((c) => `<li><span class="badge badge-${c.typ}">${TYP_LABEL[c.typ]}</span> ${fmt(c.frage.split('\n')[0])}<small>${store.cardState(c.id).lapses}-mal nicht gewusst</small></li>`).join('')}</ul>
        <button class="btn btn-wide" data-action="start-weak">Schwachstellen üben</button>
      </div>` : ''}
    ${sync.status().ready && !sync.status().signedIn ? '<p class="muted small home-account"><a href="#/einstellungen">Konto erstellen oder anmelden</a>, damit dein Lernstand gesichert und auf allen Geräten gleich ist.</p>' : ''}
    ${store.isMemoryOnly() ? '<p class="warn">Dieser Browser erlaubt kein Speichern (privater Modus?). Dein Lernstand geht beim Schließen verloren.</p>' : ''}
  </section>`);
}

// ---------------------------------------------------------------------
//  Skyline: Lernpunkte
// ---------------------------------------------------------------------

/** Einmaliges Startkapital für alles, was vor Einführung der Punkte gelernt wurde. */
function startCapital() {
  const start = {};
  for (const card of cards) {
    const st = stateOf(card.id);
    if (isNew(st)) continue;
    let n = card.typ === 'aufgabe' ? 3 : 1;
    if (stage(st) === 'sicher') n += 2;
    const key = card.klausurthema || '_';
    start[key] = (start[key] || 0) + n;
  }
  const drillRight = Object.values(store.drillStats()).reduce((sum, [r = 0]) => sum + r, 0);
  if (drillRight) start._ = (start._ || 0) + drillRight;
  return start;
}

function pointsSummary() {
  const byKey = store.pointsByKey();
  const learned = Object.values(byKey).reduce((a, b) => a + b, 0);
  const missions = Object.keys(store.missionDays()).length;
  const badges = Object.keys(store.badgesGot()).length;
  const total = learned + missions * PUNKTE_MISSION + badges * PUNKTE_MEILENSTEIN;
  const bought = store.shop();
  const spent = Object.keys(bought).filter((id) => bought[id]).reduce((a, id) => a + preisVon(id), 0);
  return { byKey, total, spent, balance: Math.max(0, total - spent), missions, badges };
}

function pointsNote(n) {
  return n > 0 ? `<p class="points-note">⭐ +${n} Punkte für deine <a href="#/skyline">Skyline</a></p>` : '';
}

function isNight() {
  const h = new Date().getHours();
  return globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches || h < 7 || h >= 19;
}

/** Text für das Flugzeug-Banner: Countdown bis zur Klausur. */
function skylineBanner() {
  const exam = store.settings().examDate;
  const left = exam ? daysBetween(dateStr(), exam) : null;
  if (left === null || left < 0) return 'Mathe – du schaffst das!';
  if (left === 0) return 'Heute ist Klausur – viel Erfolg!';
  return `Noch ${left} ${left === 1 ? 'Tag' : 'Tage'} bis zur Klausur`;
}

function skylineTowers() {
  const today = dateStr();
  const bau = baustelleHeute();
  const byKey = store.pointsByKey();
  return themen.map((t) => {
    const ready = readiness(t.karten, stateOf, today);
    const pts = byKey[t.id] || 0;
    return { id: t.id, kurz: t.kurz, titel: t.titel, points: pts, floors: floorsFor(pts), ready, reif: ready >= THEMA_REIF, richtfest: ready >= RICHTFEST };
  }).map((t) => ({ ...t, baustelle: t.id === bau }));
}

function skylineLabels(towers) {
  return `<div class="sky-labels" style="--towers:${towers.length}" aria-hidden="true">${towers.map((t) => `<span>${esc(t.kurz)}</span>`).join('')}</div>`;
}

function skylineTeaser() {
  const pts = pointsSummary();
  const towers = skylineTowers();
  const floors = towers.reduce((a, t) => a + t.floors, 0);
  return `<a class="panel sky-teaser" href="#/skyline">
    <div class="sky-teaser-art">${skylineSVG(towers, skylineItems(), { night: isNight(), mini: true, animate: false })}</div>
    <span class="sky-teaser-text"><strong>Deine Skyline</strong><span class="muted small">${plural(floors, 'Stockwerk', 'Stockwerke')} · ${pts.balance} Punkte zum Bauen</span></span>
    <span class="prep-teaser-go" aria-hidden="true">›</span>
  </a>`;
}

function renderSkyline() {
  const pts = pointsSummary();
  const towers = skylineTowers();
  const bought = store.shop();
  const items = skylineItems();
  const offen = offeneTuerchen(store.activityDays(), dateStr());
  const floors = towers.reduce((a, t) => a + t.floors, 0);
  const lit = towers.filter((t) => t.reif).length;

  const rows = towers.map((t) => {
    const next = PUNKTE_PRO_STOCK - (t.points % PUNKTE_PRO_STOCK);
    const z = zielFor(t.ready);
    return `<tr class="${t.reif ? 'is-ready' : ''}">
      <th scope="row">${t.baustelle ? '🏗️ ' : ''}${esc(t.titel)}</th>
      <td>${t.floors}</td>
      <td>${pct(t.ready)} %</td>
      <td>${z ? `${z.icon} ${esc(z.name)}` : '<span class="muted">–</span>'}</td>
      <td class="muted">noch ${next}</td>
    </tr>`;
  }).join('');

  const reifGesamt = readiness(themen.flatMap((t) => t.karten), stateOf, dateStr());
  const shopItem = (x) => {
    const own = Boolean(bought[x.id]);
    const fehlt = x.braucht && !bought[x.braucht];
    const zuFrueh = x.minReif && reifGesamt < x.minReif;
    const blocked = fehlt || zuFrueh;
    const afford = pts.balance >= x.preis;
    const need = fehlt ? `braucht ${esc(SHOP.find((y) => y.id === x.braucht).titel)}`
      : zuFrueh ? `ab ${pct(x.minReif)} % Klausurreife (jetzt ${pct(reifGesamt)} %)` : '';
    return `<li class="shop-item ${own ? 'is-own' : ''}">
      <span class="shop-icon" aria-hidden="true">${x.icon}</span>
      <span class="shop-text"><strong>${esc(x.titel)}</strong><small>${esc(x.text)}${x.reif ? ` · zeigt sich bei ${lit} von ${towers.length} Türmen` : ''}</small></span>
      ${own ? '<span class="shop-done">✓ gebaut</span>'
        : `<button class="btn btn-small ${afford && !blocked ? 'btn-primary' : ''}" data-action="sky-buy" data-id="${x.id}" ${afford && !blocked ? '' : 'disabled'} title="${need}">⭐ ${x.preis}</button>`}
      ${!own && need ? `<small class="shop-need">${need}</small>` : ''}
    </li>`;
  };
  const shopHtml = SHOP.filter((x) => !x.wahrzeichen).map(shopItem).join('');
  const wahrzeichenHtml = SHOP.filter((x) => x.wahrzeichen).map(shopItem).join('');
  const ausbauHtml = towers.map((t) => {
    const lvl = ausbauStufe(items, t.id);
    const next = AUSBAU.find((a) => a.n === lvl + 1);
    const dots = AUSBAU.map((a) => `<span class="lvl-dot ${a.n <= lvl ? 'is-on' : ''}" title="${esc(a.titel)}"></span>`).join('');
    let action = '<span class="shop-done">✓ voll ausgebaut</span>';
    let need = '';
    if (next) {
      const ohneTurm = t.floors === 0;
      const zuFrueh = next.minReif && t.ready < next.minReif;
      const ok = !ohneTurm && !zuFrueh && pts.balance >= next.preis;
      need = ohneTurm ? 'erst ein Stockwerk bauen' : zuFrueh ? `ab ${pct(next.minReif)} % Klausurreife im Thema (jetzt ${pct(t.ready)} %)` : '';
      action = `<button class="btn btn-small ${ok ? 'btn-primary' : ''}" data-action="sky-ausbau" data-thema="${esc(t.id)}" ${ok ? '' : 'disabled'}>⭐ ${next.preis}</button>`;
    }
    return `<li class="shop-item ${next ? '' : 'is-own'}">
      <span class="shop-icon" aria-hidden="true">${next ? '🏢' : '👑'}</span>
      <span class="shop-text"><strong>${esc(t.titel)}</strong><small>${next ? `Nächste Stufe: ${esc(next.titel)}` : 'Krone aufgesetzt'} <span class="lvl-dots">${dots}</span></small></span>
      ${action}
      ${need ? `<small class="shop-need">${need}</small>` : ''}
    </li>`;
  }).join('');

  show(`<section class="sky-page">
    <a class="back" href="#/fortschritt">Fortschritt</a>
    <header class="page-head">
      <p class="eyebrow">${esc(COURSE_NAME)}</p>
      <h1>Deine Skyline</h1>
      <p class="muted">Jedes Klausurthema ist ein Hochhaus. Was du lernst, lässt den Turm des Themas wachsen. Die Fenster leuchten, je klausurreifer das Thema ist. Vergisst du etwas, gehen dort Lichter aus.</p>
    </header>
    <div class="sky-scene">
      ${skylineSVG(towers, items, { night: isNight(), banner: skylineBanner() })}
      ${skylineLabels(towers)}
    </div>
    <div class="stat-tiles four sky-stats">
      <div><strong>${pts.balance}</strong><span>Punkte zum Bauen</span></div>
      <div><strong>${pts.total}</strong><span>Punkte gesammelt</span></div>
      <div><strong>${floors}</strong><span>Stockwerke</span></div>
      <div><strong>${lit}<small> / ${towers.length}</small></strong><span>Türme klausurreif</span></div>
    </div>

    <h2>Bauen</h2>
    <p class="muted small">Extras kosten Punkte. Deine Türme schrumpfen dadurch nicht: Sie zählen alles, was du je gesammelt hast.</p>
    <ul class="shop">${shopHtml}</ul>

    <h2>Türme ausbauen</h2>
    <p class="muted small">Jeder Turm hat fünf Ausbaustufen: ${AUSBAU.map((a) => `${esc(a.titel)} (⭐ ${a.preis}${a.minReif ? `, ab ${pct(a.minReif)} % Reife` : ''})`).join(', ')}. Die Krone gibt es nur für Themen, die du wirklich kannst.</p>
    <ul class="shop">${ausbauHtml}</ul>

    <h2>Wahrzeichen</h2>
    <p class="muted small">Große Bauwerke für Pauk-Tage mit vielen Punkten.</p>
    <ul class="shop">${wahrzeichenHtml}</ul>

    ${offen.size ? `<h2>Aus dem Adventskalender</h2>
    <p class="muted small">Diese Extras hast du im Advent erspielt. Sie bleiben stehen.</p>
    <ul class="shop">${TUERCHEN.filter((t) => offen.has(t.d)).map((t) => `<li class="shop-item is-own"><span class="shop-icon" aria-hidden="true">${t.icon}</span><span class="shop-text"><strong>${esc(t.titel)}</strong></span><span class="shop-done">✓</span></li>`).join('')}</ul>` : ''}

    <h2>Die Türme</h2>
    <div class="panel table-wrap">
      <table class="sky-table">
        <thead><tr><th scope="col">Thema</th><th scope="col">Stockwerke</th><th scope="col">Licht</th><th scope="col">Bauziel</th><th scope="col">nächstes Stockwerk</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <p class="muted small explain">Ein Stockwerk je ${PUNKTE_PRO_STOCK} Punkte aus Karten des Themas. Licht = Klausurreife des Themas. Bauziele: ${ZIELE.map((z) => `${z.icon} ${esc(z.name)} ab ${pct(z.ab)} %`).join(', ')}. Ab dem Richtfest hängt ein Richtkranz am Turm, ab ${pct(THEMA_REIF)} % leuchtet oben ein Signal. Der Kran steht an der <a href="#/pauken">Baustelle des Tages</a>.</p>

    <h2>So gibt es Punkte</h2>
    <ul class="panel mini-list">${REGELN.map(([was, n]) => `<li class="rule-row"><span>${esc(was)}</span><strong>${esc(n)}</strong></li>`).join('')}</ul>
    <p class="muted small explain">Für alles, was du vorher schon gelernt hast, gab es einmal ein Startkapital. Punkte aus Missionen, Meilensteinen und „Methode erkennen“ kann man nur verbauen, die Türme wachsen durch Karten und Aufgaben.</p>
  </section>`);
}

// ---------------------------------------------------------------------
//  Fortschritt: Klausurreife, Lernserie, Meilensteine
// ---------------------------------------------------------------------

function pct(r) {
  return Math.round(r * 100);
}

function heatmap(st) {
  const today = dateStr();
  const days = store.activityDays();
  const mission = store.missionDays();
  const WEEKS = 12;
  const start = addDays(weekStart(today), -7 * (WEEKS - 1));
  let cols = '';
  for (let w = 0; w < WEEKS; w += 1) {
    let cells = '';
    for (let i = 0; i < 7; i += 1) {
      const d = addDays(start, w * 7 + i);
      if (d > today) { cells += '<span class="hm-cell is-future"></span>'; continue; }
      const n = days[d] || 0;
      const lvl = mission[d] ? 4 : n >= st.goal ? 3 : n >= st.goal / 2 ? 2 : n > 0 ? 1 : 0;
      const joker = st.bridged.has(d);
      const what = mission[d] ? `Mission geschafft, ${n} Antworten` : joker ? 'Joker eingesetzt' : `${n} Antworten`;
      cells += `<span class="hm-cell lvl-${lvl} ${joker ? 'is-joker' : ''} ${d === today ? 'is-today' : ''}" title="${shortDate(d)}: ${what}"></span>`;
    }
    cols += `<span class="hm-col">${cells}</span>`;
  }
  return `<div class="hm" role="img" aria-label="Lernaktivität der letzten ${WEEKS} Wochen">
      <span class="hm-days" aria-hidden="true"><span>Mo</span><span></span><span>Mi</span><span></span><span>Fr</span><span></span><span>So</span></span>
      <span class="hm-grid">${cols}</span>
    </div>
    <div class="hm-legend" aria-hidden="true">weniger <span class="hm-cell lvl-0"></span><span class="hm-cell lvl-1"></span><span class="hm-cell lvl-2"></span><span class="hm-cell lvl-3"></span><span class="hm-cell lvl-4"></span> mehr · <span class="hm-cell lvl-0 is-joker"></span> Joker</div>`;
}

function forecastLine() {
  const today = dateStr();
  const fresh = cards.filter((c) => isNew(stateOf(c.id))).length;
  const per = newPerDayNow();
  if (!fresh) return 'Du hast jede Karte schon einmal gelernt.';
  if (!per) return `Noch ${plural(fresh, 'Karte', 'Karten')} nie gelernt. Neue Karten pro Tag stehen auf 0.`;
  const until = addDays(today, Math.ceil(fresh / per) - 1);
  const exam = store.settings().examDate;
  const buffer = exam ? daysBetween(until, exam) : null;
  return `Noch ${plural(fresh, 'Karte', 'Karten')} nie gelernt. Bei ${per} pro Tag hast du am ${shortDate(until)} alles einmal gesehen${buffer !== null && buffer > 0 ? `, ${plural(buffer, 'Tag', 'Tage')} vor der Klausur` : ''}.`;
}

// ---------------------------------------------------------------------
//  Tagesstufen und Runden
// ---------------------------------------------------------------------

/** Nach so vielen Karten gibt es eine kurze Pause mit Zwischenstand. */
const RUNDE = 25;

const answersToday = () => store.activityDays()[dateStr()] || 0;
const faktorText = (f) => `×${String(f).replace('.', ',')}`;

/** Alle sichtbaren Skyline-Extras: gekaufte plus die aus dem Adventskalender 2026 (bleiben stehen). */
function skylineItems() {
  return new Set([...Object.keys(store.shop()), ...adventExtras(store.activityDays(), dateStr())]);
}

/** Nach einer Antwort: Hinweis, wenn eine Tagesstufe erreicht wurde. */
function afterAnswer(before) {
  const after = answersToday();
  const reached = STUFEN.filter((x) => before < x.ab && after >= x.ab).pop();
  if (reached) toast(`${reached.icon} <strong>${reached.name}-Tag!</strong> Ab jetzt ${faktorText(reached.faktor)} Punkte`);
}

/** Tagesstufe mit Fortschritt zur nächsten Stufe. */
function stufeHtml(n = answersToday()) {
  const cur = stufeFor(n);
  const next = nextStufe(n);
  const from = cur ? cur.ab : 0;
  const p = next ? Math.round(((n - from) / (next.ab - from)) * 100) : 100;
  return `<div class="stufe">
    <div class="stufe-top"><strong>${cur ? `${cur.icon} ${cur.name}` : 'Heute'} · ${plural(n, 'Antwort', 'Antworten')}</strong>
      <span class="muted small">${cur ? `${faktorText(cur.faktor)} Punkte` : 'normale Punkte'}${next ? ` · bis ${next.icon} ${next.name} noch ${next.ab - n}` : ' · Höchste Stufe!'}</span></div>
    <span class="meter meter-thin"><span style="width:${p}%"></span></span>
  </div>`;
}

// ---------------------------------------------------------------------
//  Baustelle des Tages und Richtfest (js/baustelle.js)
// ---------------------------------------------------------------------

/** Türme mit Reife und heute offenen Karten. */
function bauTowers() {
  const today = dateStr();
  return themen.map((t) => ({ id: t.id, titel: t.titel, ready: readiness(t.karten, stateOf, today), offen: paukenQueue(t, false).length }));
}

/** Klausurthema der Baustelle des Tages (eigene Wahl gilt für heute). */
function baustelleHeute(towers = bauTowers()) {
  const own = store.settings().baustelle;
  return baustelle(towers, own && own.d === dateStr() ? own.id : null);
}

/** Fortschrittsbalken mit den Bauzielen als Markierungen. */
function bauMeter(r, thin = false) {
  const marks = ZIELE.map((z) => `<i class="bau-mark ${r >= z.ab ? 'is-done' : ''}" style="left:${pct(z.ab)}%" title="${esc(z.name)} ${pct(z.ab)} %"><b>${z.icon}</b></i>`).join('');
  return `<span class="meter bau-meter ${thin ? 'meter-thin' : ''}" role="img" aria-label="${pct(r)} Prozent Klausurreife"><span style="width:${Math.min(100, pct(r))}%"></span>${marks}</span>`;
}

function bauNextText(r) {
  const z = nextZiel(r);
  if (!z) return '⭐ Klausurreif! Jetzt nur noch wiederholen, wenn etwas fällig ist.';
  const gap = Math.max(1, pct(z.ab) - pct(r));
  const hint = z.id === 'rohbau' ? 'Dafür einmal alle neuen Karten des Themas lernen.' : 'Das schaffen die Wiederholungen der nächsten Tage: Karten müssen über mehrere Tage sitzen.';
  return `Noch ${gap} % bis ${z.icon} <strong>${esc(z.name)}</strong>. ${hint}`;
}

/** Kleine Live-Anzeige über der Karte beim Durchpauken. */
function bauLive(themaId) {
  const t = themaById.get(themaId);
  const r = readiness(t.karten, stateOf, dateStr());
  const z = nextZiel(r);
  return `<div class="bau-live">${bauMeter(r, true)}<span class="small"><strong>${pct(r)} %</strong>${z ? ` · noch ${Math.max(1, pct(z.ab) - pct(r))} % bis ${z.icon} ${esc(z.name)}` : ' · ⭐ klausurreif'}${t.id === baustelleHeute() ? ` · 🏗️ ×${BAU_BONUS}` : ''}</span></div>`;
}

/** Panel auf „Heute“. */
function baustellePanel() {
  const towers = bauTowers();
  const id = baustelleHeute(towers);
  const got = store.badgesGot();
  const fest = towers.filter((t) => t.ready >= RICHTFEST).length;
  const grid = towers.map((t) => `<a class="bau-cell ${t.id === id ? 'is-bau' : ''} ${t.ready >= RICHTFEST ? 'is-fest' : ''}" href="#/pauken/${t.id}" title="${esc(t.titel)}: ${pct(t.ready)} %"><span class="bau-cell-bar"><span style="height:${Math.min(100, pct(t.ready))}%"></span><i style="bottom:${pct(RICHTFEST)}%"></i></span><span class="bau-cell-label">${esc(themaById.get(t.id).kurz)}</span></a>`).join('');
  if (!id) {
    return `<div class="panel baustelle"><div class="endspurt-head"><strong>🏗️ Baustellen</strong><span class="muted small">${fest} / ${towers.length} Richtfest</span></div><div class="bau-grid">${grid}</div><p class="muted small">Heute ist überall alles gelernt. Morgen geht es mit den Wiederholungen weiter.</p>${stufeHtml()}</div>`;
  }
  const t = towers.find((x) => x.id === id);
  const th = themaById.get(id);
  const c = paukenCounts(th);
  return `<div class="panel baustelle">
    <div class="endspurt-head"><strong>🏗️ Baustelle des Tages</strong><span class="muted small">${fest} / ${towers.length} Türme mit Richtfest</span></div>
    <p class="bau-title"><strong>${esc(t.titel)}</strong> <span class="bau-bonus">Punkte ×${BAU_BONUS}</span></p>
    ${bauMeter(t.ready)}
    <p class="muted small">${pct(t.ready)} % · ${bauNextText(t.ready)}</p>
    <p class="muted small">${c.faellig ? `${c.faellig} fällig · ` : ''}${c.neu} neu · ${c.lernend} in Arbeit · ${plural(t.offen, 'Karte', 'Karten')} heute offen</p>
    <div class="action-row">
      <button class="btn btn-primary" data-action="pauken-start" data-thema="${id}" data-n="${t.offen > 25 ? 25 : 'all'}">🏗️ Jetzt bauen${t.offen > 25 ? ' (25 Karten)' : ''}</button>
      <a class="btn" href="#/pauken">Andere Baustelle</a>
    </div>
    <div class="bau-grid" aria-label="Klausurreife aller Türme, Strich = Richtfest">${grid}</div>
    ${stufeHtml()}
  </div>`;
}

/** Neu erreichte Bauziele eintragen, Bonus gutschreiben und (live) feiern. */
function feiereBauziele(live) {
  const towers = bauTowers();
  const fresh = neueZiele(towers, store.badgesGot());
  if (!fresh.length) return;
  const ids = store.award(fresh.map((f) => bauId(f.ziel.id, f.thema)));
  const neu = fresh.filter((f) => ids.includes(bauId(f.ziel.id, f.thema)));
  for (const f of neu) store.earn(f.thema, f.ziel.bonus);
  if (!live || !neu.length) return;
  // pro Thema nur das höchste neue Ziel feiern
  const top = new Map();
  for (const f of neu) if (!top.has(f.thema) || f.ziel.ab > top.get(f.thema).ziel.ab) top.set(f.thema, f);
  const list = [...top.values()];
  const bonus = neu.reduce((a, f) => a + f.ziel.bonus, 0);
  if (list.length > 2) { toast(`🏗️ <strong>${list.length} Bauziele erreicht!</strong> +${bonus} Punkte`); return; }
  for (const f of list) celebrate(f, bonus);
}

/** Großes Fest-Fenster mit Konfetti. */
function celebrate(f, bonus) {
  const t = themaById.get(f.thema);
  document.querySelector('.fest')?.remove();
  const el = document.createElement('div');
  el.className = `fest fest-${f.ziel.id}`;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', `${f.ziel.name}: ${t.titel}`);
  const colors = ['#e2553f', '#f4c542', '#3f9b4b', '#4a90d9', '#8e6bd6', '#ff8fc2'];
  const confetti = f.ziel.id === 'rohbau' ? '' : Array.from({ length: 36 }, (_, k) => `<i style="left:${(k * 37) % 100}%;background:${colors[k % colors.length]};animation-delay:${(k % 9) * 0.12}s;animation-duration:${2.2 + (k % 5) * 0.3}s"></i>`).join('');
  const next = nextZiel(f.ziel.ab);
  el.innerHTML = `<div class="fest-confetti" aria-hidden="true">${confetti}</div>
    <div class="fest-box">
      <div class="fest-icon" aria-hidden="true">${f.ziel.icon}</div>
      <p class="eyebrow">${esc(t.titel)}</p>
      <h2>${f.ziel.id === 'richtfest' ? 'Richtfest!' : f.ziel.id === 'reif' ? 'Klausurreif!' : 'Rohbau steht!'}</h2>
      <p>${esc(f.ziel.text)} ${pct(f.ziel.ab)} % Klausurreife.</p>
      <p class="fest-points">⭐ +${bonus} Punkte</p>
      ${next ? `<p class="muted small">Nächstes Ziel: ${next.icon} ${esc(next.name)} bei ${pct(next.ab)} %</p>` : ''}
      <button class="btn btn-primary" data-action="fest-zu">Weiterbauen</button>
    </div>`;
  document.body.append(el);
  el.querySelector('button')?.focus();
}

/** Zwischenstand nach jeder Runde. */
function rundeHtml() {
  const k = Math.round(session.done / RUNDE);
  const left = session.queue.length;
  return `<section class="summary runde">
    <h1>💪 Runde ${k} geschafft</h1>
    <p class="summary-main">${plural(session.done, 'Karte', 'Karten')} in dieser Abfrage, noch ${plural(left, 'Karte', 'Karten')}.</p>
    ${pointsNote(session.points)}
    <div class="panel">${stufeHtml()}</div>
    <p class="muted">Kurz durchatmen, Wasser trinken, weiter geht's. Oder Pause machen: Was übrig ist, bleibt für später.</p>
    <div class="action-row">
      <button class="btn btn-primary" data-action="runde-weiter">Weiter mit Runde ${k + 1}</button>
      <a class="btn" href="#/">Pause</a>
    </div>
  </section>`;
}

// ---------------------------------------------------------------------
//  Lernplan: neue Karten pro Tag für „alles sicher bis …“
// ---------------------------------------------------------------------

const ZIEL_STANDARD = '2026-12-31';

function zielDatum() {
  return store.settings().zielDatum || ZIEL_STANDARD;
}

let planCache = null;

/** Höchstens so viele neue Karten pro Tag stellt die Automatik ein. */
const AUTO_MAX = 60;

/** Lerntage pro Woche, mit denen der Lernplan rechnet (= Wochenziel der Lernserie). */
const lerntage = () => store.settings().weekGoal || DEFAULT_WEEK_GOAL;

/** Neue Karten pro Tag, die heute gelten: eingestellt oder automatisch aus dem Lernplan. */
function newPerDayNow() {
  const s = store.settings();
  if (!s.autoPlan) return s.newPerDay || 0;
  return planCalc().eff;
}

/** Rechnet den Lernplan (zwischengespeichert, solange sich nichts ändert). */
function planCalc() {
  const today = dateStr();
  const target = zielDatum();
  const set = store.settings();
  const auto = Boolean(set.autoPlan);
  const days = lerntage();
  const newToday = store.newCardsToday(today);
  const states = cards.map((c) => stateOf(c.id));
  const key = JSON.stringify([today, target, set.newPerDay, auto, days, newToday, set.examDate, states.map((s) => (s ? `${s.due}|${s.ivl}` : ''))]);
  if (planCache?.key === key) return planCache.value;

  const lastWeek = weeks[weeks.length - 1];
  const perWeek = Math.round(cards.length / Math.max(1, weeks.length));
  const thisWeek = lastWeek ? lastWeek.einheiten.reduce((n, u) => n + u.karten.length, 0) : 0;
  const upcoming = upcomingCards({ today, phases: VORLESUNGSZEIT, perWeek, thisWeek });
  const maxIvl = (d) => store.maxInterval(d);
  const set0 = set.newPerDay || 0;
  const rec = recommend({ states, today, target, newToday, upcoming, maxIvl, currentPerDay: set0, daysPerWeek: days });
  const passed = daysBetween(today, target) < 0;
  // Automatik: Empfehlung (gedeckelt). Ist das Ziel vorbei, gilt die eigene Einstellung.
  const eff = auto && !passed && rec.perDay !== null ? Math.min(AUTO_MAX, rec.perDay) : set0;
  const per = auto ? eff : set0;
  const limit = set.examDate || addDays(today, 120);
  const value = {
    today, target, per, eff, auto, days, perWeek, upcoming, rec,
    upcomingTotal: upcoming.filter((u) => u.date <= target).reduce((n, u) => n + u.n, 0),
    offen: cards.filter((c) => stage(stateOf(c.id)) !== 'sicher').length,
    load: loadStats(rec.sim.loads),
    safeWithCurrent: allSafeDate({ states, today, perDay: per, newToday, upcoming, maxIvl, limit, daysPerWeek: days }),
    lastUseful: addDays(target, -(PUFFER + FRUEHESTENS_SICHER)),
  };
  planCache = { key, value };
  return value;
}

function planTeaser() {
  const p = planCalc();
  if (daysBetween(p.today, p.target) < 0) return '';
  const rec = p.rec.perDay;
  if (p.auto || rec === null || rec <= p.per) return '';
  return `<a class="panel prep-teaser plan-teaser" href="#/plan">
    <span><strong>📅 Lernplan bis ${shortDate(p.target)}</strong><span class="muted"> · Empfohlen ${rec} neue Karten pro Tag, eingestellt sind ${p.per}</span></span>
    <span class="prep-teaser-go" aria-hidden="true">›</span>
  </a>`;
}

function renderPlan() {
  const p = planCalc();
  const { rec } = p;
  const passed = daysBetween(p.today, p.target) < 0;
  const quick = ['2026-12-24', '2026-12-31', '2027-01-06', '2027-01-15']
    .filter((d) => d > p.today)
    .map((d) => `<button class="chip chip-link ${d === p.target ? 'is-current' : ''}" data-action="plan-ziel" data-d="${d}">${shortDate(d)}</button>`).join('');

  let result;
  if (passed) {
    result = '<p>Das Zieldatum liegt in der Vergangenheit. Wähle oben ein neues Ziel.</p>';
  } else {
    const cur = rec.current;
    const curPct = cur.counted ? Math.round((cur.safe / cur.counted) * 100) : 100;
    let apply;
    if (p.auto) {
      apply = `<p class="plan-ok">✓ Automatisch: Heute gelten ${p.eff} neue Karten.${rec.perDay > AUTO_MAX ? ` (Die Automatik geht höchstens bis ${AUTO_MAX}.)` : ''} Die Zahl passt sich jeden Tag an.</p>`;
    } else {
      apply = rec.perDay !== null && rec.perDay !== p.per
        ? `<button class="btn btn-primary btn-wide" data-action="plan-apply" data-n="${rec.perDay}">${rec.perDay} neue Karten pro Tag übernehmen</button>`
        : '<p class="plan-ok">✓ Deine Einstellung passt zum Ziel.</p>';
    }
    result = `<div class="plan-big"><strong>${rec.perDay ?? '–'}</strong><span>neue Karten pro Lerntag${rec.reachable ? '' : ' (Höchstwert)'}</span></div>
      ${rec.reachable ? '' : `<p class="warn">Das Ziel ist sehr knapp. Selbst mit ${MAX_PRO_TAG} neuen Karten pro Tag sitzt bis ${shortDate(p.target)} nicht alles sicher. Wähle ein späteres Ziel oder pauke einzelne Themen durch.</p>`}
      <p>Damit lernst du in den nächsten zwei Wochen im Schnitt etwa <strong>${p.load.avg} Karten pro Lerntag</strong> (neue und Wiederholungen)${p.days < 7 ? `, nach freien Tagen auch mal bis zu ${p.load.max}` : `, an vollen Tagen bis zu ${p.load.max}`}.</p>
      ${p.days < 7 ? `<p class="muted small">Gerechnet mit ${p.days} Lerntagen pro Woche. Lernst du öfter, bist du schneller als geplant und die Automatik stellt dann weniger neue Karten ein.</p>` : ''}
      ${apply}
      <label class="plan-auto"><input type="checkbox" data-setting="autoPlan" ${p.auto ? 'checked' : ''}> <span><strong>Automatisch anpassen</strong><span class="muted small">Die App stellt die neuen Karten pro Tag jeden Tag passend zum Ziel ein (höchstens ${AUTO_MAX}).</span></span></label>
      <div class="plan-compare">
        <p class="muted small">Mit ${p.auto ? 'der Automatik' : 'deiner jetzigen Einstellung'} (${p.per} pro Lerntag): bis ${shortDate(addDays(p.target, -PUFFER))} sitzen etwa ${curPct} % sicher${p.safeWithCurrent ? `. Alles sicher wäre am ${shortDate(p.safeWithCurrent)}` : '.'}</p>
      </div>
      ${rec.sim.late ? `<p class="muted small">Etwa ${plural(rec.sim.late, 'Karte', 'Karten')} aus Vorlesungen nach dem ${shortDate(p.lastUseful)} können bis zum Ziel noch nicht sicher sitzen, weil eine Karte mindestens eine Woche braucht. Die kommen danach dran.</p>` : ''}`;
  }

  show(`<section class="plan">
    <header class="page-head">
      <p class="eyebrow">${esc(COURSE_NAME)}</p>
      <h1>Lernplan</h1>
      <p class="muted">Wie viele neue Karten pro Tag brauchst du, damit bis zu deinem Ziel alles sicher sitzt? „Sicher“ heißt: Die Karte kommt erst in einer Woche oder später wieder.</p>
    </header>
    <div class="panel form">
      <label>Ziel: alles sicher bis
        <input type="date" data-setting="zielDatum" value="${esc(p.target)}" min="${p.today}">
      </label>
      <div class="chip-row plan-quick">${quick}</div>
      <p class="plan-label">Lerntage pro Woche</p>
      <div class="chip-row plan-quick">${[3, 4, 5, 6, 7].map((n) => `<button class="chip chip-link ${n === p.days ? 'is-current' : ''}" data-action="plan-tage" data-n="${n}">${n}</button>`).join('')}</div>
      <p class="muted small">Mit weniger Lerntagen rechnet die App Luft ein: An den übrigen Tagen wird in der Rechnung gar nicht gelernt. Das ist dasselbe wie dein Wochenziel bei der Lernserie.</p>
    </div>
    <div class="panel plan-result">${result}</div>
    <h2>So wird gerechnet</h2>
    <div class="panel">
      <ul class="plan-facts">
        <li>${plural(cards.length, 'Karte', 'Karten')} sind schon in der App, davon ${p.offen} noch nicht sicher.</li>
        <li>Bis zum Ziel kommen geschätzt ${plural(p.upcomingTotal, 'Karte', 'Karten')} aus kommenden Vorlesungen dazu (etwa ${p.perWeek} pro Vorlesungswoche, Weihnachtspause 19.12. bis 3.1.).</li>
        <li>Die App spielt deinen Wiederholungsplan Tag für Tag durch, als würdest du jede Karte mit „Gut“ beantworten. Weil auch mal „Nochmal“ kommt, soll laut Rechnung schon ${PUFFER} Tage vor dem Ziel alles sicher sein.</li>
        <li>An ${p.days === 7 ? 'jedem Tag' : `${p.days} von 7 Tagen`} wird gelernt${p.days < 7 ? '; an den übrigen bleiben Wiederholungen liegen bis zum nächsten Lerntag' : ''}.</li>
        <li>Fällige Wiederholungen kommen immer alle dran. Die Empfehlung betrifft nur die neuen Karten pro Tag (Einstellung unter Optionen oder automatisch).</li>
        <li>Durchpauken beschleunigt: Neue Karten aus dem Durchpauken zählen auf das Tageslimit.</li>
      </ul>
    </div>
    <a class="btn btn-wide" href="#/pauken">⚡ Ein Thema durchpauken</a>
  </section>`);
}

// ---------------------------------------------------------------------
//  Durchpauken: ein Klausurthema am Stück, ohne Tageslimit
// ---------------------------------------------------------------------

const PAUKEN_GROESSE = [10, 25];

function paukenCounts(t, today = dateStr()) {
  const c = { neu: 0, lernend: 0, sicher: 0, faellig: 0 };
  for (const card of t.karten) {
    const st = stateOf(card.id);
    c[stage(st)] += 1;
    if (isDue(st, today)) c.faellig += 1;
  }
  return c;
}

/**
 * Offene Karten eines Themas: fällig, dann in Arbeit (schwächste zuerst), dann neu in
 * Vorlesungsreihenfolge. Was heute schon geübt wurde und nicht fällig ist, wartet auf
 * seinen Termin, damit die nächste Runde Neues bringt.
 */
function paukenRank(c, today) {
  const st = stateOf(c.id);
  if (isDue(st, today)) return 0;
  if (isNew(st)) return 2;
  if (stage(st) === 'lernend') return st.last === today ? 4 : 1;
  return 3;
}

function paukenQueue(t, onlyTasks) {
  const today = dateStr();
  const rank = (c) => paukenRank(c, today);
  return t.karten
    .filter((c) => (!onlyTasks || c.typ === 'aufgabe') && rank(c) < 3)
    .map((c, i) => ({ c, i, r: rank(c), w: cardReadiness(stateOf(c.id), today) }))
    .sort((a, b) => a.r - b.r || (a.r === 1 ? a.w - b.w : 0) || a.i - b.i)
    .map((x) => x.c);
}

function paukenRow(t, bauThema = baustelleHeute()) {
  const today = dateStr();
  const r = readiness(t.karten, stateOf, today);
  const c = paukenCounts(t, today);
  const offen = paukenQueue(t, false).length;
  const z = zielFor(r);
  const bau = t.id === bauThema;
  return `<a class="panel pauken-row ${r >= THEMA_REIF ? 'is-ready' : ''} ${bau ? 'is-bau' : ''}" href="#/pauken/${t.id}">
    <span class="pauken-main"><strong>${bau ? '🏗️ ' : ''}${esc(t.titel)}${z ? ` <span class="bau-badge">${z.icon} ${esc(z.name)}</span>` : ''}</strong>
      ${bauMeter(r, true)}
      <span class="muted small">${pct(r)} % · ${c.neu} neu · ${c.lernend} in Arbeit · ${c.sicher} sicher${c.faellig ? ` · ${c.faellig} fällig` : ''}${bau ? ` · <strong>Punkte ×${BAU_BONUS}</strong>` : ''}</span></span>
    <span class="pauken-open"><strong>${offen}</strong><span class="muted small">offen</span></span>
  </a>`;
}

function renderPauken(id) {
  const t = id && themaById.get(id);
  if (!t) {
    show(`<section class="pauken">
      <header class="page-head">
        <p class="eyebrow">${esc(COURSE_NAME)}</p>
        <h1>⚡ Durchpauken</h1>
        <p class="muted">Ein Klausurthema am Stück: alle offenen Karten hintereinander, ohne Tageslimit. Jeder Turm hat drei Bauziele: ${ZIELE.map((z) => `${z.icon} ${esc(z.name)} (${pct(z.ab)} %)`).join(', ')}. Das Thema mit 🏗️ ist die Baustelle des Tages und bringt doppelte Punkte.</p>
      </header>
      ${(() => { const b = baustelleHeute(); return [...themen].sort((x, y) => (y.id === b) - (x.id === b)).map((t) => paukenRow(t, b)).join(''); })()}
      <p class="muted small explain">„Offen“ heißt: fällig, in Arbeit oder noch nie gelernt. Sichere Karten kommen erst wieder dran, wenn sie fällig sind.</p>
    </section>`);
    return;
  }
  const today = dateStr();
  const r = readiness(t.karten, stateOf, today);
  const c = paukenCounts(t, today);
  const all = paukenQueue(t, false);
  const tasks = paukenQueue(t, true);
  const heute = t.karten.filter((k) => paukenRank(k, today) === 4).length;
  const sizes = PAUKEN_GROESSE.filter((n) => n < all.length)
    .map((n) => `<button class="btn" data-action="pauken-start" data-thema="${t.id}" data-n="${n}">Runde mit ${n} Karten</button>`).join('');
  const units = [...new Set(t.karten.map((k) => k.unit?.kurz).filter(Boolean))];
  show(`<section class="pauken">
    <div class="session-bar"><a class="session-close" href="#/pauken">‹ Alle Themen</a></div>
    <header class="page-head">
      <p class="eyebrow">⚡ Durchpauken</p>
      <h1>${esc(t.titel)}</h1>
      <p class="muted small">${esc(units.join(', '))}</p>
    </header>
    <div class="panel ready-hero">
      <div class="ready-hero-top"><span class="ready-big">${pct(r)}<small>%</small></span>
        <span><strong>Klausurreife</strong><span class="muted small">${readinessLabel(r)}</span></span></div>
      ${bauMeter(r)}
      <p class="muted small bau-next">${bauNextText(r)}</p>
      <div class="stat-tiles four">
        <div><strong>${c.faellig}</strong><span>fällig</span></div>
        <div><strong>${c.lernend}</strong><span>in Arbeit</span></div>
        <div><strong>${c.neu}</strong><span>neu</span></div>
        <div><strong>${c.sicher}</strong><span>sicher</span></div>
      </div>
    </div>
    ${t.id === baustelleHeute()
      ? `<p class="bau-chip is-on">🏗️ Baustelle des Tages · Punkte ×${BAU_BONUS}</p>`
      : all.length ? `<p class="bau-chip"><button class="btn btn-small" data-action="bau-waehlen" data-thema="${t.id}">🏗️ Heute zur Baustelle machen (Punkte ×${BAU_BONUS})</button></p>` : ''}
    ${ansatzPool(t.id).length ? `<p class="bau-chip"><button class="btn btn-small" data-action="ansatz-start" data-g="${t.id}">🧭 Ansatz finden: ${plural(ansatzPool(t.id).length, 'Aufgabe', 'Aufgaben')} aus diesem Thema</button></p>
      <div class="ans-inline"><span class="muted small">Ansatz-Sicherheit ${pct(ansatzGesamt(t.id).wert)} %</span>${ansatzMeter(ansatzGesamt(t.id).wert, 'meter-thin')}</div>` : ''}
    ${all.length ? `<div class="panel pauken-start">
      <p class="panel-title">Los geht's</p>
      <div class="action-col">
        ${sizes}
        <button class="btn btn-primary" data-action="pauken-start" data-thema="${t.id}" data-n="all">Alle ${plural(all.length, 'offene Karte', 'offenen Karten')}</button>
        ${tasks.length && tasks.length < all.length ? `<button class="btn" data-action="pauken-start" data-thema="${t.id}" data-n="all" data-only="aufgaben">Nur Rechenaufgaben (${tasks.length})</button>` : ''}
      </div>
      <p class="muted small">Reihenfolge: erst Fälliges, dann Karten in Arbeit (schwächste zuerst), dann neue in Vorlesungsreihenfolge. „Nochmal“ kommt in derselben Runde wieder. Neue Karten zählen auf dein Tageslimit.${heute ? ` ${plural(heute, 'Karte hast', 'Karten hast')} du heute schon geübt, sie kommen wieder, wenn sie fällig sind.` : ''}</p>
    </div>` : `<div class="panel"><p class="today-done">Für heute alles durchgepaukt 🎉</p><p class="muted">In diesem Thema ist gerade nichts fällig oder neu${heute ? `, ${plural(heute, 'Karte hast', 'Karten hast')} du heute schon geübt` : ''}. Die Karten kommen wieder, wenn sie fällig sind. Wiederholen mit Abstand bringt jetzt mehr als noch eine Runde.</p></div>`}
  </section>`);
}

function startPauken(t, n, onlyTasks) {
  const list = paukenQueue(t, onlyTasks);
  const pick = n === 'all' ? list : list.slice(0, Number(n));
  if (!pick.length) return;
  startSession(pick, 'pauken', t.titel);
  Object.assign(session, { thema: t.id, before: readiness(t.karten, stateOf, dateStr()), size: n, onlyTasks });
}

function paukenSummary() {
  const t = themaById.get(session.thema);
  const after = readiness(t.karten, stateOf, dateStr());
  const left = paukenQueue(t, session.onlyTasks).length;
  return `<section class="summary">
    <h1>⚡ Runde geschafft</h1>
    <p class="summary-main">${plural(session.done, 'Karte', 'Karten')} in „${esc(t.titel)}“${session.again ? `, ${session.again}-mal „Nochmal“` : ''}.</p>
    <div class="panel pauken-delta">
      <span class="muted small">Klausurreife</span>
      <strong>${pct(session.before)} % → ${pct(after)} %</strong>
      ${bauMeter(after)}
      <span class="muted small">${bauNextText(after)}</span>
    </div>
    ${pointsNote(session.points)}
    ${streakNote()}
    <p class="muted">${left ? `Noch ${plural(left, 'offene Karte', 'offene Karten')} in diesem Thema.` : 'Für heute ist in diesem Thema nichts mehr offen.'} Was du heute gelernt hast, kommt in den nächsten Tagen zur Wiederholung.</p>
    <div class="action-row">
      ${left ? `<button class="btn btn-primary" data-action="pauken-start" data-thema="${t.id}" data-n="${session.size}" ${session.onlyTasks ? 'data-only="aufgaben"' : ''}>Nächste Runde</button>` : ''}
      <a class="btn" href="#/pauken/${t.id}">Zum Thema</a>
    </div>
  </section>`;
}

function renderProgress() {
  const today = dateStr();
  const st = streakNow();
  const ctx = milestoneContext();
  const counts = stageCounts(cards);
  const aufgaben = cards.filter((c) => c.typ === 'aufgabe');
  const aSicher = aufgaben.filter((c) => stage(stateOf(c.id)) === 'sicher').length;

  const themeRows = ctx.themen.map((t) => {
    const tasks = t.karten.filter((c) => c.typ === 'aufgabe');
    const tSicher = tasks.filter((c) => stage(stateOf(c.id)) === 'sicher').length;
    const p = pct(t.r);
    return `<li class="theme-row ${t.r >= THEMA_REIF ? 'is-ready' : ''}">
      <div class="theme-top"><strong>${esc(t.titel)}</strong><span class="theme-pct">${p} %</span></div>
      <span class="meter" role="img" aria-label="${p} Prozent"><span style="width:${p}%"></span><i style="left:${pct(THEMA_REIF)}%" title="klausurreif ab ${pct(THEMA_REIF)} %"></i></span>
      <div class="theme-foot"><span class="muted small">${readinessLabel(t.r)} · ${tSicher} von ${plural(tasks.length, 'Aufgabe', 'Aufgaben')} sicher</span>
        <a class="btn btn-quiet btn-small" href="#/pauken/${t.id}">Durchpauken</a></div>
    </li>`;
  }).join('');

  const drillStats = store.drillStats();
  const drillRows = GRUPPEN.map((g) => {
    let r = 0;
    let n = 0;
    for (const a of AUFGABEN.filter((x) => x.g === g.id)) {
      const [right = 0, wrong = 0] = drillStats[a.id] || [];
      r += right;
      n += right + wrong;
    }
    const p = n ? Math.round((r / n) * 100) : 0;
    return `<li class="mini-row"><span>${esc(g.titel)}</span><span class="meter meter-thin"><span style="width:${p}%"></span></span><span class="mini-val">${n ? `${p} %` : '–'}</span></li>`;
  }).join('');

  const checks = Object.values(store.allChecks()).flat();
  const checkedTasks = Object.keys(store.allChecks()).filter((id) => store.checksFor(id).length).length;
  const checksOk = checks.filter((c) => c.result === 'richtig').length;

  const ms = milestones(ctx);
  const got = store.badgesGot();
  const groups = [...new Set(ms.map((m) => m.gruppe))];
  const badgeHtml = groups.map((g) => `<h3 class="badge-group">${esc(g)}</h3><ul class="badges">${ms.filter((m) => m.gruppe === g).map((m) => {
    const earned = Boolean(got[m.id]) || m.done;
    const prog = Math.min(m.p[0], m.p[1]);
    return `<li class="ms ${earned ? 'is-earned' : ''}" title="${esc(m.text)}">
      <span class="ms-icon" aria-hidden="true">${m.icon}</span>
      <span class="ms-text"><strong>${esc(m.titel)}</strong><small>${esc(m.text)}</small>
      ${earned ? `<small class="ms-date">${got[m.id] ? `seit ${shortDate(got[m.id])}` : 'geschafft'}</small>` : `<span class="meter meter-thin"><span style="width:${Math.round((prog / m.p[1]) * 100)}%"></span></span><small class="ms-date">${prog} / ${m.p[1]}</small>`}</span>
    </li>`;
  }).join('')}</ul>`).join('');
  const earnedCount = ms.filter((m) => got[m.id] || m.done).length;

  show(`<section class="progress-page">
    <header class="page-head">
      <p class="eyebrow">${esc(COURSE_NAME)}</p>
      <h1>Fortschritt</h1>
      ${examChip()}
    </header>
    ${skylineTeaser()}

    <div class="panel ready-hero">
      <div class="ready-hero-top">
        <span class="ready-big">${pct(ctx.overall)}<small>%</small></span>
        <span><strong>Klausurreife gesamt</strong><span class="muted small">${readinessLabel(ctx.overall)}</span></span>
      </div>
      <span class="meter" role="img" aria-label="${pct(ctx.overall)} Prozent"><span style="width:${pct(ctx.overall)}%"></span></span>
      <div class="stat-tiles">
        <div><strong>${aSicher}<small> / ${aufgaben.length}</small></strong><span>Aufgaben sicher</span></div>
        <div><strong>${counts.sicher}<small> / ${cards.length}</small></strong><span>Karten sicher</span></div>
        <div><strong>${counts.lernend}</strong><span>in Arbeit</span></div>
      </div>
      <p class="muted small">${forecastLine()}</p>
      <div class="action-row"><a class="btn btn-small" href="#/plan">📅 Lernplan bis ${shortDate(zielDatum())}</a><a class="btn btn-small" href="#/pauken">⚡ Durchpauken</a></div>
    </div>

    <h2>Klausurreife nach Thema</h2>
    <ul class="panel theme-list">${themeRows}</ul>

    ${ansatzFortschritt()}
    <p class="muted small explain">So wird gerechnet: Sichere Karten zählen voll, Karten in Arbeit je nach Abstand teilweise, neue gar nicht. Rechenaufgaben zählen doppelt. Ab ${pct(THEMA_REIF)} % gilt ein Thema als klausurreif.</p>

    <h2>Lernserie</h2>
    <div class="panel">
      <div class="stat-tiles four">
        <div><strong>${st.current}</strong><span>Tage in Folge</span></div>
        <div><strong>${st.best}</strong><span>Rekord</span></div>
        <div><strong>${ctx.missions}</strong><span>Missionen</span></div>
        <div><strong>${ctx.weeks}</strong><span>Wochenziele</span></div>
      </div>
      ${heatmap(st)}
    </div>

    <h2>Wochen und Einheiten</h2>
    <div class="legend">
      <span><i class="dot dot-safe"></i>${counts.sicher} sicher</span>
      <span><i class="dot dot-learn"></i>${counts.lernend} in Arbeit</span>
      <span><i class="dot dot-new"></i>${counts.neu} neu</span>
    </div>
    ${weekList(false)}

    ${units.some((u) => u.durchgang) ? `<h2>Vorlesungen durchgehen</h2>
    <ul class="panel mini-list">${units.filter((u) => u.durchgang).map((u) => {
      const w = walkProgress(u);
      const p = Math.round((w.ok / w.total) * 100);
      return `<li class="mini-row"><a href="#/durchgang/${u.id}">${esc(u.kurz)}</a><span class="meter meter-thin"><span style="width:${p}%"></span></span><span class="mini-val">${w.ok}/${w.total}</span></li>`;
    }).join('')}</ul>` : ''}

    <h2>Methode erkennen</h2>
    <ul class="panel mini-list">${drillRows}</ul>

    <h2>Eigene Lösungen</h2>
    <div class="panel">
      <p>${checks.length ? `${plural(checks.length, 'Kontrolle', 'Kontrollen')} bei ${plural(checkedTasks, 'Aufgabe', 'Aufgaben')}, davon ${checksOk}-mal mit richtigem Ergebnis.` : 'Noch keine eigene Lösung geprüft. Bei jeder Rechenaufgabe findest du „Eigene Lösung prüfen“.'}</p>
    </div>

    <h2>Meilensteine <span class="h2-count">${earnedCount} / ${ms.length}</span></h2>
    ${badgeHtml}
  </section>`);
}

// ---------------------------------------------------------------------
//  Inhalte
// ---------------------------------------------------------------------

function renderContents() {
  show(`<section>
    <header class="page-head">
      <p class="eyebrow">${esc(COURSE_NAME)}</p>
      <h1>Inhalte</h1>
      <p class="muted">${plural(cards.length, 'Karte', 'Karten')} aus ${plural(weeks.length, 'Woche', 'Wochen')}. Tippe auf eine Einheit, um sie anzusehen oder gezielt zu üben.</p>
    </header>
    ${weekList(true)}
  </section>`);
}

function renderUnit(id) {
  const unit = unitById.get(id);
  if (!unit) { renderContents(); return; }
  const tasks = unit.karten.filter((c) => c.typ === 'aufgabe');
  const all = { revealed: true, tips: 0, steps: 0, picked: null, order: null };
  const list = unit.karten.map((card) => {
    const st = stage(store.cardState(card.id));
    return `<details class="browse-card card-${card.typ}">
      <summary>
        <span class="badge badge-${card.typ}">${TYP_LABEL[card.typ]}</span>
        <span class="browse-q">${fmt(card.frage)}</span>
        <i class="dot dot-${st === 'sicher' ? 'safe' : st === 'lernend' ? 'learn' : 'new'}" title="${st}"></i>
      </summary>
      <div class="browse-body">
        <p class="card-quelle">${esc(card.quelle)}</p>
        ${checkLink(card, 'check-link-inline')}
        ${cardBody(card, all, true)}
      </div>
    </details>`;
  }).join('');

  show(`<section class="unit">
    <a class="back" href="#/inhalte">Alle Inhalte</a>
    <header class="page-head">
      <p class="eyebrow">Woche ${unit.woche} · ${unit.kurz} · ${germanDate(unit.datum)}</p>
      <h1>${esc(unit.titel)}</h1>
      <p class="muted">${fmt(unit.ueberblick)}</p>
    </header>
    ${walkTeaser(unit)}
    <div class="action-row">
      <button class="btn btn-primary" data-action="start-unit" data-unit="${unit.id}">Alle ${plural(unit.karten.length, 'Karte', 'Karten')} üben</button>
      ${tasks.length ? `<button class="btn" data-action="start-unit-tasks" data-unit="${unit.id}">Nur die ${plural(tasks.length, 'Aufgabe', 'Aufgaben')}</button>` : ''}
    </div>
    <p class="muted small">Freies Üben verschiebt den Wiederholungsplan nicht. Nur wenn du „Nochmal“ wählst, kommt die Karte früher wieder.</p>
    <div class="browse-list">${list}</div>
  </section>`);
}

// ---------------------------------------------------------------------
//  Vorlesung durchgehen
// ---------------------------------------------------------------------

const PUNKTE_ABSCHNITT = 2;
const walkUi = { unit: null, i: 0, steps: 1 };

function walkProgress(unit) {
  const list = unit.durchgang?.abschnitte;
  if (!list?.length) return null;
  const ok = list.filter((a) => store.walkStatus(a.id) === 'ok').length;
  const unklar = list.filter((a) => store.walkStatus(a.id) === 'unklar').length;
  return { ok, unklar, total: list.length };
}

function walkTeaser(unit) {
  const w = walkProgress(unit);
  if (!w) return '';
  const label = w.ok === w.total ? 'Nochmal durchgehen' : w.ok || w.unklar ? 'Weiter durchgehen' : 'Vorlesung durchgehen';
  return `<a class="panel walk-teaser" href="#/durchgang/${unit.id}">
    <span class="walk-teaser-icon" aria-hidden="true">📖</span>
    <span class="walk-teaser-text"><strong>${label}</strong><span class="muted small">Folie für Folie mit den handschriftlichen Zwischenschritten · ${w.ok} von ${plural(w.total, 'Abschnitt', 'Abschnitten')} verstanden${w.unklar ? `, ${w.unklar} unklar` : ''}</span>
      <span class="streak-bar"><span style="width:${Math.round((w.ok / w.total) * 100)}%"></span></span></span>
    <span class="prep-teaser-go" aria-hidden="true">›</span>
  </a>`;
}

function openWalk(id) {
  const unit = unitById.get(id);
  if (!unit?.durchgang) { location.replace('#/inhalte'); return; }
  if (walkUi.unit !== id) {
    const list = unit.durchgang.abschnitte;
    const first = list.findIndex((a) => store.walkStatus(a.id) !== 'ok');
    Object.assign(walkUi, { unit: id, i: first === -1 ? 0 : first, steps: 1 });
  }
  renderWalk();
}

function walkStepsHtml(a, shown) {
  const steps = (a.notizen || []).slice(0, shown);
  return `<ol class="steps">${steps.map((st) => `<li><div class="step-text">${fmt(st.t)}</div>${st.w ? `<div class="step-why">${fmt(st.w)}</div>` : ''}</li>`).join('')}</ol>`;
}

function renderWalk() {
  const unit = unitById.get(walkUi.unit);
  const list = unit.durchgang.abschnitte;
  const w = walkProgress(unit);
  const chips = list.map((a, i) => {
    const stt = store.walkStatus(a.id);
    return `<button class="live-dot ${stt === 'ok' ? 'is-ok' : stt === 'unklar' ? 'is-unklar' : ''} ${i === walkUi.i ? 'is-current' : ''}" data-action="walk-go" data-i="${i}" aria-label="Abschnitt ${i + 1}: ${esc(a.titel)}${stt === 'ok' ? ', verstanden' : stt === 'unklar' ? ', unklar' : ''}">${i + 1}</button>`;
  }).join('') + `<button class="live-dot walk-end-dot ${walkUi.i >= list.length ? 'is-current' : ''}" data-action="walk-go" data-i="${list.length}" aria-label="Zusammenfassung">✓</button>`;
  const head = `<a class="back" href="#/inhalte/${unit.id}">${unit.kurz}</a>
    <header class="page-head walk-head">
      <p class="eyebrow">Vorlesung durchgehen · ${germanDate(unit.datum)}</p>
      <h1>${esc(unit.titel)}</h1>
      <span class="streak-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${w.total}" aria-valuenow="${w.ok}" aria-label="Verstanden"><span style="width:${Math.round((w.ok / w.total) * 100)}%"></span></span>
      <p class="muted small">${w.ok} von ${plural(w.total, 'Abschnitt', 'Abschnitten')} verstanden${w.unklar ? ` · ${w.unklar} unklar` : ''}</p>
    </header>
    <nav class="live-dots walk-dots" aria-label="Abschnitte">${chips}</nav>`;

  if (walkUi.i >= list.length) {
    const unklar = list.filter((a) => store.walkStatus(a.id) === 'unklar');
    const offen = list.filter((a) => !store.walkStatus(a.id));
    const karten = unit.karten;
    show(`<section class="walk">${head}
      <div class="panel walk-summary">
        <h2>${w.ok === w.total ? '🎉 Alles verstanden!' : 'Zwischenstand'}</h2>
        <p>${w.ok} verstanden · ${unklar.length} unklar · ${offen.length} noch nicht bearbeitet</p>
        ${unklar.length ? `<h3>Noch unklar</h3><ul class="walk-unklar">${unklar.map((a) => `<li><button class="link-btn" data-action="walk-go" data-i="${list.indexOf(a)}">Folie ${esc(a.folien)}: ${esc(a.titel)}</button>${store.walkNote(a.id) ? `<small>${esc(store.walkNote(a.id))}</small>` : ''}</li>`).join('')}</ul>
          <button class="btn" data-action="walk-share">Unklares an Claude schicken</button>
          <p class="muted small">Öffnet das Teilen-Menü mit einer Liste deiner offenen Fragen. Schick sie mir im Chat, dann erkläre ich die Stellen genauer und ergänze die Erklärungen hier.</p>` : ''}
        <div class="action-row">
          <button class="btn btn-primary" data-action="start-unit" data-unit="${unit.id}">Karten dieser Vorlesung üben (${karten.length})</button>
          <a class="btn btn-quiet" href="#/inhalte/${unit.id}">Zur Übersicht</a>
        </div>
      </div>
    </section>`);
    return;
  }

  const a = list[walkUi.i];
  const stt = store.walkStatus(a.id);
  const total = (a.notizen || []).length;
  const shown = stt === 'ok' ? total : Math.min(walkUi.steps, total);
  const allShown = shown >= total;
  const linked = (a.karten || []).map((id) => cardById.get(id)).filter(Boolean);
  show(`<section class="walk">${head}
    <article class="card walk-card">
      <p class="walk-folie">Folie ${esc(a.folien)} · Abschnitt ${walkUi.i + 1} von ${list.length}</p>
      <h2 class="walk-title">${esc(a.titel)}</h2>
      ${a.folie ? `<div class="walk-slide">${fmt(a.folie)}</div>` : ''}
      ${a.plot ? plotSVG(a.plot) : ''}
      ${total ? `<div class="walk-notes">
        <h3><span aria-hidden="true">✍️</span> Aus den Notizen der Vorlesung</h3>
        ${walkStepsHtml(a, shown)}
        ${allShown ? '' : `<div class="step-actions">
          <button class="btn" data-action="walk-step">Nächster Schritt (${shown + 1}/${total})</button>
          <button class="btn btn-quiet" data-action="walk-all">Alle zeigen</button>
        </div>`}
      </div>` : ''}
      ${allShown && a.kern ? `<div class="merke"><span class="merke-label">Das Wichtigste</span>${fmt(a.kern)}</div>` : ''}
      ${allShown && a.check ? `<details class="walk-check"><summary>Kurz selbst prüfen: ${fmt(a.check.frage)}</summary><div class="antwort">${fmt(a.check.antwort)}</div></details>` : ''}
      ${allShown && linked.length ? `<button class="btn btn-quiet walk-cards" data-action="walk-cards">Passende ${plural(linked.length, 'Karte', 'Karten')} üben</button>` : ''}
    </article>
    <div class="walk-status">
      <p class="rating-q">${stt ? 'Dein Stand' : 'Hast du den Abschnitt verstanden?'}</p>
      <div class="prep-status-row walk-status-row">
        <button class="prep-status prep-status-selbst walk-mark ${stt === 'ok' ? 'is-on' : ''}" data-action="walk-mark" data-s="ok" aria-pressed="${stt === 'ok'}">✓ Verstanden</button>
        <button class="prep-status prep-status-hilfe walk-mark ${stt === 'unklar' ? 'is-on' : ''}" data-action="walk-mark" data-s="unklar" aria-pressed="${stt === 'unklar'}">? Noch unklar</button>
      </div>
      ${stt === 'unklar' ? `<label class="prep-note-label">Was genau ist unklar?<textarea class="prep-note" rows="2" data-walknote="${a.id}" placeholder="z. B. Warum fällt hier das x weg?">${esc(store.walkNote(a.id))}</textarea></label>` : ''}
    </div>
    <div class="action-row walk-nav">
      <button class="btn btn-quiet" data-action="walk-prev" ${walkUi.i === 0 ? 'disabled' : ''}>‹ Zurück</button>
      <button class="btn" data-action="walk-next">${walkUi.i + 1 < list.length ? 'Weiter ›' : 'Zusammenfassung ›'}</button>
    </div>
  </section>`);
}

function walkMove(i) {
  const list = unitById.get(walkUi.unit).durchgang.abschnitte;
  walkUi.i = Math.max(0, Math.min(list.length, i));
  walkUi.steps = 1;
  renderWalk();
  window.scrollTo(0, 0);
}

async function shareWalk() {
  const unit = unitById.get(walkUi.unit);
  const unklar = unit.durchgang.abschnitte.filter((a) => store.walkStatus(a.id) === 'unklar');
  const text = `Fragen zu ${unit.kurz} (${unit.titel}), Mathe-Tool:\n${unklar.map((a) => `- Folie ${a.folien}, ${a.titel} (${a.id})${store.walkNote(a.id) ? `: ${store.walkNote(a.id)}` : ''}`).join('\n')}`;
  try {
    if (navigator.share) { await navigator.share({ text, title: 'Fragen zur Vorlesung' }); return; }
  } catch (err) { if (err?.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(text); } catch { /* egal */ }
  window.alert(`Der Text für Claude ist kopiert:\n\n${text}`);
}

// ---------------------------------------------------------------------
//  Übung: Lösungswege zum Aufdecken während der Übung
// ---------------------------------------------------------------------

const prepUi = new Map(); // card_id -> { tips, steps, result, answer }

function prepState(id) {
  if (!prepUi.has(id)) prepUi.set(id, { tips: 0, steps: 0, result: false, answer: false });
  return prepUi.get(id);
}

function prepButton(action, id, label, cls = '') {
  return `<button class="btn ${cls}" data-action="${action}" data-card="${id}">${label}</button>`;
}

const PREP_STATUS = {
  selbst: { label: 'Selbst gelöst', short: 'Gelöst' },
  hilfe: { label: 'Mit Hilfe', short: 'Mit Hilfe' },
  offen: { label: 'Offen / Frage', short: 'Offen' },
};

/** Status und Frage für die Übung, unter jeder Aufgabe. */
function prepSelfHtml(card) {
  const st = store.prepStatus(card.id);
  const chips = Object.entries(PREP_STATUS).map(([key, v]) => `<button class="prep-status prep-status-${key} ${st === key ? 'is-on' : ''}"
      data-action="prep-status" data-card="${card.id}" data-status="${key}" aria-pressed="${st === key}">${v.label}</button>`).join('');
  return `<div class="prep-self">
    <p class="prep-self-label">Deine Vorbereitung</p>
    ${checkLink(card, 'check-link-inline')}
    <div class="prep-status-row">${chips}</div>
    <label class="prep-note-label">Frage für die Übung
      <textarea class="prep-note" rows="2" data-note="${card.id}" placeholder="z. B. Warum wird hier durch 2 geteilt?">${esc(store.prepNote(card.id))}</textarea>
    </label>
  </div>`;
}

function prepCardHtml(card) {
  const ui = prepState(card.id);
  let tag = card.herkunft ? `<span class="prep-tag prep-tag-${card.herkunft}">${HERKUNFT_KURZ[card.herkunft]}</span>` : '';
  if (card.abgleich) tag = `<span class="prep-tag prep-tag-abgleich-${card.abgleich.status}">${ABGLEICH_LABEL[card.abgleich.status]}</span>`;
  let html = `<article class="card prep-card card-${card.typ}" id="prep-${card.id}">
    <header class="card-head"><span class="prep-nr">Aufgabe ${esc(card.nr || '')}</span>${tag}<span class="card-quelle">${esc(card.thema)}</span></header>
    <div class="frage">${fmt(card.frage)}</div>`;
  if (card.plot) html += plotSVG(card.plot);

  if (card.typ === 'verstaendnis') {
    if (ui.answer) {
      html += `<div class="antwort"><p class="prep-answer">${fmt(card.optionen[card.richtig])}</p>${fmt(card.erklaerung)}</div>${abgleichHtml(card)}${originHtml(card)}`;
      html += `<div class="prep-actions">${prepButton('prep-reset', card.id, 'Zuklappen', 'btn-quiet')}</div>`;
    } else {
      html += `<div class="prep-actions">${prepButton('prep-answer', card.id, 'Antwort zeigen', 'btn-primary')}</div>`;
    }
    return `${html}${prepSelfHtml(card)}</article>`;
  }

  const tips = card.tipps || [];
  const total = (card.schritte || []).length;
  const done = ui.steps >= total;
  html += tipsHtml(card, ui.tips);
  if (ui.steps > 0) html += `<div class="solution"><h3>Lösungsweg</h3>${stepsHtml(card, ui.steps)}</div>`;
  if (done) html += solutionEndHtml(card);
  else if (ui.result) html += resultHtml(card);

  const buttons = [];
  if (!done) {
    if (ui.tips < tips.length) buttons.push(prepButton('prep-tip', card.id, `Tipp ${ui.tips + 1}/${tips.length}`));
    buttons.push(prepButton('prep-step', card.id, ui.steps === 0 ? 'Ersten Schritt zeigen' : `Nächster Schritt ${ui.steps + 1}/${total}`, 'btn-primary'));
    if (!ui.result) buttons.push(prepButton('prep-result', card.id, 'Nur Ergebnis'));
    buttons.push(prepButton('prep-all', card.id, 'Alles zeigen', 'btn-quiet'));
  }
  if (ui.tips || ui.steps || ui.result) buttons.push(prepButton('prep-reset', card.id, 'Zuklappen', 'btn-quiet'));
  return `${html}<div class="prep-actions">${buttons.join('')}</div>${prepSelfHtml(card)}</article>`;
}

function prepChanged(id, scrollToEnd) {
  if (currentRoute().name === 'live') liveRefresh(scrollToEnd);
  else rerenderPrepCard(id);
}

function rerenderPrepCard(id) {
  const el = document.getElementById(`prep-${id}`);
  const card = cardById.get(id);
  if (!el || !card) return;
  el.outerHTML = prepCardHtml(card);
  typeset(document.getElementById(`prep-${id}`));
}

function prepDates(unit) {
  const today = dateStr();
  return (unit.besprechung || []).map((d) => (d === today ? `${shortDate(d)} (heute)` : shortDate(d))).join(' · ');
}

function prepProgress(unit) {
  const tasks = unit.karten.filter((c) => c.teil);
  const counts = { selbst: 0, hilfe: 0, offen: 0 };
  for (const c of tasks) { const st = store.prepStatus(c.id); if (st) counts[st] += 1; }
  return { total: tasks.length, done: counts.selbst + counts.hilfe + counts.offen, ...counts };
}

function abgleichSummary(unit) {
  const tasks = unit.karten.filter((c) => c.teil);
  const done = tasks.filter((c) => c.abgleich).length;
  if (!tasks.length) return '';
  return done
    ? `<p class="muted small">${done} von ${tasks.length} Aufgaben mit der Übung abgeglichen</p>`
    : '<p class="muted small">Noch nicht mit der Übung abgeglichen. Schick Claude nach der Übung Fotos von Musterlösung und deiner Lösung.</p>';
}

function prepHeadStats(unit) {
  const pr = prepProgress(unit);
  if (!pr.total) return '';
  const pct = Math.round((pr.done / pr.total) * 100);
  return `<div class="prep-progress">
    <div class="prep-progress-top"><strong>${pr.done} von ${pr.total} vorbereitet</strong>
      <span class="muted small">${pr.selbst} gelöst · ${pr.hilfe} mit Hilfe · ${pr.offen} offen</span></div>
    <div class="streak-bar"><span style="width:${pct}%"></span></div>
  </div>`;
}

function renderPrep(id) {
  const unit = unitById.get(id) || nextUebung(dateStr());
  if (!unit) {
    show(`<section><header class="page-head"><p class="eyebrow">${esc(COURSE_NAME)}</p><h1>Übung</h1>
      <p class="muted">Noch keine Übungsaufgaben eingetragen.</p></header></section>`);
    return;
  }
  const next = nextUebung(dateStr());
  const chips = uebungen.map((u) => `<a class="chip chip-link ${u.id === unit.id ? 'is-current' : ''}" href="#/uebung/${u.id}"
      ${u.id === unit.id ? 'aria-current="page"' : ''}>Blatt ${u.nummer}${next && u.id === next.id ? ' · als Nächstes' : ''}</a>`).join('');

  const sections = ['besprechung', 'praesenz'].map((teil) => {
    const tasks = unit.karten.filter((c) => c.teil === teil);
    if (!tasks.length) {
      return teil === 'praesenz'
        ? `<h2>${TEIL_LABEL[teil]}</h2><p class="muted small">Für dieses Blatt sind noch keine Präsenzaufgaben eingetragen.</p>`
        : '';
    }
    return `<h2>${TEIL_LABEL[teil]}</h2><div class="prep-list">${tasks.map(prepCardHtml).join('')}</div>`;
  }).join('');

  show(`<section class="prep">
    <header class="page-head">
      <p class="eyebrow">${esc(COURSE_NAME)}</p>
      <h1>Übung</h1>
      <p class="muted">Vorher: jede Aufgabe selbst rechnen, dann markieren, wie es lief, und Fragen notieren. In der Übung: Live-Modus öffnen und Schritt für Schritt mitgehen.</p>
    </header>
    <nav class="chip-row" aria-label="Übungsblatt wählen">${chips}</nav>
    <div class="panel prep-head">
      <p class="prep-title">Übungsblatt ${unit.nummer}: ${esc(unit.titel)}</p>
      ${unit.besprechung?.length ? `<p class="muted small">Besprechung ${prepDates(unit)}</p>` : ''}
      ${prepHeadStats(unit)}
      ${abgleichSummary(unit)}
      <a class="btn btn-primary btn-wide" href="#/live/${unit.id}">Live-Modus für die Übung</a>
      <p class="muted small">Eine Aufgabe nach der anderen, große Knöpfe, der Bildschirm bleibt an. Gedacht zum Mitrechnen während der Besprechung.</p>
      <p class="muted small">⭐ Belohnung: +${PUNKTE_VORBEREITET} pro Aufgabe, die du vor der Übung markierst, +${PUNKTE_BLATT_VORBEREITET} fürs ganze Blatt. Im Live-Modus zählt mit Mitdenken jeder Schritt als Antwort (Tagesstufe und Türchen), und wer alle Aufgaben Schritt für Schritt durchgeht (nicht mit „Alles“), bekommt +${PUNKTE_UEBUNG_LIVE}.</p>
      <a class="small" href="#/inhalte/${unit.id}">Alle Karten dieses Blatts</a>
    </div>
    ${sections}
  </section>`);
  view.querySelector('.chip-row .is-current')?.scrollIntoView({ inline: 'center', block: 'nearest' });
}

function prepTeaser() {
  const today = dateStr();
  const unit = nextUebung(today);
  if (!unit?.besprechung?.length) return '';
  const date = unit.besprechung.find((d) => d >= today);
  if (!date || daysBetween(today, date) > 7) return '';
  const pr = prepProgress(unit);
  const diff = daysBetween(today, date);
  const when = diff === 0 ? 'heute' : diff === 1 ? 'morgen' : shortDate(date);
  return `<a class="panel prep-teaser" href="#/${diff === 0 ? 'live' : 'uebung'}/${unit.id}">
    <span><strong>Übung ${when}</strong><span class="muted"> · Blatt ${unit.nummer}, ${pr.done} von ${plural(pr.total, 'Aufgabe', 'Aufgaben')} vorbereitet${diff === 0 ? ' · Live-Modus öffnen' : ''}</span></span>
    <span class="prep-teaser-go" aria-hidden="true">›</span>
  </a>`;
}

// ---------------------------------------------------------------------
//  Live-Modus: eine Aufgabe nach der anderen, während der Übung
// ---------------------------------------------------------------------

const live = { unit: null, i: 0, lock: null };

// ---------------------------------------------------------------------
//  Belohnungen für die Übung (jede nur einmal, gespeichert in prep.lohn)
// ---------------------------------------------------------------------

const PUNKTE_VORBEREITET = 5; // pro markierter Aufgabe vor der Übung
const PUNKTE_BLATT_VORBEREITET = 20; // alle Besprechungsaufgaben eines Blatts markiert
const PUNKTE_UEBUNG_LIVE = 25; // im Live-Modus alle Aufgaben bis zum Ende

/** Aufgabe vor (oder am Tag) der Übung markiert. */
function lohnVorbereitung(card) {
  const unit = card.unit;
  const last = (unit?.besprechung || []).at(-1);
  if (!last || dateStr() > last) return;
  const msgs = [];
  if (store.setPrepLohn(`vor:${card.id}`)) {
    store.earn(card.klausurthema, PUNKTE_VORBEREITET);
    msgs.push(`📝 +${PUNKTE_VORBEREITET} Punkte fürs Vorbereiten`);
  }
  const tasks = unit.karten.filter((c) => c.teil === 'besprechung');
  if (tasks.length && tasks.every((c) => store.prepStatus(c.id)) && store.setPrepLohn(`blatt:${unit.id}`)) {
    store.earn(null, PUNKTE_BLATT_VORBEREITET);
    msgs.push(`📗 <strong>Blatt ${unit.nummer} vorbereitet!</strong> +${PUNKTE_BLATT_VORBEREITET} Punkte`);
  }
  if (msgs.length) toast(msgs.join('<br>'));
}

/** Mitdenken im Live-Modus: jeder Schritt einmal eine Antwort und ein Punkt. */
function lohnSchritt(card, i) {
  if (!store.setPrepLohn(`schritt:${card.id}#${i}`)) return;
  const before = answersToday();
  store.countAnswer();
  store.earn(card.klausurthema, Math.max(1, Math.round(faktorFor(answersToday()))));
  afterAnswer(before);
}

/** Aufgabe im Live-Modus zu Ende? Wenn alle Aufgaben fertig sind: Bonus. */
function lohnLiveFertig(card) {
  if (currentRoute().name !== 'live') return;
  const ui = prepState(card.id);
  const done = card.typ === 'verstaendnis' ? ui.answer : ui.steps >= (card.schritte || []).length;
  if (!done) return;
  store.setPrepLohn(`fertig:${card.id}`);
  const unit = card.unit;
  if (liveTasks(unit).every((c) => store.prepLohn(`fertig:${c.id}`)) && store.setPrepLohn(`live:${unit.id}`)) {
    store.earn(null, PUNKTE_UEBUNG_LIVE);
    toast(`🎓 <strong>Übung live dabei!</strong> Alle Aufgaben von Blatt ${unit.nummer} durchgegangen · +${PUNKTE_UEBUNG_LIVE} Punkte`);
  }
}

// Mitdenken: vor jedem Rechenschritt erst ein Denkanstoß, dann die Rechnung.
// Gerätebezogene Einstellung (nur Bequemlichkeit), Standard: an.
const MITDENKEN_KEY = 'mathe-tool.live-mitdenken';
function mitdenkenAn() {
  try { return localStorage.getItem(MITDENKEN_KEY) !== 'aus'; } catch { return true; }
}
function setMitdenken(on) {
  try { localStorage.setItem(MITDENKEN_KEY, on ? 'an' : 'aus'); } catch { /* egal */ }
}

/** Denkanstoß für einen Schritt: eigenes Feld denk, sonst die Regel aus „Woher?“. */
function denkHtml(card, i) {
  const s = card.schritte[i];
  const n = card.schritte.length;
  let hint;
  if (s.denk) hint = fmt(s.denk);
  else if (s.q) hint = `<p>Diese Regel hilft:</p>${fmt(s.q)}`;
  else hint = '<p>Überleg kurz, was du als Nächstes rechnen würdest. Dann aufdecken und vergleichen.</p>';
  return `<div class="think" role="status"><span class="think-label">Mitdenken · Schritt ${i + 1} von ${n}</span>
    <p class="think-q">Was kommt jetzt?</p>${hint}</div>`;
}

function liveTasks(unit) {
  return [...unit.karten.filter((c) => c.teil === 'besprechung'), ...unit.karten.filter((c) => c.teil === 'praesenz')];
}

async function keepScreenOn(on) {
  try {
    if (on && !live.lock && navigator.wakeLock && document.visibilityState === 'visible') {
      live.lock = await navigator.wakeLock.request('screen');
      live.lock.addEventListener?.('release', () => { live.lock = null; });
    } else if (!on && live.lock) {
      await live.lock.release();
      live.lock = null;
    }
  } catch { /* nicht unterstützt oder abgelehnt: dann eben ohne */ }
}

function renderLive(id) {
  const unit = unitById.get(id) || nextUebung(dateStr());
  const tasks = unit ? liveTasks(unit) : [];
  if (!tasks.length) { location.replace(`#/uebung/${unit?.id || ''}`); return; }
  if (live.unit !== unit.id) { live.unit = unit.id; live.i = 0; }
  live.i = Math.max(0, Math.min(live.i, tasks.length - 1));
  document.body.classList.add('in-session', 'in-live');
  keepScreenOn(true);

  const card = tasks[live.i];
  const ui = prepState(card.id);
  const total = (card.schritte || []).length;
  const tips = card.tipps || [];
  const isMc = card.typ === 'verstaendnis';
  const done = isMc ? ui.answer : ui.steps >= total;
  const st = store.prepStatus(card.id);
  const note = store.prepNote(card.id);
  const teilLabel = card.teil === 'praesenz' ? 'Präsenzaufgabe' : 'Aufgabe';

  let body = `<div class="frage">${fmt(card.frage)}</div>`;
  if (card.plot) body += plotSVG(card.plot);
  if (st || note) {
    body += `<div class="live-mine">${st ? `<span class="prep-status prep-status-${st} is-on">${PREP_STATUS[st].label}</span>` : ''}
      ${note ? `<p><span class="merke-label">Deine Frage</span>${esc(note)}</p>` : ''}</div>`;
  }
  if (isMc) {
    if (ui.answer) body += `<div class="antwort"><p class="prep-answer">${fmt(card.optionen[card.richtig])}</p>${fmt(card.erklaerung)}</div>${abgleichHtml(card)}`;
  } else {
    body += tipsHtml(card, ui.tips);
    if (ui.steps > 0) body += `<div class="solution"><h3>Lösungsweg · Schritt ${Math.min(ui.steps, total)} von ${total}</h3>${stepsHtml(card, ui.steps)}</div>`;
    if (!done && ui.think) body += denkHtml(card, ui.steps);
    if (done) body += solutionEndHtml(card);
    else if (ui.result) body += resultHtml(card);
  }

  const mitdenken = mitdenkenAn();
  let main;
  if (isMc) {
    main = ui.answer ? '' : prepButton('prep-answer', card.id, 'Antwort zeigen', 'btn-primary live-main');
  } else if (!done) {
    if (mitdenken && ui.think) main = prepButton('live-reveal', card.id, `Schritt ${ui.steps + 1} aufdecken`, 'btn-primary live-main');
    else if (mitdenken) main = prepButton('live-think', card.id, ui.steps === 0 ? 'Mitdenken: erster Schritt' : `Mitdenken: Schritt ${ui.steps + 1}/${total}`, 'btn-primary live-main');
    else main = prepButton('prep-step', card.id, ui.steps === 0 ? 'Ersten Schritt zeigen' : `Nächster Schritt (${ui.steps + 1}/${total})`, 'btn-primary live-main');
  } else {
    main = live.i + 1 < tasks.length ? '<button class="btn btn-primary live-main" data-action="live-next">Nächste Aufgabe ›</button>' : '';
  }
  const extra = [];
  if (!isMc && !done && ui.tips < tips.length) extra.push(prepButton('prep-tip', card.id, `Tipp ${ui.tips + 1}/${tips.length}`));
  if (!isMc && !done && !ui.result) extra.push(prepButton('prep-result', card.id, 'Ergebnis'));
  if (!isMc && !done && mitdenken && !ui.think) extra.push(prepButton('prep-step', card.id, 'Direkt aufdecken'));
  if (!isMc && !done) extra.push(prepButton('prep-all', card.id, 'Alles'));
  if (ui.tips || ui.steps || ui.result || ui.answer) extra.push(prepButton('prep-reset', card.id, 'Zurücksetzen', 'btn-quiet'));

  const dots = tasks.map((t, k) => `<button class="live-dot ${k === live.i ? 'is-current' : ''} ${store.prepStatus(t.id) ? `is-${store.prepStatus(t.id)}` : ''}"
      data-action="live-go" data-i="${k}" aria-label="${esc(t.teil === 'praesenz' ? 'Präsenzaufgabe' : 'Aufgabe')} ${esc(t.nr || '')}">${esc(t.nr || k + 1)}</button>`).join('');

  show(`<section class="live">
    <div class="session-bar">
      <a class="session-close" href="#/uebung/${unit.id}">Beenden</a>
      <span class="live-title">Blatt ${unit.nummer} · ${live.i + 1} / ${tasks.length}</span>
      <span class="session-tier" title="Antworten heute">${stufeFor(answersToday())?.icon || '⚡'} ${answersToday()}</span>
      <button class="live-think-toggle ${mitdenken ? 'is-on' : ''}" data-action="live-mitdenken" aria-pressed="${mitdenken}">Mitdenken ${mitdenken ? 'an' : 'aus'}</button>
    </div>
    <nav class="live-dots" aria-label="Aufgabe wählen">${dots}</nav>
    <article class="card prep-card card-${card.typ}" id="prep-${card.id}">
      <header class="card-head"><span class="prep-nr">${teilLabel} ${esc(card.nr || '')}</span>
        ${card.herkunft ? `<span class="prep-tag prep-tag-${card.herkunft}">${HERKUNFT_KURZ[card.herkunft]}</span>` : ''}
        <span class="card-quelle">${esc(card.thema)}</span></header>
      ${body}
    </article>
    <div class="live-bar">
      ${extra.length ? `<div class="live-extra">${extra.join('')}</div>` : ''}
      ${main}
      <div class="live-nav">
        <button class="btn btn-quiet" data-action="live-prev" ${live.i === 0 ? 'disabled' : ''}>‹ Vorige</button>
        <button class="btn btn-quiet" data-action="live-next" ${live.i + 1 >= tasks.length ? 'disabled' : ''}>Nächste ›</button>
      </div>
    </div>
  </section>`);
}

function liveRefresh(scrollToEnd) {
  const y = window.scrollY;
  renderLive(live.unit);
  if (scrollToEnd) {
    const steps = view.querySelectorAll('.steps li, .result, .tip, .think');
    steps[steps.length - 1]?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  } else window.scrollTo(0, y);
}

// ---------------------------------------------------------------------
//  Eigene Lösung prüfen: Foto der handschriftlichen Rechnung und
//  Schritt-für-Schritt-Vergleich mit dem Lösungsweg
// ---------------------------------------------------------------------

const MARKS = {
  gleich: { label: 'Wie hier', icon: '✓' },
  anders: { label: 'Anders, aber richtig', icon: '≈' },
  fehlt: { label: 'Fehlt / falsch', icon: '✗' },
};
let check = null; // { id, phase: 'foto' | 'vergleich' | 'fertig', marks: {}, result, photos: [], urls: [], rated }

function checkLink(card, cls = 'btn btn-quiet') {
  return card.typ === 'aufgabe' ? `<a class="${cls} check-link" href="#/pruefen/${card.id}">Eigene Lösung prüfen</a>` : '';
}

async function loadCheckPhotos() {
  const list = await photos.photosFor(check.id);
  check.urls.forEach((u) => URL.revokeObjectURL(u));
  check.photos = list;
  check.urls = list.map((e) => URL.createObjectURL(e.blob));
}

async function openCheck(id) {
  if (check?.id !== id) check = { id, phase: 'foto', marks: {}, result: null, photos: [], urls: [], rated: false };
  renderCheck();
  await loadCheckPhotos();
  if (currentRoute().name === 'pruefen' && check.id === id) {
    if (check.photos.length && check.phase === 'foto') check.phase = 'vergleich';
    renderCheck();
  }
}

function checkSummary(card) {
  const steps = card.schritte || [];
  const counts = { gleich: 0, anders: 0, fehlt: 0, offen: 0 };
  steps.forEach((_, i) => { counts[check.marks[i] || 'offen'] += 1; });
  return { ...counts, total: steps.length };
}

function checkPhotosHtml() {
  if (!check.photos.length) return '<p class="muted small">Noch kein Foto. Es bleibt nur auf diesem Gerät gespeichert.</p>';
  return `<div class="check-photos">${check.photos.map((p, i) => `<figure class="check-photo">
      <button class="check-photo-open" data-action="check-zoom" data-i="${i}" aria-label="Foto ${i + 1} groß anzeigen"><img src="${check.urls[i]}" alt="Foto deiner Lösung, Seite ${i + 1}"></button>
      <button class="check-photo-del" data-action="check-del" data-id="${p.id}" aria-label="Foto ${i + 1} löschen">✕</button>
    </figure>`).join('')}</div>`;
}

function checkHistoryHtml(card) {
  const list = store.checksFor(card.id);
  const fb = card.rueckmeldung || [];
  let html = '';
  if (list.length) {
    html += `<h2>Bisherige Kontrollen</h2><ul class="check-history">${list.slice().reverse().map((c) => `<li>
      <span class="check-badge check-badge-${c.result === 'richtig' ? 'ok' : 'bad'}">${c.result === 'richtig' ? 'Ergebnis richtig' : 'Ergebnis falsch'}</span>
      <span>${shortDate(c.d)} · ${c.gleich + c.anders} von ${c.of} Schritten${c.fehlt ? `, ${c.fehlt} fehlten` : ''}</span></li>`).join('')}</ul>`;
  }
  if (fb.length) {
    html += `<h2>Rückmeldung von Claude</h2>${fb.map((f) => `<div class="abgleich abgleich-ergaenzt"><span class="abgleich-label">Deine Lösung · ${shortDate(f.datum)}</span>${fmt(f.text)}</div>`).join('')}`;
  }
  return html;
}

function renderCheck() {
  const card = cardById.get(check.id);
  if (!card || card.typ !== 'aufgabe') { location.replace('#/inhalte'); return; }
  const unit = card.unit;
  const title = card.teil ? `${unit.kurz}, ${card.teil === 'praesenz' ? 'Präsenzaufgabe' : 'Aufgabe'} ${card.nr}` : `${unit.kurz} · ${card.quelle}`;
  const steps = card.schritte || [];
  const sum = checkSummary(card);
  let body = '';

  // 1) Aufgabe und Foto
  body += `<section class="panel check-step">
    <p class="check-step-label">1 · Selbst rechnen</p>
    <p class="muted small">Rechne die Aufgabe vollständig auf Papier, wie in der Klausur: jeden Schritt aufschreiben.</p>
  </section>
  <section class="panel check-step">
    <p class="check-step-label">2 · Foto deiner Lösung</p>
    ${checkPhotosHtml()}
    <label class="btn btn-wide check-add">
      <input type="file" accept="image/*" data-action="check-file" hidden multiple>
      ${check.photos.length ? 'Weitere Seite hinzufügen' : 'Foto aufnehmen oder auswählen'}
    </label>
    ${check.phase === 'foto' ? `<div class="action-row">
      <button class="btn btn-primary" data-action="check-start" ${check.photos.length ? '' : 'disabled'}>Vergleichen</button>
      <button class="btn btn-quiet" data-action="check-start">Ohne Foto vergleichen</button>
    </div>` : ''}
  </section>`;

  // 2) Vergleich
  if (check.phase !== 'foto') {
    body += `<section class="panel check-step">
      <p class="check-step-label">3 · Schritt für Schritt vergleichen</p>
      <p class="muted small">Tippe bei jedem Schritt an, ob er bei dir genauso, anders (aber richtig) oder gar nicht bzw. falsch vorkommt. Mit dem Foto oben kannst du jederzeit nachsehen.</p>
      <ol class="steps check-steps">${steps.map((st, i) => {
        const m = check.marks[i];
        const btns = Object.entries(MARKS).map(([k, v]) => `<button class="check-mark check-mark-${k} ${m === k ? 'is-on' : ''}" data-action="check-mark" data-i="${i}" data-m="${k}" aria-pressed="${m === k}" ${check.phase === 'fertig' ? 'disabled' : ''}><span aria-hidden="true">${v.icon}</span> ${v.label}</button>`).join('');
        return `<li class="${m ? `is-${m}` : ''}"><div class="step-text">${fmt(st.t)}</div>${st.w ? `<div class="step-why">${fmt(st.w)}</div>` : ''}${st.q ? `<div class="step-source"><span class="step-source-label">Woher?</span>${fmt(st.q)}</div>` : ''}
          <div class="check-marks">${btns}</div></li>`;
      }).join('')}</ol>
      ${resultHtml(card)}
      <p class="check-q">Stimmt dein Endergebnis?</p>
      <div class="check-marks">
        <button class="check-mark check-mark-gleich ${check.result === 'richtig' ? 'is-on' : ''}" data-action="check-result" data-r="richtig" ${check.phase === 'fertig' ? 'disabled' : ''}>✓ Ja</button>
        <button class="check-mark check-mark-fehlt ${check.result === 'falsch' ? 'is-on' : ''}" data-action="check-result" data-r="falsch" ${check.phase === 'fertig' ? 'disabled' : ''}>✗ Nein</button>
      </div>
      ${card.fehler?.length ? `<div class="pitfalls"><h3>Typische Fehler, nach denen du schauen kannst</h3><ul>${card.fehler.map((f) => `<li>${fmt(f)}</li>`).join('')}</ul></div>` : ''}
      ${check.phase === 'vergleich' ? `<button class="btn btn-primary btn-wide" data-action="check-finish" ${check.result ? '' : 'disabled'}>Auswerten${sum.offen ? ` (${sum.offen} ${sum.offen === 1 ? 'Schritt' : 'Schritte'} nicht markiert)` : ''}</button>` : ''}
    </section>`;
  }

  // 3) Auswertung
  if (check.phase === 'fertig') {
    const good = check.result === 'richtig';
    const verdict = good && !sum.fehlt ? 'Sehr gut: Ergebnis richtig, kein Schritt fehlt.'
      : good ? `Ergebnis richtig, aber ${plural(sum.fehlt, 'Schritt fehlt', 'Schritte fehlen')} oder ${sum.fehlt === 1 ? 'ist' : 'sind'} falsch. In der Klausur kostet das Punkte.`
        : 'Ergebnis falsch. Schau dir die rot markierten Schritte und die typischen Fehler an.';
    const suggest = good && !sum.fehlt ? GOOD : good ? HARD : AGAIN;
    body += `<section class="panel check-step check-result ${good && !sum.fehlt ? 'is-good' : good ? 'is-mid' : 'is-bad'}">
      <p class="check-step-label">4 · Auswertung</p>
      <p class="check-verdict">${verdict}</p>
      <p class="muted small">${sum.gleich} wie im Lösungsweg · ${sum.anders} anders, aber richtig · ${sum.fehlt} fehlt oder falsch${sum.offen ? ` · ${sum.offen} nicht markiert` : ''}</p>
      ${check.rated ? '<p class="streak-note is-done">Gespeichert. Die Karte ist neu eingeplant.</p>' : `<p class="rating-q">Wie soll die Aufgabe eingeplant werden? (Vorschlag: ${RATING_LABELS[suggest]})</p>${ratingButtons(card).replace(/data-action="rate"/g, 'data-action="check-rate"').replace(`rate-${suggest}"`, `rate-${suggest} is-suggested"`)}`}
      <div class="action-row check-share">
        <button class="btn" data-action="check-share">Für Claude teilen</button>
        <button class="btn btn-quiet" data-action="check-again">Nochmal vergleichen</button>
      </div>
      <p class="muted small">„Für Claude teilen“ öffnet das Teilen-Menü mit deinen Fotos und einem kurzen Text. Schick beides im Chat, dann prüfe ich deine Lösung genauer und trage die Rückmeldung hier ein.</p>
    </section>`;
  }

  show(`<section class="check">
    <button class="back back-btn" data-action="check-back">Zurück</button>
    <header class="page-head">
      <p class="eyebrow">Eigene Lösung prüfen · ${esc(title)}</p>
      <h1 class="check-title">${esc(card.thema)}</h1>
    </header>
    <article class="card card-aufgabe">
      <div class="frage">${fmt(card.frage)}</div>
      ${card.plot ? plotSVG(card.plot) : ''}
    </article>
    ${body}
    ${checkHistoryHtml(card)}
  </section>`);
}

function zoomPhoto(i) {
  const url = check.urls[i];
  if (!url) return;
  const el = document.createElement('div');
  el.className = 'check-zoom';
  el.innerHTML = `<button class="check-zoom-close" aria-label="Schließen">✕</button><div class="check-zoom-inner"><img src="${url}" alt="Foto deiner Lösung"></div>`;
  el.addEventListener('click', (e) => { if (e.target === el || e.target.closest('.check-zoom-close')) el.remove(); });
  document.body.append(el);
}

async function shareForClaude() {
  const card = cardById.get(check.id);
  const sum = checkSummary(card);
  const where = card.teil ? `${card.unit.kurz}, ${card.teil === 'praesenz' ? 'Präsenzaufgabe' : 'Aufgabe'} ${card.nr}` : `${card.unit.kurz}, ${card.quelle}`;
  const text = `Bitte prüfe meine Lösung (Mathe-Tool, ${where}, ID ${card.id}). `
    + `Meine Selbstkontrolle: Ergebnis ${check.result === 'richtig' ? 'richtig' : 'falsch'}, ${sum.gleich} Schritte wie im Lösungsweg, ${sum.anders} anders, ${sum.fehlt} fehlen oder falsch.`;
  const files = check.photos.map((p, i) => new File([p.blob], `${card.id}-seite${i + 1}.jpg`, { type: 'image/jpeg' }));
  try {
    if (navigator.canShare?.({ files }) && files.length) {
      await navigator.share({ files, text, title: 'Meine Lösung' });
      return;
    }
  } catch (err) {
    if (err?.name === 'AbortError') return;
  }
  // Ersatz: Fotos herunterladen und Text kopieren
  files.forEach((f) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(f);
    a.download = f.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  try { await navigator.clipboard.writeText(text); } catch { /* egal */ }
  window.alert(`${files.length ? 'Die Fotos wurden heruntergeladen. ' : ''}Der Text für Claude ist kopiert:\n\n${text}`);
}

// ---------------------------------------------------------------------
//  Methode erkennen (Schnelltraining)
// ---------------------------------------------------------------------

const DRILL_LEN = 10;
const aufgabeById = new Map(AUFGABEN.map((a) => [a.id, a]));
const gruppeById = new Map(GRUPPEN.map((g) => [g.id, g]));
let drill = null;
let drillFilter = 'alle';

function drillPool() {
  return drillFilter === 'alle' ? AUFGABEN : AUFGABEN.filter((a) => a.g === drillFilter);
}

/** Gewichtete Auswahl: oft falsch beantwortete und neue Aufgaben kommen häufiger. */
function pickDrill(pool, n) {
  const stats = store.drillStats();
  const weighted = pool.map((a) => {
    const [right = 0, wrong = 0] = stats[a.id] || [];
    const w = (right + wrong === 0 ? 3 : 1) + 3 * wrong - 0.5 * right;
    return { a, w: Math.max(0.3, w) };
  });
  const out = [];
  while (out.length < n && weighted.length) {
    const total = weighted.reduce((sum, x) => sum + x.w, 0);
    let roll = Math.random() * total;
    const idx = weighted.findIndex((x) => (roll -= x.w) <= 0);
    out.push(weighted.splice(idx === -1 ? weighted.length - 1 : idx, 1)[0].a.id);
  }
  return out;
}

function drillOptions(item) {
  const group = gruppeById.get(item.g);
  const others = group.methoden.filter((m) => m !== item.m && !(item.auch || []).includes(m));
  const pick = shuffled(others.length).slice(0, 3).map((i) => others[i]);
  const all = [item.m, ...pick];
  return shuffled(all.length).map((i) => all[i]);
}

function startDrill(n = DRILL_LEN, mission = false) {
  const ids = pickDrill(drillPool(), n);
  if (!ids.length) return;
  drill = { ids, i: 0, picked: null, options: drillOptions(aufgabeById.get(ids[0])), right: 0, missed: [], start: Date.now(), mission, points: 0 };
  renderDrill();
  window.scrollTo(0, 0);
}

function drillStatsSummary(pool) {
  const stats = store.drillStats();
  let right = 0;
  let total = 0;
  for (const a of pool) {
    const [r = 0, w = 0] = stats[a.id] || [];
    right += r;
    total += r + w;
  }
  return { right, total };
}

function renderDrillStart() {
  document.body.classList.remove('in-session');
  const chips = [{ id: 'alle', titel: 'Alle' }, ...GRUPPEN].map((g) => {
    const n = g.id === 'alle' ? AUFGABEN.length : AUFGABEN.filter((a) => a.g === g.id).length;
    return `<button class="chip ${drillFilter === g.id ? 'is-current' : ''}" data-action="drill-filter" data-g="${g.id}">${esc(g.titel)} <span>${n}</span></button>`;
  }).join('');
  const pool = drillPool();
  const { right, total } = drillStatsSummary(pool);
  const stats = store.drillStats();
  const weak = pool
    .filter((a) => (stats[a.id]?.[1] || 0) > 0)
    .sort((a, b) => stats[b.id][1] - stats[a.id][1])
    .slice(0, 3);
  show(`<section class="drill">
    <a class="back" href="#/">Heute</a>
    <header class="page-head">
      <p class="eyebrow">Schnelltraining</p>
      <h1>Methode erkennen</h1>
      <p class="muted">Du siehst nur die Aufgabe und wählst, wie man sie angeht. Nicht rechnen, nur entscheiden. ${DRILL_LEN} Aufgaben dauern etwa zwei Minuten.</p>
    </header>
    <nav class="chip-row" aria-label="Thema wählen">${chips}</nav>
    <button class="btn btn-primary btn-wide" data-action="drill-start">${Math.min(DRILL_LEN, pool.length)} Aufgaben starten</button>
    ${total ? `<p class="muted small drill-stat">Bisher ${right} von ${total} Antworten richtig (${Math.round((right / total) * 100)} %).</p>` : ''}
    ${weak.length ? `<h2>Schwachstellen</h2><div class="panel"><ul class="weak-list">${weak.map((a) => `<li>${fmt(a.a)}<small>richtig wäre: ${fmt(METHODEN[a.m])}</small></li>`).join('')}</ul></div>` : ''}
  </section>`);
}

function renderDrill() {
  if (!drill) { renderDrillStart(); return; }
  document.body.classList.add('in-session');
  if (drill.i >= drill.ids.length) {
    const secs = Math.round((Date.now() - drill.start) / 1000);
    const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
    const missed = drill.missed.map((id) => aufgabeById.get(id));
    if (drill.mission) {
      show(missionSummary(`Methode erkennen: ${drill.right} von ${drill.ids.length} richtig in ${time} Minuten.`, drill.points));
      return;
    }
    show(`<section class="summary drill-summary">
      <h1>${drill.right} von ${drill.ids.length} richtig</h1>
      <p class="summary-main">in ${time} Minuten</p>
      ${pointsNote(drill.points)}
      ${streakNote()}
      ${missed.length ? `<div class="panel drill-missed"><h2>Noch einmal anschauen</h2><ul class="weak-list">${missed.map((a) => `<li>${fmt(a.a)}<small>${fmt(METHODEN[a.m])}</small></li>`).join('')}</ul></div>`
        : '<p class="muted">Alles richtig erkannt.</p>'}
      <div class="action-row">
        <button class="btn btn-primary" data-action="drill-start">Nochmal ${DRILL_LEN}</button>
        <button class="btn" data-action="drill-exit">Zur Übersicht</button>
      </div>
    </section>`);
    return;
  }
  const item = aufgabeById.get(drill.ids[drill.i]);
  const answered = drill.picked !== null;
  const pct = Math.round((drill.i / drill.ids.length) * 100);
  const options = drill.options.map((m, k) => {
    let cls = 'option';
    if (answered && m === item.m) cls += ' is-right';
    else if (answered && drill.picked === m) cls += ' is-wrong';
    return `<button class="${cls}" data-action="drill-pick" data-m="${m}" ${answered ? 'disabled' : ''}><span class="option-key">${k + 1}</span>${fmt(METHODEN[m])}</button>`;
  }).join('');
  let feedback = '';
  if (answered) {
    feedback = `${drill.picked === item.m ? '<p class="verdict verdict-right">Richtig.</p>' : '<p class="verdict verdict-wrong">Nicht ganz. Die passende Methode ist markiert.</p>'}
      <div class="antwort"><span class="merke-label">Woran erkennt man das?</span>${fmt(item.w)}</div>
      <div class="step-source"><span class="step-source-label">Woher?</span>${fmt(item.q)}</div>`;
  }
  show(`<section class="session drill-run">
    <div class="session-bar">
      <button class="session-close" data-action="drill-exit">Beenden</button>
      <div class="session-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${drill.ids.length}" aria-valuenow="${drill.i}"><span style="width:${pct}%"></span></div>
      <span class="session-count">${drill.i + 1} / ${drill.ids.length}</span>
    </div>
    <article class="card card-verfahren">
      <header class="card-head"><span class="badge badge-verfahren">${esc(item.f || 'Welche Methode passt?')}</span><span class="card-quelle">${esc(gruppeById.get(item.g).titel)}</span></header>
      <div class="frage">${fmt(item.a)}</div>
      <div class="options">${options}</div>
      ${feedback}
    </article>
    <div class="actions">${answered ? `<button class="btn btn-primary btn-wide" data-action="drill-next">${drill.i + 1 < drill.ids.length ? 'Weiter' : 'Auswertung'}</button>` : ''}</div>
  </section>`);
}

function drillTeaser() {
  return `<a class="panel prep-teaser drill-teaser" href="#/methoden">
    <span><strong>Zwischendurch: Methode erkennen</strong><span class="muted"> · ${DRILL_LEN} Aufgaben, ca. 2 Minuten</span></span>
    <span class="prep-teaser-go" aria-hidden="true">›</span>
  </a>`;
}

// ---------------------------------------------------------------------
//  Ansatz finden: Womit fange ich bei dieser Klausuraufgabe an?
// ---------------------------------------------------------------------

const ANSATZ_LEN = 10;
let ansatz = null;
let ansatzFilter = 'alle';

function ansatzPool(filter = ansatzFilter) {
  if (filter === 'alle') return ANSATZ_ITEMS;
  if (filter === 'wackelt') {
    const stand = ansatzStand(ANSATZ_ITEMS, store.drillStats());
    return ANSATZ_ITEMS.filter((x) => !sicher(stand.get(x.a)));
  }
  return imThema(ANSATZ_ITEMS, filter);
}

/** Ansatz-Sicherheit gesamt oder für ein Klausurthema: { wert, ok, total }. */
function ansatzGesamt(themaId = null, stand = ansatzStand(ANSATZ_ITEMS, store.drillStats())) {
  const list = [...stand.values()].filter((s) => !themaId || ansatzById.get(s.id).thema === themaId);
  return { wert: ansatzWert(list), ok: list.filter(sicher).length, total: list.length };
}

/** Eigener Balken der Ansatz-Sicherheit (andere Farbe als die Klausurreife). */
const ansatzMeter = (wert, cls = '') => `<span class="meter ans-meter ${cls}" role="img" aria-label="Ansatz-Sicherheit ${pct(wert)} Prozent"><span style="width:${pct(wert)}%"></span></span>`;

function startAnsatz(filter = ansatzFilter, n = ANSATZ_LEN) {
  const picked = pickAnsatz(ansatzPool(filter), store.drillStats(), n);
  if (!picked.length) return;
  ansatz = { ids: picked.map((x) => x.card.id), i: 0, picked: null, options: ansatzOptions(picked[0]), right: 0, combo: 0, best: 0, missed: [], points: 0, start: Date.now(), neuSicher: [], vorher: ansatzGesamt().wert };
  location.hash = '#/ansatz';
  renderAnsatz();
  window.scrollTo(0, 0);
}

const ansatzName = (id) => fmt(ansatzById.get(id).name);

/** Ansatz-Landkarte: pro Klausurthema die Ansätze mit Ampel. */
function ansatzKarte(stand) {
  return themen.map((t) => {
    const list = ANSAETZE.filter((a) => a.thema === t.id && stand.has(a.id));
    if (!list.length) return '';
    const g = ansatzGesamt(t.id, stand);
    const rows = list.map((a) => {
      const s = stand.get(a.id);
      const st = sicher(s) ? 'ok' : s.total ? 'mid' : 'neu';
      const txt = s.total ? `${s.right}/${s.total}` : 'neu';
      return `<li class="ans-row is-${st}"><span class="ans-dot" aria-hidden="true"></span><span>${fmt(a.name)}</span><small>${txt}</small></li>`;
    }).join('');
    return `<details class="panel ans-thema"><summary><span class="ans-sum"><strong>${esc(t.titel)}</strong><span class="muted small">${g.ok} / ${g.total} sicher</span></span>${ansatzMeter(g.wert, 'meter-thin')}</summary>
      <ul class="ans-list">${rows}</ul><button class="btn btn-small" data-action="ansatz-start" data-g="${t.id}">${esc(t.kurz || t.titel)} üben</button></details>`;
  }).join('');
}

function renderAnsatzStart() {
  document.body.classList.remove('in-session');
  const stats = store.drillStats();
  const stand = ansatzStand(ANSATZ_ITEMS, stats);
  const all = [...stand.values()];
  const { wert, ok } = ansatzGesamt(null, stand);
  const wackelt = ansatzPool('wackelt').length;
  const chips = [{ id: 'alle', titel: 'Alle' }, ...(wackelt ? [{ id: 'wackelt', titel: 'Noch nicht sicher' }] : []), ...themen].map((g) => {
    const n = ansatzPool(g.id).length;
    if (!n) return '';
    return `<button class="chip ${ansatzFilter === g.id ? 'is-current' : ''}" data-action="ansatz-filter" data-g="${g.id}">${esc(g.kurz || g.titel)} <span>${n}</span></button>`;
  }).join('');
  const weak = all.filter((s) => s.wrong > 0 && !sicher(s)).sort((a, b) => b.wrong - a.wrong || a.rate - b.rate).slice(0, 3);
  show(`<section class="drill ansatz">
    <a class="back" href="#/">Heute</a>
    <header class="page-head">
      <p class="eyebrow">Klausurtraining</p>
      <h1>🧭 Ansatz finden</h1>
      <p class="muted">Echte Aufgaben aus Vorlesung und Übung. Du rechnest nicht, sondern entscheidest: <strong>Womit fange ich an?</strong> Danach siehst du, woran man es erkennt, und den ersten Schritt.</p>
    </header>
    <div class="panel ans-head">
      <div class="ready-hero-top"><span class="ready-big ans-num">${pct(wert)}<small>%</small></span>
        <span><strong>Ansatz-Sicherheit</strong><span class="muted small">${ansatzLabel(wert)} · ${ok} von ${all.length} Ansätzen sicher</span></span></div>
      ${ansatzMeter(wert)}
      <p class="muted small">Es zählen deine letzten ${VERLAUF} Antworten pro Ansatz. Sicher heißt: mindestens 3 Antworten, 80 % davon richtig. Dieser Balken ist unabhängig von der Klausurreife. Jede richtige Antwort gibt einen Punkt, in der Baustelle des Tages zwei.</p>
    </div>
    <nav class="chip-row" aria-label="Auswahl">${chips}</nav>
    <button class="btn btn-primary btn-wide" data-action="ansatz-start">${Math.min(ANSATZ_LEN, ansatzPool().length)} Aufgaben starten</button>
    ${weak.length ? `<h2>Hier hakt es noch</h2><div class="panel"><ul class="weak-list">${weak.map((s) => `<li>${ansatzName(s.id)}<small>zuletzt ${s.right} von ${s.total} richtig · ${fmt(ansatzById.get(s.id).erkennen)}</small></li>`).join('')}</ul></div>` : ''}
    <h2>Ansatz-Landkarte</h2>
    <p class="muted small">Grün sitzt, gelb wackelt, grau ist noch neu. Tipp auf ein Thema für die Einzelheiten.</p>
    ${ansatzKarte(stand)}
  </section>`);
}

function renderAnsatz() {
  if (!ansatz) { renderAnsatzStart(); return; }
  document.body.classList.add('in-session');
  if (ansatz.i >= ansatz.ids.length) {
    const secs = Math.round((Date.now() - ansatz.start) / 1000);
    const missed = [...new Set(ansatz.missed)];
    const jetzt = ansatzGesamt();
    show(`<section class="summary drill-summary">
      <h1>${ansatz.right} von ${ansatz.ids.length} Ansätzen richtig</h1>
      <p class="summary-main">in ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')} Minuten · beste Serie ${ansatz.best} 🔥</p>
      <div class="panel ans-head"><p class="ans-delta"><strong>Ansatz-Sicherheit</strong><span>${pct(ansatz.vorher)} % → <b class="ans-num">${pct(jetzt.wert)} %</b></span></p>
        ${ansatzMeter(jetzt.wert)}<p class="muted small">${jetzt.ok} von ${jetzt.total} Ansätzen sicher</p></div>
      ${ansatz.neuSicher.length ? `<div class="panel ans-neu"><strong>🧭 Neu sicher:</strong> ${ansatz.neuSicher.map(ansatzName).join(' · ')}</div>` : ''}
      ${pointsNote(ansatz.points)}
      ${streakNote()}
      ${missed.length ? `<div class="panel drill-missed"><h2>Diese Ansätze nochmal ansehen</h2><ul class="weak-list">${missed.map((id) => `<li>${ansatzName(id)}<small>${fmt(ansatzById.get(id).erkennen)}</small></li>`).join('')}</ul></div>` : '<p class="muted">Alles richtig erkannt. Stark!</p>'}
      <div class="action-row">
        <button class="btn btn-primary" data-action="ansatz-start">Nochmal ${ANSATZ_LEN}</button>
        <button class="btn" data-action="ansatz-exit">Zur Übersicht</button>
      </div>
    </section>`);
    return;
  }
  const item = ANSATZ_ITEM.get(ansatz.ids[ansatz.i]);
  const { card } = item;
  const answered = ansatz.picked !== null;
  const weit = Math.round((ansatz.i / ansatz.ids.length) * 100);
  const options = ansatz.options.map((m, k) => {
    let cls = 'option';
    if (answered && m === item.a) cls += ' is-right';
    else if (answered && ansatz.picked === m) cls += ' is-wrong';
    return `<button class="${cls}" data-action="ansatz-pick" data-m="${m}" ${answered ? 'disabled' : ''}><span class="option-key">${k + 1}</span>${ansatzName(m)}</button>`;
  }).join('');
  let feedback = '';
  if (answered) {
    const a = ansatzById.get(item.a);
    const rezept = card.rezept && cardById.get(card.rezept);
    const first = card.schritte?.[0];
    feedback = `${ansatz.picked === item.a ? `<p class="verdict verdict-right">Richtig.${ansatz.combo >= 3 ? ` 🔥 ${ansatz.combo} in Folge` : ''}</p>` : '<p class="verdict verdict-wrong">Nicht ganz. Der passende Ansatz ist markiert.</p>'}
      <div class="antwort"><span class="merke-label">Woran erkennt man das?</span>${fmt(a.erkennen)}</div>
      ${first ? `<div class="antwort ans-first"><span class="merke-label">So fängst du an</span>${fmt(first.t)}</div>` : ''}
      <div class="step-source"><span class="step-source-label">Woher?</span>${fmt(rezept?.quelle || card.quelle || '')}</div>`;
  }
  const bau = card.klausurthema === baustelleHeute();
  show(`<section class="session drill-run">
    <div class="session-bar">
      <button class="session-close" data-action="ansatz-exit">Beenden</button>
      <div class="session-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${ansatz.ids.length}" aria-valuenow="${ansatz.i}"><span style="width:${weit}%"></span></div>
      <span class="session-count">${ansatz.combo >= 2 ? `🔥${ansatz.combo} · ` : ''}${ansatz.i + 1} / ${ansatz.ids.length}</span>
    </div>
    <article class="card card-aufgabe">
      <header class="card-head"><span class="badge badge-aufgabe">Womit fängst du an?</span><span class="card-quelle">${esc(themaById.get(card.klausurthema)?.titel || '')}${bau ? ' · 🏗️ ×2' : ''}</span></header>
      <div class="frage">${fmt(card.frage)}</div>
      ${card.plot ? plotSVG(card.plot) : ''}
      <div class="options">${options}</div>
      ${feedback}
    </article>
    <div class="actions">${answered ? `<button class="btn btn-primary btn-wide" data-action="ansatz-next">${ansatz.i + 1 < ansatz.ids.length ? 'Weiter' : 'Auswertung'}</button>` : ''}</div>
  </section>`);
}

function ansatzTeaser() {
  const { wert, ok, total } = ansatzGesamt();
  return `<a class="panel ready-teaser ans-teaser" href="#/ansatz">
    <span class="ready-num ans-num">${pct(wert)}<small>%</small></span>
    <span class="ready-text"><strong>🧭 Ansatz-Sicherheit</strong><span class="muted small">${wert ? `${ansatzLabel(wert)} · ${ok} von ${total} sicher` : 'Womit fange ich bei der Aufgabe an?'}</span>${ansatzMeter(wert, 'meter-thin')}</span>
    <span class="prep-teaser-go" aria-hidden="true">›</span>
  </a>`;
}

/** Fortschrittsseite: Ansatz-Sicherheit gesamt und pro Klausurthema. */
function ansatzFortschritt() {
  const stand = ansatzStand(ANSATZ_ITEMS, store.drillStats());
  const { wert, ok, total } = ansatzGesamt(null, stand);
  const rows = themen.map((t) => {
    const g = ansatzGesamt(t.id, stand);
    return g.total ? `<li class="mini-row"><span>${esc(t.titel)}</span>${ansatzMeter(g.wert, 'meter-thin')}<span class="mini-val">${g.wert ? `${pct(g.wert)} %` : '–'}</span></li>` : '';
  }).join('');
  return `<h2>Ansatz-Sicherheit</h2>
    <div class="panel ans-head">
      <div class="ready-hero-top"><span class="ready-big ans-num">${pct(wert)}<small>%</small></span>
        <span><strong>Erkenne ich, womit ich anfange?</strong><span class="muted small">${ansatzLabel(wert)} · ${ok} von ${total} Ansätzen sicher</span></span></div>
      ${ansatzMeter(wert)}
      <ul class="mini-list">${rows}</ul>
      <p class="muted small">Eigener Balken aus „Ansatz finden“, zählt nicht in die Klausurreife.</p>
      <div class="action-row"><a class="btn btn-small" href="#/ansatz">🧭 Ansatz finden</a></div>
    </div>`;
}

// ---------------------------------------------------------------------
//  Lernmodus (Pomodoro) und Atemübungen
// ---------------------------------------------------------------------

const PUNKTE_FOKUS = 3;
const fokusConf = () => ({ ...fokus.DEFAULTS, ...store.settings().fokus });

let audio = null;
/** Muss bei einem Tipp aufgerufen werden, sonst bleibt das Handy stumm (iOS). */
function unlockAudio() {
  try {
    audio ||= new (globalThis.AudioContext || globalThis.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
  } catch { audio = null; }
}

/** Sanfter Gong: zwei Sinustöne, die ausklingen. */
function chime(high = true) {
  if (!audio || !fokusConf().sound) return;
  const now = audio.currentTime;
  (high ? [660, 990] : [523, 784]).forEach((f, i) => {
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.type = 'sine';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, now + i * 0.18);
    g.gain.exponentialRampToValueAtTime(0.25, now + i * 0.18 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.18 + 1.6);
    o.connect(g).connect(audio.destination);
    o.start(now + i * 0.18);
    o.stop(now + i * 0.18 + 1.7);
  });
}

function fokusTeaser() {
  const f = fokus.status(fokusConf());
  const c = fokusConf();
  const live = f.running ? `<span class="muted"> · ${f.phase === 'fokus' ? 'Fokus' : 'Pause'} läuft, noch ${fokus.mmss(f.remaining)}</span>` : `<span class="muted"> · ${c.work} Min. lernen, ${c.brk} Min. Pause</span>`;
  return `<div class="calm-row">
    <a class="panel calm-tile" href="#/fokus"><span class="calm-icon" aria-hidden="true">🍅</span><span><strong>Lernmodus</strong>${live}</span></a>
    <a class="panel calm-tile" href="#/atmen"><span class="calm-icon" aria-hidden="true">🌬️</span><span><strong>Durchatmen</strong><span class="muted"> · 2 Minuten gegen Stress</span></span></a>
  </div>`;
}

function ringSvg(frac, cls = '') {
  const r = 52;
  const len = 2 * Math.PI * r;
  return `<svg class="fokus-ring ${cls}" viewBox="0 0 120 120" aria-hidden="true">
    <circle class="ring-bg" cx="60" cy="60" r="${r}"/>
    <circle class="ring-fg" id="fokus-ring" cx="60" cy="60" r="${r}" stroke-dasharray="${len.toFixed(1)}" stroke-dashoffset="${(len * (1 - frac)).toFixed(1)}" transform="rotate(-90 60 60)"/>
  </svg>`;
}

const PHASE_LABEL = { aus: 'Bereit', bereit: 'Pause vorbei', fokus: 'Fokus', pause: 'Pause' };

function renderFokus() {
  const c = fokusConf();
  const f = fokus.status(c);
  const today = dateStr();
  const blocks = store.partsToday(today).f || 0;
  const frac = f.total ? 1 - f.remaining / f.total : 0;
  const time = f.running ? fokus.mmss(f.remaining) : `${c.work}:00`;
  let controls;
  if (f.paused) {
    controls = '<button class="btn btn-primary" data-action="fokus-resume">Weiter</button><button class="btn btn-quiet" data-action="fokus-stop">Beenden</button>';
  } else if (f.phase === 'fokus') {
    controls = '<button class="btn" data-action="fokus-pause">Anhalten</button><button class="btn btn-quiet" data-action="fokus-skip">Jetzt Pause machen</button>';
  } else if (f.phase === 'pause') {
    controls = '<button class="btn" data-action="fokus-pause">Anhalten</button><button class="btn btn-quiet" data-action="fokus-skip">Pause beenden</button>';
  } else {
    controls = `<button class="btn btn-primary btn-wide" data-action="fokus-start">${f.phase === 'bereit' ? `Nächster Fokusblock (${c.work} Min.)` : `Fokusblock starten (${c.work} Min.)`}</button>`;
  }
  const hint = {
    aus: `${c.work} Minuten konzentriert lernen, danach ${c.brk} Minuten Pause mit Atemübung. Nach ${c.every} Blöcken gibt es eine lange Pause (${c.long} Min.).`,
    bereit: 'Die Pause ist vorbei. Starte den nächsten Block, wenn du bereit bist.',
    fokus: 'Handy weglegen, nur diese App. Ein guter Start ist die Tagesmission.',
    pause: f.long ? 'Lange Pause: Aufstehen, etwas trinken, frische Luft.' : 'Kurz weg vom Lernstoff. Mach die Atemübung oder streck dich.',
  }[f.paused ? f.phase : f.phase];
  const pauseBreath = f.phase === 'pause' && !f.paused;
  show(`<section class="fokus-page">
    <header class="page-head">
      <p class="eyebrow">${esc(COURSE_NAME)}</p>
      <h1>Lernmodus</h1>
    </header>
    <div class="panel fokus-main phase-${f.phase} ${f.paused ? 'is-paused' : ''}">
      <div class="fokus-dial">
        ${ringSvg(frac)}
        <div class="fokus-dial-text"><span class="fokus-phase" id="fokus-phase">${f.paused ? 'Angehalten' : PHASE_LABEL[f.phase]}</span><strong id="fokus-time">${time}</strong><span class="muted small">Block ${f.phase === 'fokus' ? f.block + 1 : Math.max(1, f.block)}</span></div>
      </div>
      <p class="fokus-hint">${hint}</p>
      <div class="action-row fokus-controls">${controls}</div>
      ${f.phase === 'fokus' && !f.paused ? '<div class="action-row"><a class="btn btn-quiet" href="#/">Zur Tagesmission</a><a class="btn btn-quiet" href="#/inhalte">Zu den Inhalten</a></div>' : ''}
      <p class="fokus-today" aria-label="Heute ${blocks} Fokusblöcke">${blocks ? `${'🍅'.repeat(Math.min(blocks, 12))}${blocks > 12 ? ` +${blocks - 12}` : ''} <span class="muted small">heute ${plural(blocks, 'Block', 'Blöcke')}</span>` : '<span class="muted small">Heute noch kein Fokusblock</span>'}</p>
    </div>

    ${pauseBreath ? `<h2>Atemübung für die Pause</h2>${breathBlock(c.breath)}` : ''}

    <details class="panel fokus-settings">
      <summary>Zeiten und Atemübung einstellen</summary>
      <div class="form">
        ${fokusSelect('work', 'Fokusblock', [15, 20, 25, 30, 45, 50], c.work, 'Min.')}
        ${fokusSelect('brk', 'Kurze Pause', [3, 5, 7, 10], c.brk, 'Min.')}
        ${fokusSelect('long', 'Lange Pause', [10, 15, 20, 30], c.long, 'Min.')}
        ${fokusSelect('every', 'Lange Pause nach', [2, 3, 4, 5, 6], c.every, 'Blöcken')}
        <label>Atemübung in der Pause
          <select data-fokus="breath">${Object.entries(MUSTER).map(([k, m]) => `<option value="${k}" ${c.breath === k ? 'selected' : ''}>${m.kurz} (${m.titel})</option>`).join('')}</select>
        </label>
        <label class="check-row"><input type="checkbox" data-fokus="sound" ${c.sound ? 'checked' : ''}> Gong am Ende einer Phase</label>
      </div>
    </details>
    <p class="muted small explain">Für jeden geschafften Fokusblock gibt es ${PUNKTE_FOKUS} Punkte für deine Skyline. Der Timer läuft weiter, auch wenn du in der App andere Seiten öffnest. Ist das Handy gesperrt, ertönt kein Gong. Beim Zurückkommen stimmt die Zeit aber.</p>
  </section>`);
  if (pauseBreath) startBreath(c.breath, 0);
}

function fokusSelect(key, label, values, current, unit) {
  return `<label>${label}<select data-fokus="${key}">${values.map((v) => `<option value="${v}" ${Number(current) === v ? 'selected' : ''}>${v} ${unit}</option>`).join('')}</select></label>`;
}

/** Bei jedem Tick: Phasenwechsel erkennen, zählen, melden; Anzeige auffrischen. */
let lastFokusPhase = null;
function tickFokus() {
  const c = fokusConf();
  const events = fokus.advance(c);
  for (const ev of events) {
    if (ev.type === 'fokus-ende') {
      store.countPart('f');
      store.earn(null, PUNKTE_FOKUS);
      chime(true);
      navigator.vibrate?.([200, 100, 200]);
      toast(`🍅 <strong>Fokusblock geschafft!</strong> +${PUNKTE_FOKUS} Punkte. Jetzt ${fokus.status(c).long ? 'lange ' : ''}Pause: <a href="#/fokus">Atemübung</a>`, 'is-good');
    } else if (ev.type === 'pause-ende') {
      chime(false);
      navigator.vibrate?.(300);
      toast('⏰ <strong>Pause vorbei.</strong> <a href="#/fokus">Nächster Block</a>');
    }
  }
  const f = fokus.status(c);
  const name = currentRoute().name;
  // Schwebende Anzeige auf allen anderen Seiten
  let pill = document.getElementById('fokus-pill');
  const showPill = (f.running || f.phase === 'bereit') && name !== 'fokus';
  if (showPill) {
    if (!pill) {
      pill = document.createElement('a');
      pill.id = 'fokus-pill';
      pill.href = '#/fokus';
      document.body.append(pill);
    }
    pill.className = `fokus-pill phase-${f.phase} ${f.paused ? 'is-paused' : ''}`;
    pill.textContent = f.phase === 'bereit' ? '🍅 Pause vorbei' : `${f.phase === 'fokus' ? '🍅' : '🌬️'} ${f.paused ? 'angehalten ' : ''}${fokus.mmss(f.remaining)}`;
    pill.setAttribute('aria-label', `Lernmodus: ${PHASE_LABEL[f.phase]}${f.running ? `, noch ${fokus.mmss(f.remaining)}` : ''}`);
  } else pill?.remove();
  if (name === 'fokus') {
    const key = `${f.phase}-${f.paused}`;
    if (key !== lastFokusPhase) { lastFokusPhase = key; renderFokus(); return; }
    const t = document.getElementById('fokus-time');
    if (t && f.running) t.textContent = fokus.mmss(f.remaining);
    const ring = document.getElementById('fokus-ring');
    if (ring && f.total) {
      const len = 2 * Math.PI * 52;
      ring.setAttribute('stroke-dashoffset', (len * (f.remaining / f.total)).toFixed(1));
    }
  } else lastFokusPhase = null;
}

// ---- Atemübung ----

let breath = null; // { m, start, dur, timer }

function breathBlock(m) {
  return `<div class="panel breath" id="breath">
    <div class="breath-stage">
      <div class="breath-circle" id="breath-circle"></div>
      <div class="breath-text"><strong id="breath-phase">Bereit</strong><span id="breath-count"></span></div>
    </div>
    <p class="breath-info"><strong>${esc(MUSTER[m].kurz)} (${esc(MUSTER[m].titel)}):</strong> ${esc(MUSTER[m].text)}</p>
    <p class="muted small" id="breath-meta"></p>
  </div>`;
}

function stopBreath() {
  if (breath?.timer) clearInterval(breath.timer);
  breath = null;
}

/** Startet die Animation. dur = Sekunden (0 = bis zum Stoppen). */
function startBreath(m, dur) {
  stopBreath();
  breath = { m, start: Date.now(), dur, last: -1, timer: null };
  const step = () => {
    const circle = document.getElementById('breath-circle');
    if (!circle || !breath) { stopBreath(); return; }
    const ms = Date.now() - breath.start;
    if (breath.dur && ms >= breath.dur * 1000) {
      document.getElementById('breath-phase').textContent = 'Geschafft';
      document.getElementById('breath-count').textContent = '';
      circle.style.transition = 'transform 1.5s ease';
      circle.style.transform = 'scale(0.75)';
      circle.classList.add('is-done');
      const meta = document.getElementById('breath-meta');
      if (meta) meta.textContent = 'Gut gemacht. Spür kurz nach, wie es dir jetzt geht.';
      const row = document.querySelector('.atmen-page .action-row');
      if (row) row.innerHTML = '<button class="btn btn-primary btn-wide" data-action="atmen-start">Nochmal</button>';
      stopBreath();
      navigator.vibrate?.(150);
      return;
    }
    const b = breathAt(m, ms);
    const key = `${b.cycle}-${b.index}`;
    if (key !== breath.last) {
      breath.last = key;
      const target = b.art === 'ein' ? 1 : b.art === 'aus' ? 0.5 : (b.art === 'halten' ? 1 : 0.5);
      const remaining = (1 - b.progress) * b.sec;
      circle.style.transition = `transform ${remaining.toFixed(2)}s ${b.art === 'ein' || b.art === 'aus' ? 'ease-in-out' : 'linear'}`;
      circle.style.transform = `scale(${target})`;
      circle.dataset.art = b.art;
      document.getElementById('breath-phase').textContent = PHASE_TEXT[b.art];
      if (b.cycle > 0 || b.index > 0) navigator.vibrate?.(30);
    }
    document.getElementById('breath-count').textContent = String(b.left);
    const meta = document.getElementById('breath-meta');
    if (meta) meta.textContent = breath.dur ? `Noch ${fokus.mmss(breath.dur * 1000 - ms)} · Atemzug ${b.cycle + 1}` : `Atemzug ${b.cycle + 1}`;
  };
  const circle = document.getElementById('breath-circle');
  if (circle) { circle.style.transition = 'none'; circle.style.transform = 'scale(0.5)'; }
  requestAnimationFrame(() => requestAnimationFrame(step));
  breath.timer = setInterval(step, 200);
}

let atmenMuster = null;
let atmenDauer = 120;

function renderAtmenRunning() {
  breath = { pending: true };
  renderAtmen();
  startBreath(atmenMuster, atmenDauer);
}

function renderAtmen() {
  atmenMuster ||= fokusConf().breath;
  const running = Boolean(breath);
  show(`<section class="atmen-page">
    <a class="back" href="#/">Heute</a>
    <header class="page-head">
      <p class="eyebrow">Gegen Prüfungsstress</p>
      <h1>Durchatmen</h1>
      <p class="muted">Folge dem Kreis: Er wird beim Einatmen größer und beim Ausatmen kleiner. Atme durch die Nase ein und ruhig aus. Schon zwei Minuten senken spürbar die Anspannung, auch direkt vor der Klausur.</p>
    </header>
    <nav class="chip-row" aria-label="Atemmuster">${Object.entries(MUSTER).map(([k, m]) => `<button class="chip ${atmenMuster === k ? 'is-current' : ''}" data-action="atmen-muster" data-m="${k}">${esc(m.kurz)} <span>${esc(m.titel)}</span></button>`).join('')}</nav>
    <nav class="chip-row" aria-label="Dauer">${[1, 2, 3, 5].map((n) => `<button class="chip ${atmenDauer === n * 60 ? 'is-current' : ''}" data-action="atmen-dauer" data-n="${n}">${n} Min.</button>`).join('')}</nav>
    ${breathBlock(atmenMuster)}
    <div class="action-row">
      ${running ? '<button class="btn" id="breath-stop" data-action="atmen-stop">Stopp</button>' : `<button class="btn btn-primary btn-wide" data-action="atmen-start">Atemübung starten (${atmenDauer / 60} Min.)</button>`}
    </div>
    <p class="muted small explain">Wird dir schwindelig, atme einfach normal weiter. Die Übung soll sich angenehm anfühlen, nicht anstrengend.</p>
  </section>`);
}

// ---------------------------------------------------------------------
//  Formelblatt
// ---------------------------------------------------------------------

function renderSheet() {
  const chosen = sheetItems.filter((i) => store.sheetSelected(i)).length;
  const groups = weeks.flatMap((w) => w.einheiten).filter((u) => u.formelblatt?.length).map((u) => `
    <section class="sheet-group ${u.formelblatt.some((i) => store.sheetSelected(i)) ? 'has-on' : ''}">
      <h3>${u.kurz} <span>${esc(u.titel)}</span></h3>
      ${u.formelblatt.map((item) => `<label class="sheet-item ${store.sheetSelected(item) ? 'is-on' : ''}">
        <input type="checkbox" data-action="sheet-toggle" data-id="${item.id}" ${store.sheetSelected(item) ? 'checked' : ''}>
        <span class="sheet-text"><strong>${fmt(item.titel)}</strong>${fmt(item.inhalt)}</span>
      </label>`).join('')}
    </section>`).join('');

  show(`<section class="sheet">
    <header class="page-head">
      <p class="eyebrow">${esc(COURSE_NAME)}</p>
      <h1>Formelblatt</h1>
      <p class="muted">In der Klausur ist ein beidseitig beschriebenes A4-Blatt erlaubt. Hier sammelst du, was draufkommt. Mit jeder neuen Woche kommen Vorschläge dazu.</p>
    </header>
    <div class="action-row sheet-tools">
      <span class="chip">${chosen} von ${sheetItems.length} ausgewählt</span>
      <button class="btn" data-action="print">Auswahl drucken</button>
    </div>
    ${groups}
  </section>`);
}

// ---------------------------------------------------------------------
//  Einstellungen
// ---------------------------------------------------------------------

let authMode = 'login'; // 'login' | 'signup' | 'reset'

function authNotice(s) {
  return s.notice ? `<p class="auth-notice" role="status">${esc(s.notice)}</p>` : '';
}

function syncBlock() {
  const s = sync.status();
  if (!s.configured) {
    return `<p>Noch nicht eingerichtet. Dein Lernstand wird im Moment nur in diesem Browser gespeichert.</p>
      <p class="muted small">Sobald die Supabase-Zugangsdaten in <code>config.js</code> stehen, kannst du dich hier anmelden. Der Lernstand ist dann auf allen Geräten gleich.</p>`;
  }
  const err = `<p class="form-error" id="login-error" role="alert">${esc(s.lastError)}</p>`;
  if (!s.signedIn && authMode === 'signup') {
    return `${authNotice(s)}<form class="login" data-form="signup">
        <p class="form-title">Neues Konto</p>
        <label>E-Mail<input type="email" name="email" autocomplete="email" required></label>
        <label>Passwort <span class="muted small">(mindestens 8 Zeichen)</span><input type="password" name="password" autocomplete="new-password" minlength="8" required></label>
        <label>Passwort wiederholen<input type="password" name="password2" autocomplete="new-password" minlength="8" required></label>
        <button class="btn btn-primary" type="submit">Konto erstellen</button>
        ${err}
      </form>
      <p class="muted small">Du bekommst eine E-Mail mit einem Link zur Bestätigung. Danach meldest du dich hier an. Dein Lernstand ist nur für dich sichtbar. Was du schon ohne Konto gelernt hast, wird übernommen.</p>
      <button class="link-btn" data-action="auth-mode" data-mode="login">Ich habe schon ein Konto</button>`;
  }
  if (!s.signedIn && authMode === 'reset') {
    return `${authNotice(s)}<form class="login" data-form="reset">
        <p class="form-title">Passwort vergessen</p>
        <label>E-Mail<input type="email" name="email" autocomplete="email" required></label>
        <button class="btn btn-primary" type="submit">Link zum Zurücksetzen schicken</button>
        ${err}
      </form>
      <button class="link-btn" data-action="auth-mode" data-mode="login">Zurück zur Anmeldung</button>`;
  }
  if (!s.signedIn) {
    return `${authNotice(s)}<form class="login" data-form="login">
        <label>E-Mail<input type="email" name="email" autocomplete="username" required></label>
        <label>Passwort<input type="password" name="password" autocomplete="current-password" required></label>
        <button class="btn btn-primary" type="submit">Anmelden</button>
        ${err}
      </form>
      <div class="auth-links">
        <button class="link-btn" data-action="auth-mode" data-mode="signup">Noch kein Konto? Registrieren</button>
        <button class="link-btn" data-action="auth-mode" data-mode="reset">Passwort vergessen?</button>
      </div>
      <p class="muted small">Ohne Anmeldung bleibt dein Lernstand nur in diesem Browser. Mit Konto ist er gesichert und auf allen Geräten gleich.</p>`;
  }
  if (s.recovery) {
    return `${authNotice(s)}<form class="login" data-form="newpw">
        <p class="form-title">Neues Passwort für ${esc(s.email)}</p>
        <label>Neues Passwort <span class="muted small">(mindestens 8 Zeichen)</span><input type="password" name="password" autocomplete="new-password" minlength="8" required></label>
        <label>Wiederholen<input type="password" name="password2" autocomplete="new-password" minlength="8" required></label>
        <button class="btn btn-primary" type="submit">Passwort speichern</button>
        ${err}
      </form>`;
  }
  const state = s.phase === 'syncing' ? 'Abgleich läuft …'
    : s.phase === 'error' ? `Fehler: ${esc(s.lastError)}`
      : s.lastSync ? `Zuletzt abgeglichen um ${s.lastSync.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr`
        : 'Angemeldet';
  return `${authNotice(s)}<p>Angemeldet als <strong>${esc(s.email)}</strong></p>
    <p class="muted small ${s.phase === 'error' ? 'form-error' : ''}">${state}${store.hasUnsynced() && s.phase !== 'syncing' ? ' · Es gibt noch nicht hochgeladene Änderungen.' : ''}</p>
    <div class="action-row">
      <button class="btn" data-action="sync-now">Jetzt abgleichen</button>
      <button class="btn btn-quiet" data-action="sign-out">Abmelden</button>
    </div>`;
}

function renderSettings() {
  const s = store.settings();
  show(`<section class="settings">
    <header class="page-head">
      <p class="eyebrow">${esc(COURSE_NAME)}</p>
      <h1>Einstellungen</h1>
    </header>

    <h2>Konto und Abgleich</h2>
    <div class="panel" id="sync-block">${syncBlock()}</div>

    <h2>Klausur und Lernpensum</h2>
    <div class="panel form">
      <label>Klausurtermin
        <input type="date" data-setting="examDate" value="${esc(s.examDate)}">
      </label>
      <label>Ziel: alles sicher bis
        <input type="date" data-setting="zielDatum" value="${esc(s.zielDatum || ZIEL_STANDARD)}">
      </label>
      <label class="plan-auto"><input type="checkbox" data-setting="autoPlan" ${s.autoPlan ? 'checked' : ''}> <span><strong>Neue Karten pro Tag automatisch</strong><span class="muted small">passend zum Ziel und zu deinen Lerntagen pro Woche (<a href="#/plan">Lernplan</a>)</span></span></label>
      ${s.autoPlan
        ? `<p class="muted small">Heute gelten automatisch ${newPerDayNow()} neue Karten.</p>`
        : `<label>Neue Karten pro Tag
        <input type="number" inputmode="numeric" min="0" max="100" data-setting="newPerDay" value="${Number(s.newPerDay)}">
      </label>
      <p class="muted small"><a href="#/plan">Lernplan</a>: Wie viele neue Karten pro Tag brauchst du für dein Ziel?</p>`}
      <p class="muted small">Fällige Wiederholungen kommen immer alle dran. Das Limit gilt nur für Karten, die du zum ersten Mal siehst.</p>
      <label>Tagesziel für die Lernserie
        <input type="number" inputmode="numeric" min="1" max="200" data-setting="dailyGoal" value="${Number(s.dailyGoal || DEFAULT_GOAL)}">
      </label>
      <p class="muted small">Ein Tag zählt für die Serie, wenn du die Tagesmission schaffst oder so viele Fragen beantwortest. Es zählen alle beantworteten Karten und Antworten bei „Methode erkennen“. Eine Änderung gilt auch für die zurückliegenden Tage.</p>
      <label>Wochenziel (Lerntage pro Woche, auch für den Lernplan)
        <input type="number" inputmode="numeric" min="1" max="7" data-setting="weekGoal" value="${Number(s.weekGoal || DEFAULT_WEEK_GOAL)}">
      </label>
      <p class="muted small">Pro Woche überbrückt ein Joker automatisch einen verpassten Tag, damit die Serie nicht reißt.</p>
    </div>

    <h2>Daten</h2>
    <div class="panel">
      <p class="muted small">Setzt alle Karten auf „neu“ zurück und löscht Einstellungen und Formelblatt-Auswahl${sync.status().signedIn ? ', auch in der Datenbank' : ''}.</p>
      <button class="btn btn-danger" data-action="reset">Lernstand zurücksetzen</button>
    </div>
  </section>`);
}

// ---------------------------------------------------------------------
//  Navigation
// ---------------------------------------------------------------------

function currentRoute() {
  const [name = '', arg = ''] = location.hash.replace(/^#\/?/, '').split('/');
  return { name, arg };
}

/** Kommt die Seite aus einem Link in einer Bestätigungs- oder Passwort-E-Mail? */
const AUTH_HASH = /(^|[#&])(access_token|error_description|error_code)=/;

function route() {
  if (AUTH_HASH.test(location.hash)) {
    // Beim Start liest Supabase den Link gleich aus (siehe unten). Läuft die App schon, bringt er nichts mehr.
    if (sync.status().ready) history.replaceState(null, '', `${location.pathname}#/einstellungen`);
    renderSettings();
    return;
  }
  const { name, arg } = currentRoute();
  document.body.classList.remove('in-session', 'in-live');
  if (name !== 'atmen' && name !== 'fokus') stopBreath();
  if (name !== 'live') keepScreenOn(false);
  document.querySelectorAll('.tabs a').forEach((a) => {
    const target = a.getAttribute('href').replace(/^#\/?/, '');
    a.classList.toggle('is-active', target === name);
    if (target === name) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });

  if (name === 'lernen') {
    if (session) renderSession();
    else location.replace('#/');
    return;
  }
  session = null;
  if (name === 'inhalte' && arg) renderUnit(arg);
  else if (name === 'inhalte') renderContents();
  else if (name === 'uebung') renderPrep(arg);
  else if (name === 'live') renderLive(arg);
  else if (name === 'pruefen') openCheck(arg);
  else if (name === 'methoden') renderDrill();
  else if (name === 'ansatz') renderAnsatz();
  else if (name === 'fortschritt') renderProgress();
  else if (name === 'skyline') renderSkyline();
  else if (name === 'fokus') renderFokus();
  else if (name === 'durchgang') openWalk(arg);
  else if (name === 'atmen') renderAtmen();
  else if (name === 'formelblatt') renderSheet();
  else if (name === 'einstellungen') renderSettings();
  else if (name === 'plan') renderPlan();
  else if (name === 'pauken') renderPauken(arg);
  else renderHome();
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------------
//  Klicks und Eingaben
// ---------------------------------------------------------------------

const actions = {
  'start-today': () => {
    const plan = todayPlan();
    startSession([...plan.due, ...plan.fresh], 'heute', 'Heute');
  },
  'start-extra': () => {
    const fresh = cards.filter((c) => isNew(store.cardState(c.id))).slice(0, 25);
    startSession(fresh, 'heute', 'Neue Karten');
  },
  'mission-go': () => {
    const next = missionState().steps.find((x) => !x.done);
    if (next) startMissionPart(next.id);
  },
  'mission-part': (el) => startMissionPart(el.dataset.part),
  'walk-go': (el) => walkMove(Number(el.dataset.i)),
  'walk-prev': () => walkMove(walkUi.i - 1),
  'walk-next': () => walkMove(walkUi.i + 1),
  'walk-step': () => { walkUi.steps += 1; const y = window.scrollY; renderWalk(); window.scrollTo(0, y); },
  'walk-all': () => { walkUi.steps = Infinity; const y = window.scrollY; renderWalk(); window.scrollTo(0, y); },
  'walk-mark': (el) => {
    const a = unitById.get(walkUi.unit).durchgang.abschnitte[walkUi.i];
    const now = store.walkStatus(a.id);
    const next = now === el.dataset.s ? '' : el.dataset.s;
    const first = store.setWalkStatus(a.id, next);
    if (first) {
      store.earn(a.klausurthema, PUNKTE_ABSCHNITT);
      toast(`📖 Verstanden · +${PUNKTE_ABSCHNITT} Punkte`);
    }
    if (next === 'ok') walkMove(walkUi.i + 1);
    else { const y = window.scrollY; renderWalk(); window.scrollTo(0, y); document.querySelector('[data-walknote]')?.focus(); }
  },
  'walk-cards': () => {
    const a = unitById.get(walkUi.unit).durchgang.abschnitte[walkUi.i];
    startSession(a.karten.map((id) => cardById.get(id)).filter(Boolean), 'durchgang', a.titel);
  },
  'walk-share': () => shareWalk(),
  'fokus-start': () => { unlockAudio(); fokus.startFocus(fokusConf(), dateStr()); tickFokus(); },
  'fokus-pause': () => { fokus.pause(); tickFokus(); },
  'fokus-resume': () => { unlockAudio(); fokus.resume(); tickFokus(); },
  'fokus-skip': () => { fokus.skip(fokusConf()); tickFokus(); },
  'fokus-stop': () => { fokus.stop(); tickFokus(); renderFokus(); },
  'atmen-muster': (el) => { stopBreath(); atmenMuster = el.dataset.m; renderAtmen(); },
  'atmen-dauer': (el) => { stopBreath(); atmenDauer = Number(el.dataset.n) * 60; renderAtmen(); },
  'atmen-start': () => {
    renderAtmenRunning();
  },
  'atmen-stop': () => { stopBreath(); renderAtmen(); },
  'sky-buy': (el) => {
    const item = SHOP.find((x) => x.id === el.dataset.id);
    const pts = pointsSummary();
    if (!item || store.shop()[item.id] || pts.balance < item.preis) return;
    if (item.braucht && !store.shop()[item.braucht]) return;
    if (item.minReif && readiness(themen.flatMap((t) => t.karten), stateOf, dateStr()) < item.minReif) return;
    store.buy(item.id);
    const y = window.scrollY;
    renderSkyline();
    window.scrollTo(0, y);
    toast(`${item.icon} <strong>${esc(item.titel)}</strong> gebaut!`);
    document.querySelector('.sky-scene')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  },
  'fest-zu': () => { document.querySelector('.fest')?.remove(); },
  'bau-waehlen': (el) => {
    store.setSettings({ baustelle: { d: dateStr(), id: el.dataset.thema } });
    renderPauken(el.dataset.thema);
    toast(`🏗️ <strong>${esc(themaById.get(el.dataset.thema)?.titel || '')}</strong> ist heute deine Baustelle: Punkte ×${BAU_BONUS}`);
  },
  'sky-ausbau': (el) => {
    const t = skylineTowers().find((x) => x.id === el.dataset.thema);
    if (!t || t.floors === 0) return;
    const next = AUSBAU.find((a) => a.n === ausbauStufe(skylineItems(), t.id) + 1);
    if (!next || pointsSummary().balance < next.preis || (next.minReif && t.ready < next.minReif)) return;
    store.buy(ausbauId(t.id, next.n));
    const y = window.scrollY;
    renderSkyline();
    window.scrollTo(0, y);
    toast(`🏗️ <strong>${esc(t.titel)}</strong>: ${esc(next.titel)} gebaut!`);
    document.querySelector('.sky-scene')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  },
  'start-thema': (el) => {
    const t = themaById.get(el.dataset.thema);
    const today = dateStr();
    const order = (c) => {
      const st = stateOf(c.id);
      if (isDue(st, today)) return 0;
      if (stage(st) === 'lernend') return 1;
      if (isNew(st)) return 2;
      return 3;
    };
    const list = [...t.karten].sort((a, b) => order(a) - order(b) || cardReadiness(stateOf(a.id), today) - cardReadiness(stateOf(b.id), today)).slice(0, 15);
    startSession(list, 'thema', t.titel);
  },
  'plan-apply': (el) => {
    store.setSettings({ newPerDay: Number(el.dataset.n) });
    toast(`📅 ${el.dataset.n} neue Karten pro Tag eingestellt`);
    renderPlan();
  },
  'runde-weiter': () => { session.pause = false; renderSession(); window.scrollTo(0, 0); },
  'plan-ziel': (el) => { store.setSettings({ zielDatum: el.dataset.d }); renderPlan(); },
  'plan-tage': (el) => { store.setSettings({ weekGoal: Number(el.dataset.n) }); renderPlan(); },
  'pauken-start': (el) => {
    const t = themaById.get(el.dataset.thema);
    if (t) startPauken(t, el.dataset.n, el.dataset.only === 'aufgaben');
  },
  'start-weak': () => {
    const weak = cards.filter((c) => (store.cardState(c.id)?.lapses || 0) > 0);
    startSession(weak, 'schwachstellen', 'Schwachstellen');
  },
  'start-unit': (el) => {
    const unit = unitById.get(el.dataset.unit);
    startSession(unit.karten, 'einheit', unit.kurz);
  },
  'start-unit-tasks': (el) => {
    const unit = unitById.get(el.dataset.unit);
    startSession(unit.karten.filter((c) => c.typ === 'aufgabe'), 'einheit', unit.kurz);
  },
  reveal: () => { session.ui.revealed = true; renderSession(); },
  tip: () => { session.ui.tips += 1; renderSession(); },
  step: () => { session.ui.steps += 1; renderSession(); },
  'steps-all': () => { session.ui.steps = Infinity; renderSession(); },
  pick: (el) => {
    if (session.ui.picked !== null) return;
    session.ui.picked = Number(el.dataset.i);
    renderSession();
  },
  rate: (el) => rateCurrent(Number(el.dataset.r)),
  'check-back': () => { if (history.length > 1) history.back(); else location.hash = `#/inhalte/${cardById.get(check.id).unit.id}`; },
  'check-start': () => { check.phase = 'vergleich'; renderCheck(); document.querySelector('.check-steps')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); },
  'check-mark': (el) => {
    const i = Number(el.dataset.i);
    check.marks[i] = check.marks[i] === el.dataset.m ? undefined : el.dataset.m;
    const y = window.scrollY; renderCheck(); window.scrollTo(0, y);
  },
  'check-result': (el) => { check.result = el.dataset.r; const y = window.scrollY; renderCheck(); window.scrollTo(0, y); },
  'check-finish': () => {
    const card = cardById.get(check.id);
    const sum = checkSummary(card);
    store.addCheck(card.id, { d: dateStr(), gleich: sum.gleich, anders: sum.anders, fehlt: sum.fehlt, of: sum.total, result: check.result });
    store.earn(card.klausurthema, 5);
    check.phase = 'fertig';
    renderCheck();
    document.querySelector('.check-result')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  },
  'check-rate': (el) => {
    store.rate(check.id, Number(el.dataset.r), 'selbstkontrolle');
    store.countPart('a');
    store.earn(cardById.get(check.id).klausurthema, Number(el.dataset.r) === AGAIN ? 1 : 3);
    check.rated = true;
    const y = window.scrollY; renderCheck(); window.scrollTo(0, y);
  },
  'check-again': () => { Object.assign(check, { phase: 'vergleich', marks: {}, result: null, rated: false }); renderCheck(); },
  'check-share': () => shareForClaude(),
  'check-zoom': (el) => zoomPhoto(Number(el.dataset.i)),
  'check-del': async (el) => {
    if (!window.confirm('Dieses Foto löschen?')) return;
    await photos.deletePhoto(el.dataset.id);
    await loadCheckPhotos();
    renderCheck();
  },
  'ansatz-filter': (el) => { ansatzFilter = el.dataset.g; renderAnsatzStart(); },
  'ansatz-start': (el) => {
    if (el.dataset.g) ansatzFilter = el.dataset.g;
    startAnsatz();
  },
  'ansatz-pick': (el) => {
    if (ansatz.picked !== null) return;
    const item = ANSATZ_ITEM.get(ansatz.ids[ansatz.i]);
    const wasSicher = sicher(ansatzStand(ANSATZ_ITEMS.filter((x) => x.a === item.a), store.drillStats()).get(item.a));
    ansatz.picked = el.dataset.m;
    const ok = ansatz.picked === item.a;
    if (ok) { ansatz.right += 1; ansatz.combo += 1; ansatz.best = Math.max(ansatz.best, ansatz.combo); } else { ansatz.combo = 0; ansatz.missed.push(item.a); }
    const before = answersToday();
    store.recordAnsatz(verlaufKey(item.a), ok, VERLAUF);
    store.recordDrill(statKey(item.card.id), ok);
    afterAnswer(before);
    store.countPart('m');
    if (ok) {
      const pts = item.card.klausurthema === baustelleHeute() ? BAU_BONUS : 1;
      store.earn(item.card.klausurthema, pts);
      ansatz.points += pts;
      const nowSicher = sicher(ansatzStand(ANSATZ_ITEMS.filter((x) => x.a === item.a), store.drillStats()).get(item.a));
      if (nowSicher && !wasSicher) { ansatz.neuSicher.push(item.a); toast(`🧭 Neuer Ansatz sitzt! ${esc(themaById.get(ansatzById.get(item.a).thema)?.kurz || '')}`); }
    }
    renderAnsatz();
  },
  'ansatz-next': () => {
    ansatz.i += 1;
    ansatz.picked = null;
    if (ansatz.i < ansatz.ids.length) ansatz.options = ansatzOptions(ANSATZ_ITEM.get(ansatz.ids[ansatz.i]));
    renderAnsatz();
    window.scrollTo(0, 0);
  },
  'ansatz-exit': () => { ansatz = null; renderAnsatzStart(); window.scrollTo(0, 0); },
  'drill-filter': (el) => { drillFilter = el.dataset.g; renderDrillStart(); },
  'drill-start': () => startDrill(),
  'drill-pick': (el) => {
    if (drill.picked !== null) return;
    const item = aufgabeById.get(drill.ids[drill.i]);
    drill.picked = el.dataset.m;
    const ok = drill.picked === item.m;
    if (ok) drill.right += 1;
    else drill.missed.push(item.id);
    const before = answersToday();
    store.recordDrill(item.id, ok);
    afterAnswer(before);
    store.countPart('m');
    if (ok) { store.earn(null, 1); drill.points += 1; }
    renderDrill();
  },
  'drill-next': () => {
    drill.i += 1;
    drill.picked = null;
    if (drill.i < drill.ids.length) drill.options = drillOptions(aufgabeById.get(drill.ids[drill.i]));
    renderDrill();
    window.scrollTo(0, 0);
  },
  'drill-exit': () => {
    const wasMission = drill?.mission;
    drill = null;
    if (wasMission) location.hash = '#/';
    else { renderDrillStart(); window.scrollTo(0, 0); }
  },
  'prep-tip': (el) => { prepState(el.dataset.card).tips += 1; prepChanged(el.dataset.card, true); },
  'prep-step': (el) => { const ui = prepState(el.dataset.card); ui.steps += 1; ui.think = false; lohnLiveFertig(cardById.get(el.dataset.card)); prepChanged(el.dataset.card, true); },
  'live-think': (el) => { prepState(el.dataset.card).think = true; prepChanged(el.dataset.card, true); },
  'live-reveal': (el) => {
    const card = cardById.get(el.dataset.card);
    const ui = prepState(card.id);
    lohnSchritt(card, ui.steps);
    ui.steps += 1;
    ui.think = false;
    lohnLiveFertig(card);
    prepChanged(card.id, true);
  },
  'live-mitdenken': () => {
    setMitdenken(!mitdenkenAn());
    for (const ui of prepUi.values()) ui.think = false;
    liveRefresh(false);
  },
  'prep-result': (el) => { prepState(el.dataset.card).result = true; prepChanged(el.dataset.card, true); },
  'prep-all': (el) => {
    const card = cardById.get(el.dataset.card);
    Object.assign(prepState(card.id), { steps: card.schritte.length, result: true });
    prepChanged(card.id, false); // „Alles“ zählt bewusst nicht für den Übungs-Bonus
  },
  'prep-answer': (el) => { prepState(el.dataset.card).answer = true; lohnLiveFertig(cardById.get(el.dataset.card)); prepChanged(el.dataset.card, true); },
  'prep-reset': (el) => {
    prepUi.delete(el.dataset.card);
    prepChanged(el.dataset.card, false);
    document.getElementById(`prep-${el.dataset.card}`)?.scrollIntoView({ block: 'nearest' });
  },
  'prep-status': (el) => {
    const id = el.dataset.card;
    store.setPrepStatus(id, store.prepStatus(id) === el.dataset.status ? '' : el.dataset.status);
    if (store.prepStatus(id)) lohnVorbereitung(cardById.get(id));
    rerenderPrepCard(id);
    const unit = cardById.get(id)?.unit;
    const head = document.querySelector('.prep-progress');
    if (head && unit) { head.outerHTML = prepHeadStats(unit); }
  },
  'live-next': () => { live.i += 1; renderLive(live.unit); window.scrollTo(0, 0); },
  'live-prev': () => { live.i -= 1; renderLive(live.unit); window.scrollTo(0, 0); },
  'live-go': (el) => { live.i = Number(el.dataset.i); renderLive(live.unit); window.scrollTo(0, 0); },
  print: () => window.print(),
  'sync-now': () => sync.syncNow(),
  'auth-mode': (el) => {
    authMode = el.dataset.mode;
    sync.setNotice('');
    const block = document.getElementById('sync-block');
    if (block) block.innerHTML = syncBlock();
    block?.querySelector('input')?.focus();
  },
  'sign-out': () => sync.signOut(),
  reset: async () => {
    if (!window.confirm('Wirklich den gesamten Lernstand löschen? Das lässt sich nicht rückgängig machen.')) return;
    try {
      await sync.wipeRemote();
    } catch (err) {
      window.alert(`Die Daten in der Datenbank konnten nicht gelöscht werden: ${err.message}`);
      return;
    }
    store.resetAll();
    route();
  },
};

document.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el || el.tagName === 'INPUT') return;
  const fn = actions[el.dataset.action];
  if (fn) fn(el);
});

document.addEventListener('change', async (event) => {
  const el = event.target;
  if (el.dataset.action === 'check-file' && check) {
    const files = [...(el.files || [])];
    if (!files.length) return;
    el.closest('label')?.classList.add('is-busy');
    for (const f of files) await photos.addPhoto(check.id, f);
    await loadCheckPhotos();
    renderCheck();
    return;
  }
  if (el.dataset.action === 'sheet-toggle') {
    store.setSheetSelected(el.dataset.id, el.checked);
    renderSheet();
  }
  if (el.dataset.setting === 'examDate') store.setSettings({ examDate: el.value });
  if (el.dataset.setting === 'autoPlan') {
    store.setSettings({ autoPlan: el.checked });
    if (el.checked) toast(`📅 Automatisch: heute ${planCalc().eff} neue Karten`);
    if (currentRoute().name === 'plan') renderPlan();
    if (currentRoute().name === 'einstellungen') renderSettings();
  }
  if (el.dataset.setting === 'zielDatum' && el.value) {
    store.setSettings({ zielDatum: el.value });
    if (currentRoute().name === 'plan') renderPlan();
  }
  if (el.dataset.setting === 'dailyGoal') {
    const n = Math.max(1, Math.min(200, Math.round(Number(el.value) || DEFAULT_GOAL)));
    el.value = n;
    store.setSettings({ dailyGoal: n });
  }
  if (el.dataset.fokus) {
    const key = el.dataset.fokus;
    const value = el.type === 'checkbox' ? el.checked : key === 'breath' ? el.value : Number(el.value);
    store.setSettings({ fokus: { ...store.settings().fokus, [key]: value } });
    if (currentRoute().name === 'fokus') {
      const open = document.querySelector('.fokus-settings')?.open;
      renderFokus();
      if (open) document.querySelector('.fokus-settings').open = true;
    }
    return;
  }
  if (el.dataset.setting === 'weekGoal') {
    const n = Math.max(1, Math.min(7, Math.round(Number(el.value) || DEFAULT_WEEK_GOAL)));
    el.value = n;
    store.setSettings({ weekGoal: n });
  }
  if (el.dataset.setting === 'newPerDay') {
    const n = Math.max(0, Math.min(100, Math.round(Number(el.value) || 0)));
    el.value = n;
    store.setSettings({ newPerDay: n });
  }
});

let noteTimer = null;
let walkNoteTimer = null;
document.addEventListener('input', (event) => {
  const el = event.target;
  if (el.dataset?.walknote) {
    clearTimeout(walkNoteTimer);
    walkNoteTimer = setTimeout(() => store.setWalkNote(el.dataset.walknote, el.value), 600);
    return;
  }
  if (!el.dataset?.note) return;
  clearTimeout(noteTimer);
  noteTimer = setTimeout(() => store.setPrepNote(el.dataset.note, el.value), 600);
});
document.addEventListener('focusout', (event) => {
  const el = event.target;
  if (el.dataset?.walknote) {
    clearTimeout(walkNoteTimer);
    if (store.walkNote(el.dataset.walknote) !== el.value) store.setWalkNote(el.dataset.walknote, el.value);
    return;
  }
  if (!el.dataset?.note) return;
  clearTimeout(noteTimer);
  if (store.prepNote(el.dataset.note) !== el.value) store.setPrepNote(el.dataset.note, el.value);
});

document.addEventListener('submit', async (event) => {
  const form = event.target;
  const kind = form.dataset.form;
  if (!['login', 'signup', 'reset', 'newpw'].includes(kind)) return;
  event.preventDefault();
  const button = form.querySelector('button[type=submit]');
  const error = form.querySelector('#login-error');
  const fail = (msg) => { error.textContent = msg; button.disabled = false; };
  error.textContent = '';
  if ((kind === 'signup' || kind === 'newpw') && form.password.value !== form.password2.value) {
    fail('Die beiden Passwörter stimmen nicht überein.');
    return;
  }
  button.disabled = true;
  try {
    if (kind === 'login') {
      await sync.signIn(form.email.value.trim(), form.password.value);
    } else if (kind === 'signup') {
      const email = form.email.value.trim();
      const res = await sync.signUp(email, form.password.value);
      authMode = 'login';
      if (res === 'vorhanden') sync.setNotice('Für diese E-Mail gibt es schon ein Konto. Melde dich an oder setze das Passwort zurück.');
      else if (res === 'bestaetigen') sync.setNotice(`Fast geschafft: Wir haben eine E-Mail an ${email} geschickt. Klick auf den Link darin, dann kannst du dich hier anmelden. Schau auch im Spam-Ordner nach.`);
      else sync.setNotice('Konto erstellt. Du bist angemeldet.');
    } else if (kind === 'reset') {
      const email = form.email.value.trim();
      await sync.sendReset(email);
      authMode = 'login';
      sync.setNotice(`Falls es ein Konto für ${email} gibt, ist jetzt eine E-Mail mit einem Link unterwegs. Darüber kannst du ein neues Passwort setzen.`);
    } else if (kind === 'newpw') {
      await sync.setPassword(form.password.value);
      sync.setNotice('Neues Passwort gespeichert.');
    }
    const block = document.getElementById('sync-block');
    if (block) block.innerHTML = syncBlock();
  } catch (err) {
    fail(err.message);
  }
});

// Tastatur: Leertaste deckt auf, 1 bis 4 bewerten
document.addEventListener('keydown', (event) => {
  if (currentRoute().name === 'live' && !event.target.closest('input, textarea, select')) {
    const map = { ' ': '.live-main', Enter: '.live-main', ArrowRight: '[data-action="live-next"]', ArrowLeft: '[data-action="live-prev"]' };
    const btn = map[event.key] && view.querySelector(map[event.key]);
    if (btn && !btn.disabled) { event.preventDefault(); btn.click(); }
    return;
  }
  if (currentRoute().name === 'methoden' && drill && !event.target.closest('input, textarea, select')) {
    const sel = /^[1-4]$/.test(event.key) ? `[data-action="drill-pick"]:nth-child(${event.key})`
      : (event.key === 'Enter' || event.key === ' ') ? '[data-action="drill-next"]' : null;
    const btn = sel && view.querySelector(sel);
    if (btn) { event.preventDefault(); btn.click(); }
    return;
  }
  if (!session || session.finished || currentRoute().name !== 'lernen') return;
  if (event.target.closest('input, textarea, select') || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key === ' ' || event.key === 'Enter') {
    const btn = view.querySelector('[data-action="reveal"], [data-action="step"]');
    if (btn) { event.preventDefault(); btn.click(); }
  } else if (/^[1-4]$/.test(event.key)) {
    const btn = view.querySelector(`[data-action="rate"][data-r="${event.key}"]`);
    if (btn) { event.preventDefault(); btn.click(); }
  }
});

window.addEventListener('hashchange', route);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && currentRoute().name === 'live') keepScreenOn(true);
});

// Wenn der Abgleich neue Daten bringt, die sichtbare Übersicht auffrischen
let lastPhase = 'idle';
let wasReady = false;
sync.onStatus(() => {
  const { name } = currentRoute();
  const s = sync.status();
  if (name === 'einstellungen') {
    const block = document.getElementById('sync-block');
    const typing = block?.contains(document.activeElement) && document.activeElement.tagName === 'INPUT';
    if (block && !typing) block.innerHTML = syncBlock();
  }
  if (lastPhase === 'syncing' && s.phase === 'idle' && ['', 'inhalte', 'formelblatt', 'fortschritt', 'skyline'].includes(name)) route();
  else if (!wasReady && s.ready && !s.signedIn && name === '') route(); // Hinweis „Konto erstellen“ zeigen
  lastPhase = s.phase;
  wasReady = s.ready;
});

store.load();
const authLink = AUTH_HASH.test(location.hash) ? new URLSearchParams(location.hash.slice(1)) : null;
route();
store.onChange(watchProgress);
watchProgress();
tickFokus();
setInterval(tickFokus, 1000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') tickFokus(); });
sync.init().then(() => {
  if (!authLink) return;
  const type = authLink.get('type');
  if (authLink.get('error_description')) {
    sync.setNotice('', /expired|invalid/i.test(authLink.get('error_description'))
      ? 'Der Link ist abgelaufen oder wurde schon benutzt. Melde dich an oder fordere einen neuen an.'
      : authLink.get('error_description'));
  } else if (type === 'recovery') {
    sync.setNotice('Setz jetzt dein neues Passwort.');
  } else if (type === 'signup' || type === 'email') {
    sync.setNotice('E-Mail bestätigt. Willkommen! Dein Lernstand wird ab jetzt gesichert.');
  }
  history.replaceState(null, '', `${location.pathname}#/einstellungen`);
  route();
});
