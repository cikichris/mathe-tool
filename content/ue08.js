// Übungsblatt 8 (Besprechung 08.12.2026): Kurvendiskussion, unbestimmte und bestimmte Integrale; Präsenzübung 08
const r = String.raw;

const MONO = r`VL 15, Folie 5: $f' \ge 0$ auf $I$ $\Rightarrow$ monoton wachsend, $f' \le 0$ $\Rightarrow$ monoton fallend`;
const F2 = r`VL 15, Folie 12: $f'(x_0) = 0$ und $f''(x_0) > 0$ $\Rightarrow$ lokales Minimum, $f''(x_0) < 0$ $\Rightarrow$ lokales Maximum`;
const VZW = r`VL 15, Folie 13: Vorzeichenwechsel von $f'$ von $+$ nach $-$: Maximum, von $-$ nach $+$: Minimum`;
const GLOBAL = r`VL 15, Folie 20: lokale Extrema und Intervallgrenzen berechnen, dann alle Funktionswerte vergleichen`;
const KETTE = r`VL 13, Folie 8 (Kettenregel): $f'(x) = u'(v(x)) \cdot v'(x)$`;
const PRODUKT = r`VL 13, Folie 12 (Produktregel): $(g \cdot h)' = g'h + gh'$`;
const NP = r`VL 3, Folie 17 (Satz vom Nullprodukt): $a \cdot b = 0 \Leftrightarrow a = 0 \lor b = 0$`;
const PQ = r`VL 3, Folie 13 ($pq$-Formel): $x_{1/2} = -\frac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}$`;
const POTENZ_INT = r`VL 16, Folie 8: $\int x^r\,dx = \frac{1}{r + 1}x^{r+1} + c$ für $r \ne -1$`;
const LIN = r`VL 16, Folie 11 (Linearität): Summen gliedweise integrieren, Faktoren bleiben stehen`;
const HAUPT = r`VL 16, Folie 17 (Hauptsatz): $\int_a^b f(x)\,dx = F(b) - F(a)$`;
const WURZEL = r`VL 5, Folie 3: $\sqrt[n]{x^m} = x^{\frac{m}{n}}$ und $\frac{1}{x^n} = x^{-n}$`;
const LEIBNIZ = r`VL 17, Folie 7 (Leibniz-Notation): $\frac{dz}{dx} = z'(x) \Leftrightarrow dx = \frac{dz}{z'(x)}$`;
const LOGGESETZ = r`VL 5, Folie 14 (Logarithmengesetz): $\log_a(x^b) = b \cdot \log_a(x)$`;

