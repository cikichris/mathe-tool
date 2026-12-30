# Mathe-Tool

Lern-App für **Mathematik (RE), Wintersemester 26/27**. Vorlesungen und Übungen werden Woche für Woche eingepflegt und als Karten und Aufgaben abgefragt. Ein Wiederholungsplan sorgt dafür, dass alles bis zur Klausur regelmäßig wiederkommt.

- **Heute:** Lernserie mit Wochenleiste, Wochenziel und Joker (ein verpasster Tag pro Woche wird überbrückt). Dazu die **Tagesmission** für etwa 10 Minuten: 8 Karten wiederholen, eine Aufgabe des Tages auf Papier rechnen, 5× Methode erkennen. Außerdem Klausurreife auf einen Blick, Abfrage aller fälligen Karten, Schwachstellen.
- **Lernplan:** Du gibst ein Ziel ein („alles sicher bis 31.12.“). Die App spielt den Wiederholungsplan Tag für Tag durch, rechnet die Karten aus kommenden Vorlesungen mit ein (Weihnachtspause beachtet) und empfiehlt, wie viele neue Karten pro Tag nötig sind. Dazu kommt, wie viele Karten am Tag das insgesamt bedeutet. Übernehmen mit einem Tipp oder **automatisch anpassen** lassen. Die Rechnung geht von deinen Lerntagen pro Woche aus (z. B. 5): Lernst du öfter, bist du schneller als geplant.
- **Endspurt bis Silvester:** Auf „Heute“ siehst du, wie viel du schon gesehen, verstanden (Vorlesung durchgehen) und sicher hast, und welches Tempo pro Tag bis zum 31.12. nötig ist. **Tagesstufen** belohnen große Lerntage: ab 50 / 100 / 150 / 200 Antworten am Tag (🥉🥈🥇💎) gibt es ×1,25 bis ×2 Punkte pro Karte. Lange Abfragen machen alle 25 Karten eine kurze **Runden-Pause** mit Zwischenstand.
- **Baustelle des Tages:** Auf „Heute“ schlägt die App ein Klausurthema vor, an dem es sich gerade am meisten lohnt (am nächsten an 70 %). Dort gibt es **doppelte Punkte**, und in der Skyline steht ein Baukran daneben. Jeder Turm hat drei **Bauziele**: 🧱 Rohbau (40 %, einmal alles gelernt), 🎉 Richtfest (70 %, sitzt auch nach Tagen noch) und ⭐ Klausurreif (80 %). Jedes Ziel feiert die App mit Konfetti und Bonuspunkten (30 / 100 / 150), Türme mit Richtfest bekommen einen Richtkranz. Die Baustelle lässt sich beim Durchpauken auch selbst wählen.
- **Ansatz finden:** echte Aufgaben aus Vorlesung und Übung (über 200). Man rechnet nicht, sondern wählt, womit man anfängt (z. B. Kettenregel oder Produktregel, Substitution oder partielle Integration, Trennung der Variablen oder Exponentialansatz). Danach: woran man es erkennt, der erste Schritt und woher das kommt. Ein eigener Balken, die **Ansatz-Sicherheit**, zeigt auf „Heute“, unter „Fortschritt“ und pro Thema, wie sicher du die Methoden erkennst. Er zählt die letzten 5 Antworten pro Ansatz und geht nicht in die Klausurreife ein. Die **Ansatz-Landkarte** zeigt pro Thema, welche Ansätze sitzen (grün), wackeln (gelb) oder neu sind. Inhalte in `content/ansatz.js`.
- **Durchpauken:** ein Klausurthema am Stück, ohne Tageslimit für neue Karten. Erst Fälliges, dann Karten in Arbeit, dann neue in Vorlesungsreihenfolge, wahlweise nur Rechenaufgaben. Am Ende siehst du, wie die Klausurreife des Themas gestiegen ist.
- **Vorlesung durchgehen:** jede Vorlesung Folie für Folie, mit den handschriftlichen Zwischenschritten aus der Vorlesung zum schrittweisen Aufdecken und erklärt. Pro Abschnitt „Verstanden“ oder „Noch unklar“ (mit Notiz), dazu eine kurze Selbstkontrolle und passende Karten. Unklares lässt sich gesammelt an Claude schicken. Inhalte in `content/durchgang/`.
- **Lernmodus und Atemübung:** Pomodoro-Timer (z. B. 20 Minuten Fokus, 5 Minuten Pause, lange Pause nach 4 Blöcken), der über alle Seiten weiterläuft. In der Pause startet eine Atemübung (4 ein · 6 aus, 4 · 4, Box-Atmung, 4-7-8). Die Atemübung gibt es auch einzeln gegen Prüfungsstress.
- **Skyline:** Lernpunkte für Karten, Aufgaben, Missionen und Meilensteine. Jedes Klausurthema ist ein Hochhaus, das mit dem Lernen wächst. Die Fenster leuchten je nach Klausurreife. Sehr hohe Türme werden gemeinsam gestaucht, damit immer alle ganz ins Bild passen. Mit den Punkten baust du Extras wie Fluss, Brücke, Riesenrad, Schneefall oder ein Flugzeug mit Klausur-Countdown. Siegesfahnen, Scheinwerfer und goldene Türme erscheinen nur an Türmen, deren Thema klausurreif ist. Für viele Punkte: **Wahrzeichen** (Seilbahn, Hochbahn, Stadion, Hafen, Fernsehturm, Regenbogen ab 50 % Klausurreife) und pro Turm fünf **Ausbaustufen** (Fassadenlicht, Dachgarten, Glasfassade, Leuchtschrift ab 50 %, Krone ab 80 % Klausurreife des Themas).
- **Fortschritt:** Klausurreife gesamt und pro Thema (mit „Üben“ pro Thema), Prognose bis zur Klausur, Lernaktivität der letzten 12 Wochen, Stand jeder Einheit, Trefferquote bei „Methode erkennen“, eigene Lösungen und Meilensteine.
- **Inhalte:** alle Karten nach Woche, Vorlesung und Übung. Jede Einheit lässt sich frei üben.
- **Aufgaben** mit gestuften Tipps, kommentiertem Lösungsweg, typischen Fehlern und dem Rezept für den Aufgabentyp.
- **Übung:** Besprechungs- und Präsenzaufgaben mit Lösungsweg zum Aufdecken. Vorher markierst du pro Aufgabe „Selbst gelöst“, „Mit Hilfe“ oder „Offen“ und notierst Fragen. In der Übung zeigt der Live-Modus eine Aufgabe nach der anderen mit großen Knöpfen, und der Bildschirm bleibt an. Mit **Mitdenken** (oben ein- und ausschaltbar) kommt vor jedem Rechenschritt zuerst ein Denkanstoß („Was kommt jetzt?“), erst beim nächsten Tippen die Rechnung.
- **Eigene Lösung prüfen:** bei jeder Rechenaufgabe. Du rechnest auf Papier, fotografierst deine Lösung und gehst den Lösungsweg Schritt für Schritt durch: „Wie hier“, „Anders, aber richtig“ oder „Fehlt / falsch“. Danach gibt es eine Auswertung, einen Vorschlag für den Wiederholungsplan und die Möglichkeit, die Fotos für eine genauere Prüfung an Claude zu teilen. Die Fotos bleiben auf dem Gerät, die Ergebnisse werden mitgespeichert.
- **Formelblatt:** Sammlung für das erlaubte A4-Blatt, mit Druckansicht.
- **Optionen:** Konto erstellen, anmelden, Passwort zurücksetzen; Klausurtermin, neue Karten pro Tag, Tages- und Wochenziel.

