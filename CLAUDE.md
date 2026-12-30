# CLAUDE.md – Arbeitsanleitung für Claude

Diese Datei liest Claude Code zu Beginn jeder Sitzung. Sie ist das Gedächtnis
des Projekts: Wer hier weiterarbeitet, soll ohne den alten Chatverlauf
wissen, worum es geht, wie gearbeitet wird und was der aktuelle Stand ist.
**Am Ende jeder Arbeitsrunde den Abschnitt „Aktueller Stand“ aktualisieren.**

Weitere Doku: [README.md](README.md) (Funktionen, Einrichtung, Checkliste
„Neue Woche einpflegen“), [KONZEPT.md](KONZEPT.md) (Konzept und Ideen).

## Worum es geht

Persönliche Lern-App für **Mathematik (RE), Ingenieurmathematik, FRA UAS,
Dr. Laura Ostsieker, Wintersemester 26/27**. Klausur im **Februar 2027**,
vor allem Rechenaufgaben, erlaubt ist ein beidseitig beschriebenes A4-Blatt.

Ziel: Vorlesungen und Übungen Woche für Woche einpflegen, täglich mit
Wiederholungsplan lernen, Lösungswege „wie ein privater Mathelehrer“
erklären und bei jedem Rechenschritt zeigen, woher die Formel kommt
(„Woher?“ mit Vorlesung und Folie).

## Zusammenarbeit mit dem Nutzer

- **Sprache: Deutsch**, einfach und freundlich. Fachbegriffe kurz erklären.
  Der Nutzer ist kein Entwickler.
- Er schickt PDFs (Vorlesung mit handschriftlichen Notizen, Übungsblatt
  Aufgaben + Ergebnisse, Präsenzübungen) und Fotos direkt im Chat.
- **Pull Requests:** Arbeit auf einem Arbeitszweig committen, Pull Request
  nach `main` anlegen, kurz auf Deutsch zusammenfassen, was drin ist, und
  fragen, ob gemergt werden soll. Sagt er „mergen“, mergen (GitHub-Werkzeug
  `merge_pull_request`, `expectedHeadSha` = **voller** 40-stelliger Hash).
  Danach ist es nach 1–2 Minuten über GitHub Pages live.
- Bevor gemergt wird, immer prüfen (siehe „Prüfen“).
- Fotos der Übungslösungen: Lösungswege abgleichen und bei der Karte
  `abgleich: { datum, status: 'bestaetigt' | 'abweichung' | 'ergaenzt', text }`
  eintragen. Fotos eigener Lösungen: prüfen und als
  `rueckmeldung: [{ datum, text }]` an der Aufgabe eintragen.
- Spielerisches ist erwünscht (Mission, Skyline, Meilensteine), soll aber
  echtes Lernen belohnen und nicht vom Stoff ablenken.

## Architektur

- Statische Web-App ohne Build: `index.html`, `styles.css`, `js/*.js`
  (ES-Module), KaTeX in `vendor/katex`. Veröffentlicht über **GitHub Pages**
  aus `main`: https://cikichris.github.io/mathe-tool/ (als App auf dem
  Home-Bildschirm des Nutzers).
- **Supabase** (Projekt `tdmywnilquibeqnedqqg`, Zugang in `config.js`, der
  Schlüssel ist bewusst öffentlich) speichert nur den Lernstand:
  Tabellen `card_state`, `reviews`, `user_data` (jsonb pro Schlüssel), alle
  mit Row Level Security „eigene Zeilen“. Schema: `supabase/schema.sql`.
  Neue Daten kommen als neuer Schlüssel in `user_data`, **kein neues SQL**.
  Schlüssel bisher: `settings`, `sheet`, `drill`, `activity`, `prep`,
  `checks`, `badges`, `points`, `walk`.
- Lokal zuerst (`localStorage`), Abgleich in `js/sync.js`; pro Schlüssel
  gewinnt der neuere Stand, Zähler pro Tag werden zusammengeführt.
  Registrierung, Passwort zurücksetzen, Kontowechsel sind eingebaut.
- Fotos eigener Lösungen bleiben im Browser (IndexedDB, `js/photos.js`).
- Wichtige Module: `js/app.js` (Oberfläche, Routen über `#/...`),
  `js/store.js` (Lernstand), `js/srs.js` (Wiederholungsplan),
  `js/streak.js` (Serie, Joker, Wochenziel), `js/progress.js`
  (Klausurreife, Meilensteine), `js/skyline.js` (Punkte und Skyline,
  ein Turm pro Klausurthema, derzeit 12), `js/fokus.js` + `js/atmen.js` (Lernmodus, Atemübung),
  `js/plot.js` (Funktionsgraphen als SVG), `js/render.js` (Formeln),
  `js/plan.js` (Lernplan-Simulation).