export default {
  id: 'ue08',
  art: 'uebung',
  nummer: 8,
  datum: '2026-12-08',
  besprechung: ['2026-12-08'],
  titel: 'Extrema und Integrale',
  ueberblick: r`Aufgaben 1 bis 4 mit den offiziellen Ergebnissen aus campUAS abgeglichen (14.12.). Aufgabe 5 und die Präsenzübung sind von Claude gelöst und mit dem Computer nachgerechnet. Aufgabe 5 wird in der Übung besprochen. Dazu die Präsenzübung 08 (Substitution, vom Foto der Folie).`,

  karten: [
    // ---------------- Aufgabe 1 ----------------
    {
      id: 'ue08-a1',
      typ: 'aufgabe',
      thema: 'Extrema',
      quelle: 'Übung 8, Aufgabe 1 (nach de Jong, Analysis)',
      herkunft: 'offiziell',
      rezept: 'vl15-extrema-rezept',
      frage: r`Bestimme von $f: \mathbb{R} \to \mathbb{R},\ f(x) = 4e^{-2x} - 4e^{-x}$ die Nullstellen, die Symmetrie, die lokalen Extrempunkte und die Monotonieintervalle.`,
      tipps: [r`$e^{-2x} = (e^{-x})^2$. Klammere $4e^{-x}$ aus.`, r`$e^{-x}$ ist nie 0.`, r`$f'(x) = -8e^{-2x} + 4e^{-x} = 4e^{-x}(1 - 2e^{-x})$.`],
      schritte: [
        { t: r`Nullstellen: $4e^{-x}(e^{-x} - 1) = 0$. Da $4e^{-x} > 0$: $e^{-x} = 1 \Leftrightarrow -x = 0 \Leftrightarrow x = 0$`, w: r`$e^{-2x} = e^{-x} \cdot e^{-x}$, also $4e^{-x}$ ausklammern.`, q: NP + r`. VL 5: $e^{x} > 0$ für alle $x$.` },
        { t: r`Symmetrie: $f(1) = 4e^{-2} - 4e^{-1} \approx -0{,}93$, $\ f(-1) = 4e^2 - 4e \approx 18{,}7$: weder $f(-1) = f(1)$ noch $f(-1) = -f(1)$, also weder gerade noch ungerade`, q: r`VL 3: Ein Gegenbeispiel genügt.` },
        { t: r`$f'(x) = 4e^{-2x} \cdot (-2) - 4e^{-x} \cdot (-1) = -8e^{-2x} + 4e^{-x}$, $\ f''(x) = 16e^{-2x} - 4e^{-x}$`, q: KETTE },
        { t: r`$f'(x) = 0 \Leftrightarrow 4e^{-x}(1 - 2e^{-x}) = 0 \Leftrightarrow e^{-x} = \frac{1}{2} \Leftrightarrow -x = \ln\left(\frac{1}{2}\right) \Leftrightarrow x = \ln(2)$`, w: r`$-\ln\left(\frac{1}{2}\right) = \ln(2)$.`, q: NP },
        { t: r`$f''(\ln 2) = 16 \cdot \frac{1}{4} - 4 \cdot \frac{1}{2} = 2 > 0$: lokales Minimum; $\ f(\ln 2) = 4 \cdot \frac{1}{4} - 4 \cdot \frac{1}{2} = -1$`, w: r`$e^{-2\ln 2} = (e^{-\ln 2})^2 = \left(\frac{1}{2}\right)^2 = \frac{1}{4}$.`, q: F2 },
        { t: r`Monotonie: Vorzeichen von $f'(x) = 4e^{-x}(1 - 2e^{-x})$ hängt nur an $1 - 2e^{-x}$. Für $x < \ln 2$ ist $e^{-x} > \frac{1}{2}$, also $f' < 0$; für $x > \ln 2$ ist $f' > 0$`, w: r`Testwerte gehen auch: $f'(0) = -4 < 0$, $f'(1) \approx 0{,}93 > 0$.`, q: MONO },
      ],
      ergebnis: r`Nullstelle $x = 0$; weder gerade noch ungerade; Tiefpunkt $(\ln 2; -1)$; monoton fallend in $(-\infty; \ln 2]$, monoton wachsend in $[\ln 2; \infty)$`,
      abgleich: { datum: '2026-12-14', status: 'bestaetigt', text: r`Stimmt mit den offiziellen Ergebnissen überein. Die offizielle Lösung rechnet Nullstelle und Extremstelle ohne Ausklammern: $4e^{-2x} = 4e^{-x} \Rightarrow -2x = -x$ (mit $\ln$) bzw. $\frac{e^{-x}}{e^{-2x}} = e^{x} = 2$ (Potenzgesetz). Beide Wege sind richtig.` },
      fehler: [r`$(e^{-2x})' = e^{-2x}$: Die innere Ableitung $-2$ fehlt.`],
    },

    // ---------------- Aufgabe 2 ----------------
    {
      id: 'ue08-a2a',
      typ: 'aufgabe',
      thema: 'Extrema',
      quelle: 'Übung 8, Aufgabe 2 a (nach de Jong, Analysis)',
      herkunft: 'offiziell',
      rezept: 'vl15-global-verfahren',
      frage: r`Bestimme alle lokalen und globalen Extrema von $f: [-4; 4] \to \mathbb{R},\ f(x) = x^3 + x^2 - 8x + 6$.`,
      tipps: [r`$f'(x) = 3x^2 + 2x - 8 = 0$: durch 3 teilen, $pq$-Formel.`, r`Randwerte $f(-4)$ und $f(4)$ nicht vergessen.`],
      schritte: [
        { t: r`$f'(x) = 3x^2 + 2x - 8$, $\ f''(x) = 6x + 2$` },
        { t: r`$f'(x) = 0 \Leftrightarrow x^2 + \frac{2}{3}x - \frac{8}{3} = 0 \Leftrightarrow x = -\frac{1}{3} \pm \sqrt{\frac{1}{9} + \frac{24}{9}} = -\frac{1}{3} \pm \frac{5}{3}$, also $x_1 = \frac{4}{3}$, $x_2 = -2$ (beide in $[-4; 4]$)`, q: PQ },
        { t: r`$f''\left(\frac{4}{3}\right) = 10 > 0$: lokales Minimum, $f\left(\frac{4}{3}\right) = -\frac{14}{27}$; $\ f''(-2) = -10 < 0$: lokales Maximum, $f(-2) = 18$`, w: r`$f\left(\frac{4}{3}\right) = \frac{64}{27} + \frac{16}{9} - \frac{32}{3} + 6 = \frac{64 + 48 - 288 + 162}{27} = -\frac{14}{27}$.`, q: F2 },
        { t: r`Ränder: $f(-4) = -64 + 16 + 32 + 6 = -10$, $\ f(4) = 64 + 16 - 32 + 6 = 54$`, q: GLOBAL },
        { t: r`Vergleich: kleinster Wert $-10$ bei $x = -4$, größter Wert $54$ bei $x = 4$` },
      ],
      ergebnis: r`lokales Maximum $(-2; 18)$, lokales Minimum $\left(\frac{4}{3}; -\frac{14}{27}\right)$; globales Minimum $(-4; -10)$, globales Maximum $(4; 54)$ (Randextrema)`,
      abgleich: { datum: '2026-12-14', status: 'bestaetigt', text: r`Stimmt mit den offiziellen Ergebnissen überein.` },
      fehler: [r`Die Randwerte nicht prüfen und $(-2; 18)$ für das globale Maximum halten.`],
    },
    {
      id: 'ue08-a2b',
      typ: 'aufgabe',
      thema: 'Extrema',
      quelle: 'Übung 8, Aufgabe 2 b (nach de Jong, Analysis)',
      herkunft: 'offiziell',
      rezept: 'vl15-global-verfahren',
      frage: r`Bestimme alle lokalen und globalen Extrema von $f: [0; 5] \to \mathbb{R},\ f(x) = x^2e^{-x}$.`,
      tipps: [r`Produktregel: $f'(x) = 2xe^{-x} - x^2e^{-x} = x(2 - x)e^{-x}$.`, r`$x = 0$ liegt am Rand. Im Inneren bleibt nur $x = 2$.`],
      schritte: [
        { t: r`$f'(x) = 2x \cdot e^{-x} + x^2 \cdot (-e^{-x}) = (2x - x^2)e^{-x} = x(2 - x)e^{-x}$`, q: PRODUKT + '. ' + KETTE },
        { t: r`$f'(x) = 0 \Leftrightarrow x(2 - x) = 0 \Leftrightarrow x_1 = 0 \lor x_2 = 2$`, w: r`$e^{-x} \ne 0$, dann $x$ ausklammern.`, q: NP },
        { t: r`$f''(x) = (2 - 2x)e^{-x} - (2x - x^2)e^{-x} = (x^2 - 4x + 2)e^{-x}$; $\ f''(0) = 2 > 0$: lokales Minimum bei 0; $\ f''(2) = -2e^{-2} < 0$: lokales Maximum, $f(2) = 4e^{-2} \approx 0{,}54$`, w: r`So in der offiziellen Lösung: Auch $x = 0$ wird mit $f''$ geprüft, obwohl es am Rand von $[0; 5]$ liegt.`, q: F2 },
        { t: r`Ränder: $f(0) = 0$, $\ f(5) = 25e^{-5} \approx 0{,}17$`, q: GLOBAL },
        { t: r`Vergleich: kleinster Wert $0$ bei $x = 0$, größter Wert $4e^{-2}$ bei $x = 2$`, w: r`Weil $x^2 \ge 0$ und $e^{-x} > 0$, ist $f(x) \ge 0$: Das Minimum 0 kann gar nicht unterboten werden.` },
      ],
      ergebnis: r`lokales und globales Minimum $(0; 0)$, lokales und globales Maximum $\left(2; \frac{4}{e^2}\right) \approx (2; 0{,}54)$`,
      abgleich: { datum: '2026-12-14', status: 'abweichung', text: r`Die Zahlen stimmen. Unterschied: Die offizielle Lösung nennt $x = 0$ ein **lokales und globales Minimum** (geprüft mit $f''(0) = 2 > 0$). Claude hatte $x = 0$ als reines Randminimum eingeordnet, weil es am Rand von $[0; 5]$ liegt. Für die Klausur gilt die offizielle Sicht; der Lösungsweg ist entsprechend angepasst.` },
    },

    // ---------------- Aufgabe 3 ----------------
    {
      id: 'ue08-a3ab',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'Übung 8, Aufgabe 3 a, b',
      herkunft: 'offiziell',
      rezept: 'vl16-potenzregel-int',
      frage: r`Bestimme: a) $\int (3x^2 - 4x + 1)\,dx$ $\quad$ b) $\int \left(x^3 - \dfrac{1}{x}\right)dx$`,
      tipps: [r`b) $\int \frac{1}{x}\,dx = \ln|x| + c$.`],
      schritte: [
        { t: r`a) $3 \cdot \frac{1}{3}x^3 - 4 \cdot \frac{1}{2}x^2 + x + c = x^3 - 2x^2 + x + c$`, q: POTENZ_INT + '. ' + LIN },
        { t: r`b) $\frac{1}{4}x^4 - \ln|x| + c$`, q: r`VL 16, Folie 9: $\int \frac{1}{x}\,dx = \ln|x| + c$` },
      ],
      ergebnis: r`a) $x^3 - 2x^2 + x + c$ $\quad$ b) $\frac{1}{4}x^4 - \ln|x| + c$ $\quad (c \in \mathbb{R})$`,
      abgleich: { datum: '2026-12-14', status: 'bestaetigt', text: r`Stimmt mit den offiziellen Ergebnissen überein.` },
      fehler: [r`b) $\frac{1}{x} = x^{-1}$ mit der Potenzregel integrieren: Man würde durch 0 teilen.`],
    },
    {
      id: 'ue08-a3cd',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'Übung 8, Aufgabe 3 c, d',
      herkunft: 'offiziell',
      rezept: 'vl16-potenzregel-int',
      frage: r`Bestimme: c) $\int (2\sqrt{x} - 3)\,dx$ $\quad$ d) $\int \left(2\sqrt[5]{x^3} + \dfrac{4}{\sqrt{x^3}}\right)dx$`,
      tipps: [r`Alles als Potenz schreiben: $\sqrt{x} = x^{\frac{1}{2}}$, $\sqrt[5]{x^3} = x^{\frac{3}{5}}$, $\frac{1}{\sqrt{x^3}} = x^{-\frac{3}{2}}$.`],
      schritte: [
        { t: r`c) $\int (2x^{\frac{1}{2}} - 3)\,dx = 2 \cdot \frac{2}{3}x^{\frac{3}{2}} - 3x + c = \frac{4}{3}\sqrt{x^3} - 3x + c$`, w: r`$\frac{1}{2} + 1 = \frac{3}{2}$, durch $\frac{3}{2}$ teilen heißt mal $\frac{2}{3}$.`, q: WURZEL + '. ' + POTENZ_INT },
        { t: r`d) $\int (2x^{\frac{3}{5}} + 4x^{-\frac{3}{2}})\,dx = 2 \cdot \frac{5}{8}x^{\frac{8}{5}} + 4 \cdot (-2)x^{-\frac{1}{2}} + c$`, w: r`$\frac{3}{5} + 1 = \frac{8}{5}$; $\ -\frac{3}{2} + 1 = -\frac{1}{2}$, durch $-\frac{1}{2}$ teilen heißt mal $-2$.` },
        { t: r`$= \frac{5}{4}x^{\frac{8}{5}} - 8x^{-\frac{1}{2}} + c = \frac{5}{4}\sqrt[5]{x^8} - \frac{8}{\sqrt{x}} + c$` },
      ],
      ergebnis: r`c) $\frac{4}{3}\sqrt{x^3} - 3x + c$ $\quad$ d) $\frac{5}{4}\sqrt[5]{x^8} - \frac{8}{\sqrt{x}} + c$ $\quad (c \in \mathbb{R})$`,
      abgleich: { datum: '2026-12-14', status: 'bestaetigt', text: r`Stimmt mit den offiziellen Ergebnissen überein.` },
      fehler: [r`Beim negativen Exponenten das Vorzeichen verlieren: $\frac{1}{-\frac{1}{2}} = -2$.`],
    },

    // ---------------- Aufgabe 4 ----------------
    {
      id: 'ue08-a4a',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'Übung 8, Aufgabe 4 a (nach Glosauer)',
      herkunft: 'offiziell',
      rezept: 'vl16-hauptsatz',
      frage: r`Berechne $\displaystyle\int_1^4 \left(\frac{1}{\sqrt{x}} - 3x^2\right)dx$.`,
      tipps: [r`Stammfunktion: $2\sqrt{x} - x^3$.`],
      schritte: [
        { t: r`Stammfunktion: $\int (x^{-\frac{1}{2}} - 3x^2)\,dx = 2\sqrt{x} - x^3$`, q: POTENZ_INT },
        { t: r`$\left[2\sqrt{x} - x^3\right]_1^4 = (2 \cdot 2 - 64) - (2 \cdot 1 - 1) = -60 - 1 = -61$`, q: HAUPT },
      ],
      ergebnis: r`$-61$`,
      abgleich: { datum: '2026-12-14', status: 'bestaetigt', text: r`Stimmt mit den offiziellen Ergebnissen überein.` },
      fehler: [r`Die Klammer um $F(1)$ vergessen: $-60 - 2 - 1$ wäre falsch.`],
    },
    {
      id: 'ue08-a4b',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'Übung 8, Aufgabe 4 b (nach Glosauer)',
      herkunft: 'offiziell',
      rezept: 'vl16-hauptsatz',
      frage: r`Berechne $\displaystyle\int_{\frac{\pi}{2}}^{\pi} \left(\pi \cdot \cos(x) - \frac{\pi^2}{x^2}\right)dx$.`,
      tipps: [r`$\pi$ und $\pi^2$ sind Konstanten. $\int \frac{1}{x^2}\,dx = -\frac{1}{x}$.`, r`Stammfunktion: $\pi\sin(x) + \frac{\pi^2}{x}$.`],
      schritte: [
        { t: r`Stammfunktion: $\pi\sin(x) - \pi^2 \cdot \left(-\frac{1}{x}\right) = \pi\sin(x) + \frac{\pi^2}{x}$`, w: r`$\int x^{-2}\,dx = \frac{1}{-1}x^{-1} = -\frac{1}{x}$.`, q: POTENZ_INT + r`. VL 16, Folie 10: $\int \cos(x)\,dx = \sin(x) + c$` },
        { t: r`$F(\pi) = \pi \cdot 0 + \frac{\pi^2}{\pi} = \pi$, $\ F\left(\frac{\pi}{2}\right) = \pi \cdot 1 + \frac{\pi^2}{\frac{\pi}{2}} = \pi + 2\pi = 3\pi$` },
        { t: r`$\int_{\frac{\pi}{2}}^{\pi} \ldots\,dx = \pi - 3\pi = -2\pi$`, q: HAUPT },
      ],
      ergebnis: r`$-2\pi \approx -6{,}28$`,
      abgleich: { datum: '2026-12-14', status: 'bestaetigt', text: r`Stimmt mit den offiziellen Ergebnissen überein.` },
    },

    // ---------------- Aufgabe 5 (Besprechung) ----------------
    {
      id: 'ue08-a5',
      typ: 'aufgabe',
      teil: 'besprechung',
      nr: '5',
      thema: 'Extrema',
      quelle: 'Übung 8, Aufgabe 5 (nach de Jong, Analysis)',
      herkunft: 'claude',
      rezept: 'vl15-global-verfahren',
      frage: r`Bestimme alle lokalen und globalen Extrema von $f: [-3; 3] \to \mathbb{R},\ f(x) = x\sqrt{9 - x^2}$ und gib die Intervalle an, in denen $f$ monoton wachsend bzw. fallend ist.`,
      tipps: [
        r`Produktregel mit $g(x) = x$ und $h(x) = \sqrt{9 - x^2}$; für $h'$ die Kettenregel.`,
        r`Auf den Hauptnenner $\sqrt{9 - x^2}$ bringen: $f'(x) = \frac{9 - 2x^2}{\sqrt{9 - x^2}}$.`,
        r`Das Vorzeichen von $f'$ hängt nur am Zähler $9 - 2x^2$. Randwerte $f(\pm 3)$ mit vergleichen.`,
      ],
      schritte: [
        { denk: r`Was ist $f$ insgesamt? Welche Regel brauchst du, und wo steckt eine Verkettung?`, t: r`Produkt: $g(x) = x$, $g'(x) = 1$; $\ h(x) = \sqrt{9 - x^2}$, $h'(x) = \dfrac{1}{2\sqrt{9 - x^2}} \cdot (-2x) = -\dfrac{x}{\sqrt{9 - x^2}}$`, w: r`$h'$ mit der Kettenregel: außen $\sqrt{z}$, innen $9 - x^2$.`, q: PRODUKT + '. ' + KETTE },
        { denk: r`Produktregel einsetzen. Wie bekommst du die beiden Summanden auf einen Bruch?`, t: r`$f'(x) = \sqrt{9 - x^2} - \dfrac{x^2}{\sqrt{9 - x^2}} = \dfrac{9 - x^2 - x^2}{\sqrt{9 - x^2}} = \dfrac{9 - 2x^2}{\sqrt{9 - x^2}}$ für $x \in (-3; 3)$`, w: r`$\sqrt{9 - x^2} = \frac{9 - x^2}{\sqrt{9 - x^2}}$. An den Rändern $\pm 3$ ist der Nenner 0, dort ist $f$ nicht differenzierbar (aber das sind sowieso Randpunkte).` },
        { denk: r`Wann ist ein Bruch null? Löse nach $x$ auf.`, t: r`$f'(x) = 0 \Leftrightarrow 9 - 2x^2 = 0 \Leftrightarrow x^2 = \dfrac{9}{2} \Leftrightarrow x = \pm\dfrac{3}{\sqrt{2}} = \pm\dfrac{3\sqrt{2}}{2} \approx \pm 2{,}12$`, w: r`Ein Bruch ist null, wenn der Zähler null ist (und der Nenner nicht).` },
        { denk: r`$f''$ wäre hier mühsam. Wie kannst du das Vorzeichen von $f'$ einfacher bestimmen?`, t: r`Der Nenner $\sqrt{9 - x^2}$ ist positiv, also hat $f'$ das Vorzeichen von $9 - 2x^2$: positiv für $|x| < \frac{3}{\sqrt{2}}$, negativ für $|x| > \frac{3}{\sqrt{2}}$`, w: r`$9 - 2x^2$ ist eine nach unten geöffnete Parabel mit Nullstellen bei $\pm\frac{3}{\sqrt{2}}$. Testwerte: $f'(0) = 3 > 0$, $f'(\pm 2{,}5) < 0$.`, q: MONO },
        { denk: r`Welcher Vorzeichenwechsel liegt bei $-\frac{3}{\sqrt{2}}$ und bei $+\frac{3}{\sqrt{2}}$ vor? Was folgt daraus?`, t: r`Bei $x = -\frac{3}{\sqrt{2}}$: Wechsel von $-$ nach $+$, lokales Minimum; bei $x = \frac{3}{\sqrt{2}}$: Wechsel von $+$ nach $-$, lokales Maximum`, q: VZW },
        { denk: r`Die $y$-Werte ausrechnen. Tipp: $\sqrt{9 - \frac{9}{2}} = \sqrt{\frac{9}{2}}$.`, t: r`$f\left(\frac{3}{\sqrt{2}}\right) = \frac{3}{\sqrt{2}} \cdot \sqrt{\frac{9}{2}} = \frac{3}{\sqrt{2}} \cdot \frac{3}{\sqrt{2}} = \frac{9}{2}$, $\ f\left(-\frac{3}{\sqrt{2}}\right) = -\frac{9}{2}$`, w: r`$f$ ist ungerade ($f(-x) = -f(x)$), deshalb ist das Minimum genau das Spiegelbild des Maximums.` },
        { denk: r`Global: Welche Werte musst du noch mit den lokalen Extrema vergleichen?`, t: r`Ränder: $f(-3) = f(3) = 0$. Größter Wert $\frac{9}{2}$, kleinster Wert $-\frac{9}{2}$`, q: GLOBAL },
        { denk: r`Monotonie zusammenfassen: Auf welchen Teilintervallen von $[-3; 3]$ ist $f' \ge 0$ bzw. $\le 0$?`, t: r`$f$ ist monoton fallend in $\left[-3; -\frac{3}{\sqrt{2}}\right]$, monoton wachsend in $\left[-\frac{3}{\sqrt{2}}; \frac{3}{\sqrt{2}}\right]$ und monoton fallend in $\left[\frac{3}{\sqrt{2}}; 3\right]$`, q: MONO },
      ],
      plotLoesung: {
        x: [-3.4, 3.4], y: [-5, 5], u: 30, grid: 1,
        fns: [{ f: (x) => x * Math.sqrt(Math.max(0, 9 - x * x)), from: -3, to: 3 }],
        points: [[-3 / Math.SQRT2, -4.5], [3 / Math.SQRT2, 4.5], [-3, 0], [3, 0]],
        alt: 'Graph von x·√(9 − x²) auf [−3; 3] mit Tiefpunkt (−2,12; −4,5) und Hochpunkt (2,12; 4,5)',
      },
      ergebnis: r`lokales und globales Maximum $\left(\frac{3\sqrt{2}}{2}; \frac{9}{2}\right)$, lokales und globales Minimum $\left(-\frac{3\sqrt{2}}{2}; -\frac{9}{2}\right)$; fallend in $\left[-3; -\frac{3}{\sqrt{2}}\right]$, wachsend in $\left[-\frac{3}{\sqrt{2}}; \frac{3}{\sqrt{2}}\right]$, fallend in $\left[\frac{3}{\sqrt{2}}; 3\right]$`,
      fehler: [
        r`Bei $h'$ die innere Ableitung $-2x$ vergessen.`,
        r`Beim Zusammenfassen $\sqrt{9 - x^2} \cdot \sqrt{9 - x^2} = 9 - x^2$ nicht nutzen und mit Doppelbrüchen weiterrechnen.`,
        r`Die Randwerte $f(\pm 3) = 0$ nicht vergleichen.`,
      ],
    },

    // ---------------- Präsenzübung 08 (08.12.2026, vom Foto der Folie) ----------------
    {
      id: 'ue08-p1a',
      typ: 'aufgabe',
      teil: 'praesenz',
      nr: 'P1 a)',
      thema: 'Integrale',
      quelle: 'Präsenzübung 08, Aufgabe 1 a',
      herkunft: 'claude',
      rezept: 'vl17-vorgehen',
      frage: r`Bilde mit einer geeigneten Substitution: $\displaystyle\int \tan(x)\,dx$`,
      tipps: [r`$\tan(x) = \frac{\sin(x)}{\cos(x)}$ (so auch an der Folie notiert).`, r`$z = \cos(x)$, dann ist $z' = -\sin(x)$.`, r`Es bleibt $-\int \frac{1}{z}\,dz$.`],
      schritte: [
        { denk: r`$\tan$ steht nicht in der Tabelle der Grundintegrale. Wie kannst du $\tan(x)$ anders schreiben?`, t: r`$\int \tan(x)\,dx = \int \dfrac{\sin(x)}{\cos(x)}\,dx$`, q: r`VL 9: $\tan(x) = \frac{\sin(x)}{\cos(x)}$` },
        { denk: r`Welcher Teil ist die innere Funktion? Tipp: Die Ableitung von $\cos(x)$ steht (bis aufs Vorzeichen) im Zähler.`, t: r`$z(x) = \cos(x) \Rightarrow \dfrac{dz}{dx} = -\sin(x) \Leftrightarrow dx = \dfrac{dz}{-\sin(x)}$`, q: LEIBNIZ },
        { denk: r`$z$ und $dx$ einsetzen. Was kürzt sich weg?`, t: r`$\int \dfrac{\sin(x)}{z} \cdot \dfrac{dz}{-\sin(x)} = -\int \dfrac{1}{z}\,dz$`, w: r`$\sin(x)$ kürzt sich, das Minus kommt vors Integral.` },
        { denk: r`Welches Grundintegral ist $\int \frac{1}{z}\,dz$? Dann zurück-substituieren.`, t: r`$= -\ln|z| + c = -\ln|\cos(x)| + c$, $c \in \mathbb{R}$`, w: r`Probe: $(-\ln|\cos x|)' = -\frac{1}{\cos x} \cdot (-\sin x) = \tan(x)$ ✓`, q: r`VL 16, Folie 9: $\int \frac{1}{z}\,dz = \ln|z| + c$` },
      ],
      ergebnis: r`$\int \tan(x)\,dx = -\ln|\cos(x)| + c$`,
      fehler: [r`Das Minus aus $(\cos x)' = -\sin x$ verlieren.`, r`$\int \frac{1}{z}\,dz = z^0$: Für $\frac{1}{z}$ gilt die Potenzregel nicht, es ist $\ln|z|$.`],
    },
    {
      id: 'ue08-p1b',
      typ: 'aufgabe',
      teil: 'praesenz',
      nr: 'P1 b)',
      thema: 'Integrale',
      quelle: 'Präsenzübung 08, Aufgabe 1 b',
      herkunft: 'claude',
      rezept: 'vl17-vorgehen',
      frage: r`Berechne mit einer geeigneten Substitution: $\displaystyle\int_1^{e^5} \frac{\ln(x^2)}{x}\,dx$`,
      tipps: [r`Erst umformen: $\ln(x^2) = 2\ln(x)$.`, r`Dann wie in VL 17, Beispiel 3: $z = \ln(x)$, $dx = x\,dz$.`, r`$\ln(e^5) = 5$, $\ln(1) = 0$.`],
      schritte: [
        { denk: r`Kann man $\ln(x^2)$ vorher einfacher schreiben?`, t: r`$\int \dfrac{\ln(x^2)}{x}\,dx = \int \dfrac{2\ln(x)}{x}\,dx = 2\int \ln(x) \cdot \dfrac{1}{x}\,dx$`, q: LOGGESETZ },
        { denk: r`Welche innere Funktion hat ihre Ableitung als Faktor dabei?`, t: r`$z(x) = \ln(x) \Rightarrow \dfrac{dz}{dx} = \dfrac{1}{x} \Leftrightarrow x\,dz = dx$`, q: LEIBNIZ },
        { denk: r`Einsetzen, vereinfachen, in $z$ integrieren, zurück-substituieren.`, t: r`$2\int \dfrac{z}{x} \cdot x\,dz = 2\int z\,dz = z^2 + c = (\ln(x))^2 + c$`, q: POTENZ_INT },
        { denk: r`Grenzen einsetzen. Was ist $\ln(e^5)$?`, t: r`$\left[(\ln(x))^2\right]_1^{e^5} = (\ln(e^5))^2 - (\ln(1))^2 = 5^2 - 0 = 25$`, w: r`Ohne Umformung geht es auch mit $z = \ln(x^2)$: Dann ist $dx = \frac{x}{2}\,dz$ und man erhält $\frac{1}{4}(\ln(x^2))^2$, also wieder $\frac{100}{4} = 25$.`, q: HAUPT },
      ],
      ergebnis: r`$25$`,
      fehler: [r`$\ln(x^2) = (\ln x)^2$ setzen: Das Quadrat steht im Logarithmus, also $2\ln(x)$.`],
    },
    {
      id: 'ue08-p1c',
      typ: 'aufgabe',
      teil: 'praesenz',
      nr: 'P1 c)',
      thema: 'Integrale',
      quelle: 'Präsenzübung 08, Aufgabe 1 c',
      herkunft: 'claude',
      rezept: 'vl17-vorgehen',
      frage: r`Bilde mit einer geeigneten Substitution: $\displaystyle\int e^x \cdot \sqrt{e^x + 1}\,dx$`,
      tipps: [r`Innere Funktion: was unter der Wurzel steht, $z = e^x + 1$.`, r`$z' = e^x$ steht genau als Faktor davor.`],
      schritte: [
        { denk: r`Wo steckt die verkettete Funktion, und ist die Ableitung der inneren Funktion als Faktor dabei?`, t: r`$z(x) = e^x + 1 \Rightarrow \dfrac{dz}{dx} = e^x \Leftrightarrow dx = \dfrac{dz}{e^x}$`, q: LEIBNIZ },
        { denk: r`Einsetzen. Was kürzt sich weg?`, t: r`$\int e^x \cdot \sqrt{z} \cdot \dfrac{dz}{e^x} = \int \sqrt{z}\,dz = \int z^{\frac{1}{2}}\,dz$`, q: WURZEL },
        { denk: r`Potenzregel fürs Integrieren: Exponent $+1$, durch den neuen Exponenten teilen.`, t: r`$= \dfrac{2}{3}z^{\frac{3}{2}} + c$`, w: r`$\frac{1}{2} + 1 = \frac{3}{2}$, durch $\frac{3}{2}$ teilen heißt mal $\frac{2}{3}$.`, q: POTENZ_INT },
        { denk: r`Zurück-substituieren.`, t: r`$= \dfrac{2}{3}(e^x + 1)^{\frac{3}{2}} + c = \dfrac{2}{3}\sqrt{(e^x + 1)^3} + c$, $c \in \mathbb{R}$`, w: r`Probe: $\left(\frac{2}{3}(e^x + 1)^{\frac{3}{2}}\right)' = (e^x + 1)^{\frac{1}{2}} \cdot e^x$ ✓` },
      ],
      ergebnis: r`$\dfrac{2}{3}\sqrt{(e^x + 1)^3} + c$`,
    },
  ],

  formelblatt: [],
};