Das Konzept steht in [KONZEPT.md](KONZEPT.md).

## Aktueller Inhalt

| Woche | Vorlesungen | Übung |
|---|---|---|
| 1 | 1 Grundbegriffe und Funktionsbegriff, 2 Affin-lineare Funktionen | 1 Terme, Gleichungen und Geraden |
| 2 | 3 Polynomfunktionen, 4 Substitution, Polynomdivision, Linearfaktoren | 2 Nullstellen von Polynomfunktionen |
| 3 | 5 Exponential- und Logarithmusfunktionen, 6 Exponentialgleichungen | 3 Logarithmen und Exponentialgleichungen |
| 4 | 7 Logarithmengleichungen, 8 Selbststudium: Winkel und Dreiecke | 4 Logarithmen, Winkel und Dreiecke |
| 5 | 9 Sinus, Cosinus, Tangens, 10 Allgemeine Winkelfunktionen | 5 Periodische Funktionen und Sinusgleichungen |
| 6 | 11 Cosinus-/Tangensgleichungen und Ableitungsbegriff, 12 Ableitungsregeln | 6 Winkelfunktionen und erste Ableitungen |
| 7 | 13 Ableitung von Logarithmus- und Arkusfunktionen, Kettenregel, Produktregel, 14 Quotientenregel und höhere Ableitungen | 7 Ketten-, Produkt- und Quotientenregel |
| 8 | 15 Monotonie und Extrema, 16 Stammfunktionen und Integrale | 8 Extrema und Integrale |
| 9 | 17 Integration durch Substitution, 18 Partielle Integration | 9 Substitution und partielle Integration |
| 10 | 19 Integrale kombiniert und komplexe Zahlen | |