- Lerninhalte in `content/`:
  - `vlXX.js`, `ueXX.js`: Karten (Felder siehe Kommentar in
    `content/index.js`), Wochen in `content/index.js`
  - `durchgang/vlXX.js`: „Vorlesung durchgehen“ mit den handschriftlichen
    Notizen, Folie für Folie
  - `themen.js`: Zuordnung der Themen zu den 12 Klausurthemen
  - `methoden.js`: Schnelltraining „Methode erkennen“
- Formeln immer in `String.raw`-Strings (`r\`...\``), sonst gehen Backslashes
  verloren. `id`s von Karten und Abschnitten nie ändern (Lernstand hängt dran).

## Material

Die PDFs liegen im **privaten** Repository `cikichris/mathe-material`
(`vorlesungen/`, `uebungen/`, `praesenz/`). Neue PDFs dort ablegen und auf
`main` pushen. Falls es in der Sitzung fehlt: mit `add_repo` hinzufügen.
Handschrift lesen: Seiten mit `pdftoppm -r 72 -png` rendern und als Bild
ansehen; `pdftotext -layout` liefert den gedruckten Text.

## Prüfen

```
node tools/check-content.mjs          # Inhalte, Formeln (KaTeX), Verweise
node --test tools/test.mjs            # Logik und Abgleich
python3 -m http.server 8765 &         # im Repository-Ordner
node tools/browser-check.cjs          # alle Seiten im Browser, Abfrage
```

Supabase und das jsdelivr-CDN sind aus der Cloud-Sandbox meist nicht
erreichbar. Login und Abgleich lassen sich dort nicht echt testen (bei
Bedarf Supabase in Playwright nachbauen).

## Aktueller Stand (30.12.2026)

- **Vorlesungen:** VL 1–20 als Karten (VL 8 war Selbststudium per Video).
  „Vorlesung durchgehen“ für VL 1–7 und 9–20 (142 Abschnitte).
  408 Karten, 135 Aufgaben im Schnelltraining, 210 in „Ansatz finden“. VL 20 (15.12.) war die letzte
  vor der Weihnachtspause; ab 04.01. geht es weiter (`VORLESUNGSZEIT`).
- **Klausurthemen:** 12; seit VL 20 „Differentialgleichungen“ (`dgl`, Thema
  `Differentialgleichungen`, Schnelltraining-Gruppe `dgl`, Methoden
  `dgl-trennung`, `dgl-exp1`, `dgl-exp2`, `dgl-probe`); seit VL 15 „Monotonie und Extrema“
  (`kurvendiskussion`, Themen `Monotonie`, `Extrema`, Schnelltraining-Gruppe
  `extrema`), seit VL 16 „Integralrechnung“ (`integrale`, Thema `Integrale`,
  Gruppe `integral`), seit VL 19 „Komplexe Zahlen“ (`komplex`, Thema
  `Komplexe Zahlen`, Gruppe `komplex`). Woche 10: VL 19, VL 20, Blatt 10.
- **Übungen:** Blatt 1–8 (Aufgaben + Ergebnisse; Blatt 8 am 14.12. mit den
  offiziellen Ergebnissen abgeglichen: `herkunft: 'offiziell'`, abweichende
  Wege als `w`-Hinweis im Schritt; `abgleich` nur für Abgleich mit der Übung),
  Blatt 9 (Aufgaben 1–4 am 22.12. mit den offiziellen Lösungen abgeglichen,
  alle Ergebnisse stimmten, `herkunft: 'offiziell'`; 5 und 6 von Claude,
  besprochen Di 15.12.),
  Blatt 10 (Aufgaben 1–4 mit offiziellen Lösungen, `herkunft: 'offiziell'`,
  bei Aufgabe 2 gibt es offiziell nur das Ergebnis; Aufgaben 5, 6 a/b von
  Claude mit `denk`, Besprechung **Di 05.01.2027**), Präsenzübungen 1–9
  (9: Integrale a–c, bei `ue09-p1*`, von Claude gelöst)
  (8: Substitution a–c vom Foto der Folie, bei `ue08-p1*`, von Claude gelöst)
  (6: Wassermenge, bei `ue06-p1*`; 7: nur Aufgabe 1 a–e vom Foto der Folie,
  bei `ue07-p1*`; beide von Claude gelöst und mit sympy nachgerechnet).
  Blatt 7 (Aufgabe 4 a–d, erste und zweite Ableitung, Lösung von Claude,
  mit sympy nachgerechnet) wird am Di 01.12. besprochen (laut Blatt auch
  Fr 04.12., der Nutzer geht dienstags). Noch keine `abgleich`-Einträge.