Insgesamt 385 Karten, davon 213 Rechenaufgaben, plus 127 Aufgaben im Schnelltraining „Methode erkennen“. Zu den Vorlesungen 1–7 und 9–19 gibt es den Durchgang mit den handschriftlichen Notizen (134 Abschnitte). Präsenzübungen 1 bis 8 sind bei den Übungsblättern eingetragen.

Bei jeder Aufgabe steht, woher die Lösung stammt: aus der offiziellen Lösung, aus der Vorlesung oder von Claude (dann noch nicht mit einer Musterlösung abgeglichen).

## Wo läuft was?

| Teil | Aufgabe |
|---|---|
| Dieses Repository | App und Lerninhalte (`content/`) |
| GitHub Pages | veröffentlicht den Zweig `main` als Webseite |
| Supabase | speichert den Lernstand, damit er auf allen Geräten gleich ist |
| Repository `mathe-material` (privat) | Folien, Übungsblätter und Mitschriften |

Ohne Supabase-Zugangsdaten in `config.js` speichert die App den Lernstand nur im jeweiligen Browser.

## Einrichten

### 1. GitHub Pages einschalten

1. Den Zweig mit der App per Pull Request nach `main` übernehmen.
2. Im Repository **Settings → Pages** öffnen.
3. Bei **Source** „Deploy from a branch“ wählen, Branch `main`, Ordner `/ (root)`, dann **Save**.
4. Nach etwa einer Minute ist die App unter `https://cikichris.github.io/mathe-tool/` erreichbar.

### 2. Supabase verbinden

1. Im Supabase-Projekt den **SQL Editor** öffnen, den kompletten Inhalt von [`supabase/schema.sql`](supabase/schema.sql) einfügen und **Run** klicken. Unten muss „Success. No rows returned“ stehen.
2. Unter **Authentication → Users → Add user → Create new user** einen Nutzer mit E-Mail und Passwort anlegen und dabei **Auto Confirm User** anhaken.
3. Damit sich andere selbst registrieren können: Unter **Authentication → Sign In / Providers** bei „Email“ die Option **Allow new users to sign up** eingeschaltet lassen (und **Confirm email** an). Wer das nicht möchte, schaltet sie aus; dann klappt nur noch die Anmeldung mit angelegten Nutzern.
4. Unter **Authentication → URL Configuration** als **Site URL** `https://cikichris.github.io/mathe-tool/` eintragen und unter **Redirect URLs** `https://cikichris.github.io/mathe-tool/**` hinzufügen. Dorthin führen die Links in den Bestätigungs- und Passwort-E-Mails.
5. Unter **Project Settings → API Keys** die **Project URL** und den **Publishable Key** kopieren und in [`config.js`](config.js) eintragen.
6. In der App unter **Optionen** anmelden oder ein Konto erstellen.

Jedes Konto sieht nur den eigenen Lernstand (Row Level Security). Meldet sich auf einem Gerät ein anderes Konto an, wird der Lernstand des vorherigen Kontos dort entfernt; er bleibt in dessen Konto gespeichert. Was ohne Login gelernt wurde, wird beim ersten Anmelden ins Konto übernommen.

Hinweis: Der eingebaute E-Mail-Versand von Supabase schickt nur wenige E-Mails pro Stunde. Für ein paar Freunde reicht das.

Die Datei `supabase/schema.sql` kann beliebig oft ausgeführt werden. Vorhandene Daten bleiben erhalten.

## Neue Woche einpflegen

1. Material ins private Repository `mathe-material` legen oder im Chat hochladen (Vorlesung am besten mit Notizen).
2. **Vorlesung:**
   - `content/vlXX.js` mit Karten anlegen: Definitionen, Sätze, Formeln, Verständnisfragen und Rechenaufgaben mit Tipps, Lösungsweg (`schritte` mit „Woher?“ in `q`), Ergebnis, typischen Fehlern und `herkunft`.
   - `content/durchgang/vlXX.js`: Vorlesung durchgehen, Folie für Folie mit den handschriftlichen Zwischenschritten (`notizen`), `kern`, `check` und passenden `karten`. In `content/durchgang/index.js` eintragen.
   - `formelblatt`-Einträge für das A4-Blatt ergänzen.
3. **Übungsblatt:** `content/ueXX.js` mit allen Aufgaben. Aufgaben, die in der Übung besprochen werden, bekommen `teil: 'besprechung'` (Präsenzaufgaben `teil: 'praesenz'`) und `nr`, das Blatt bekommt `besprechung: [Daten]`. Jeder Schritt einer Besprechungsaufgabe bekommt einen Denkanstoß `denk` für das Mitdenken im Live-Modus. Sie erscheinen dann unter „Übung“ und im Live-Modus. Vorbereiten und Mitdenken in der Übung werden mit Punkten und Antworten für die Tagesstufe belohnt. Neue Rechenaufgaben bekommen in `content/ansatz.js` einen Ansatz, wenn ihr `rezept` dort noch nicht steht.
4. Neue Einheiten in `content/index.js` in die passende Woche eintragen.
5. Neue Themen (Feld `thema`) in `content/themen.js` einem Klausurthema zuordnen. Kommt ein ganz neues Klausurthema dazu, bekommt es dort einen Eintrag mit `kurz`; die Skyline passt sich automatisch an (ein Turm pro Klausurthema, derzeit 12).
6. Neue Aufgabentypen ins Schnelltraining `content/methoden.js` aufnehmen.
7. Fotos aus der Übung: Lösungswege abgleichen (`abgleich`), Rückmeldungen zu eigenen Lösungen als `rueckmeldung` eintragen.
8. Prüfen: `node tools/check-content.mjs` und `node --test tools/test.mjs`, dann im Browser durchklicken.
9. Pull Request nach `main` mergen. Kurz darauf ist die neue Woche online.

Die `id` einer Karte oder eines Durchgang-Abschnitts darf nachträglich nicht mehr geändert werden. Daran hängt der gespeicherte Lernstand.

## Entwicklung

Die App kommt ohne Build-Schritt aus. Zum lokalen Ansehen genügt ein einfacher Webserver:

```
python3 -m http.server 8000
```

Prüfungen:

```
node tools/check-content.mjs    # Inhalte und Formeln
node --test tools/test.mjs      # Wiederholungsplan und Abgleich
node tools/browser-check.cjs    # alle Seiten im Browser (Server auf Port 8765)
```

Hinweise für Claude Code stehen in [CLAUDE.md](CLAUDE.md).