- **Funktionen:** Abfrage mit Wiederholungsplan, Tagesmission, Lernserie mit
  Joker und Wochenziel, Klausurreife pro Thema, Fortschrittsseite,
  Meilensteine, Skyline mit Punkten und 20 Extras (seit 14.12. u. a. Wolken,
  Schnee, Lichterketten, Riesenrad, Flugzeug mit Klausur-Countdown; Extras mit
  `reif: true` zeigen sich nur an klausurreifen Türmen: Siegesfahnen,
  Scheinwerfer, goldene Türme), Übungsvorbereitung und
  Live-Modus (mit „Mitdenken“: Denkanstoß `denk` vor jedem Schritt,
  Schalter pro Gerät in `localStorage`), eigene Lösung mit Foto prüfen, Methode erkennen, Formelblatt
  mit Druck, Vorlesung durchgehen, Lernmodus (Pomodoro) mit Atemübung,
  Konto erstellen, **Lernplan** (`#/plan`, `js/plan.js`: simuliert den
  Wiederholungsplan, empfiehlt neue Karten pro Tag für `settings.zielDatum`,
  Standard 31.12.; rechnet mit `settings.weekGoal` Lerntagen pro Woche, an den
  übrigen Tagen wird in der Simulation nicht gelernt; Schalter
  `settings.autoPlan` setzt die neuen Karten pro Tag automatisch auf die
  Empfehlung, höchstens 40, über `newPerDayNow()`; Vorlesungszeiten für die Schätzung kommender Karten in
  `content/index.js` → `VORLESUNGSZEIT`), **Durchpauken** (`#/pauken/<thema>`:
  ein Klausurthema am Stück ohne Tageslimit, Modus `pauken`), **Endspurt**
  (seit 15.12., `js/endspurt.js`, alles aus `activityDays()` berechnet, kein
  neuer Speicher): Tagesstufen 50/100/150/200 Antworten mit Punktefaktor
  ×1,25–×2 (`faktorFor` in `rateCurrent`), Runden-Pause alle 25 Karten (`RUNDE`).
  Adventskalender und Panel „Endspurt bis Silvester“ am 29.12. auf Wunsch
  entfernt (war zu viel); schon geöffnete Extras `adv-*` bleiben in der Skyline.
  Lernplan-Automatik höchstens 60 neue Karten pro Tag. **Übungs-Belohnungen**
  (seit 15.12., je einmal, gemerkt in `prep.lohn`, beim Abgleich vereinigt):
  +5 pro vor der Übung markierter Aufgabe, +20 fürs ganze Blatt, im Live-Modus
  mit Mitdenken jeder Schritt = 1 Antwort (`store.countAnswer`) + 1 Punkt,
  alle Aufgaben Schritt für Schritt durch („Alles“ zählt nicht) = +25 und
  Meilensteine `live-1`, `live-5`.
- **Denkanstöße (`denk`):** an allen Schritten der Besprechungs- und
  Präsenzaufgaben (Blatt 1–10). Neue Besprechungsaufgaben
  bekommen sie immer gleich mit.
- **Skyline-Ausbau (22.12.):** 6 Wahrzeichen (`wahrzeichen: true` in `SHOP`,
  400–1000 Punkte, Regenbogen mit `minReif` 0,5 gesamt) und pro Turm 5
  Ausbaustufen (`AUSBAU`, Shop-Schlüssel `ausbau-<thema>-<n>`, 80–1280 Punkte,
  Stufe 4/5 brauchen 50/80 % Klausurreife des Themas); Ausgaben über
  `preisVon()`; Meilensteine `wahrzeichen-1`, `wahrzeichen-alle`, `krone-1`.
- **Baustelle des Tages (29.12., `js/baustelle.js`):** Panel auf Heute,
  schlägt das Thema vor, das am nächsten an 70 % ist und offene Karten hat
  (eigene Wahl beim Durchpauken: `settings.baustelle = { d, id }`, gilt nur
  für den Tag). Dort Punkte ×2 (`BAU_BONUS`, in `rateCurrent` und „Ansatz
  finden“). Bauziele pro Thema: Rohbau 40 % (+30), Richtfest 70 % (+100),
  Klausurreif 80 % (+150), gemerkt als Badges `bau-<ziel>-<thema>` (zählen
  wie Meilensteine 20 Punkte), gefeiert mit Konfetti-Fenster (`celebrate`);
  Meilensteine `richtfest-1/-6/-alle`. Skyline: Richtkranz bei Richtfest,
  Baukran an der Baustelle. **Turmhöhe:** über 56 Fensterreihen werden alle
  Türme gemeinsam gestaucht (`MAX_ROWS`, `TOWER_SPACE`), Beschriftung bleibt
  bei den echten Stockwerken; kleine Skyline mit größerem Ausschnitt.
- **Ansatz finden (29.12., `#/ansatz`, `content/ansatz.js`, `js/ansatz.js`):**
  47 Ansätze mit `erkennen`-Text, 210 Rechenaufgaben über `ANSATZ_REZEPT`
  (rezept → Ansatz) bzw. `ANSATZ_KARTE` (einzelne Karten, `null` = nicht im
  Training). Falsche Antworten aus demselben Klausurthema plus `nah`.
  Statistik in `drill.stats` unter `a:<card-id>` (kein neuer Schlüssel).
  **Ansatz-Sicherheit** (30.12.): eigener Balken (türkis, `ansatzGesamt()`,
  `ansatzWert()`) auf Heute, Fortschritt, beim Durchpauken und nach jeder
  Runde; geht auf Wunsch des Nutzers **nicht** in die Klausurreife ein.
  Gezählt werden nur die letzten 5 Antworten pro Ansatz (`drill.stats` unter
  `s:<ansatz>`, 4. Feld z. B. `'01111'`); „sicher“ = mindestens 3 Antworten
  und 80 %. Ansatz-Landkarte, Meilensteine `ansatz-10/-25/-alle`. **Neue Rechenaufgaben brauchen einen Ansatz**
  (über ihr `rezept` oder `ANSATZ_KARTE`); check-content zählt mit.
- **Als Nächstes:** VL 21 ff. (ab 04.01.), Präsenzübung 10, Ergebnisse zu Blatt 10 (nur Aufgabe 5, 6 offen),
  Fotos aus den Übungen abgleichen (`abgleich` bei `ue07-a4*`, `ue07-p1*`, `ue08-a5`, `ue09-a5`, `ue09-a6*`, `ue09-p1*`).
  Nutzer ist im Verzug und will alle Themen auf mindestens 60–70 % bringen
  (dafür Baustelle des Tages und Ansatz finden am 29.12.). Bald kommen
  Übungsklausuren: dann Probeklausur-Modus (Villenviertel) und
  Spickzettel-Planer, siehe Ideen. Offen: Wochenrückblick. Neue Schnelltraining-
  Methoden seit VL 14: `abl-quotient`, `abl-umformen`.

## Vorgemerkte Ideen

- **Übungsmodus verbessern** („Mitdenken“ ist am 30.11. eingebaut; der Rest
  vorgeschlagen, noch nicht entschieden): „Zwillingsaufgabe“ mit neuen
  Zahlen nach jeder Besprechungsaufgabe; Fragenzettel (alle offenen Aufgaben und Notizen auf einer
  Seite); Markierung „In der Übung anders gemacht“ plus Tafelfoto als
  Vorlage für den `abgleich`.

- **Klausurmodus**, sobald Altklausuren da sind: Aufgaben mit Zeitlimit,
  Punkten, ohne Tipps. Als Belohnung ein **Villenviertel** in der Skyline:
  eine Villa pro Übungsklausur, jede Aufgabe ein Bauteil, die Punktzahl
  bestimmt die Ausstattung. Bis dahin evtl. Mini-Klausur aus vorhandenen
  Aufgaben.
- Kommen neue Klausurthemen dazu (z. B. Integrale): in `content/themen.js`
  eintragen; die Skyline bekommt automatisch einen Turm mehr.
- Aufgaben mit neuen Zahlen, Fehlertagebuch aus „Fehlt/falsch“ beim Prüfen
  eigener Lösungen, Export des Lernstands als Datei.
