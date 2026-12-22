// Übungsblatt 10 (Besprechung 05.01.2027): quadratische Gleichungen in C, Differentialgleichungen
const r = String.raw;

const DISK = r`VL 19, Folie 14: $D = \left(\frac{p}{2}\right)^2 - q$; $D > 0$ zwei reelle, $D = 0$ doppelte, $D < 0$ zwei komplex konjugierte Lösungen $-\frac{p}{2} \pm i\sqrt{-D}$`;
const TRENNUNG = r`VL 20, Folie 11 (Trennung der Variablen): $\frac{dy}{dx}$ einsetzen, Variablen trennen, integrieren, nach $y$ auflösen`;
const EXP1 = r`VL 20, Folie 14: $y' + \alpha y = 0 \Rightarrow y = c \cdot e^{-\alpha x}$`;
const EXP2 = r`VL 20, Folie 16: $y' + p(x)\,y = 0 \Rightarrow y = c \cdot e^{-\int p(x)\,dx}$`;
const POTENZ_INT = r`VL 16, Folie 8: $\int x^r\,dx = \frac{1}{r + 1}x^{r+1} + c$`;
const LN_INT = r`VL 16, Folie 10 (Grundintegrale): $\int \frac{1}{x}\,dx = \ln|x| + c$`;
const SUBST = r`VL 17, Folie 8 (Integration durch Substitution)`;

export default {
  id: 'ue10',
  art: 'uebung',
  nummer: 10,
  datum: '2027-01-05',
  besprechung: ['2027-01-05'],
  titel: 'Quadratische Gleichungen in ℂ und Differentialgleichungen',
  ueberblick: r`Aufgaben 1 bis 4 mit den offiziellen Lösungen aus campUAS (bei Aufgabe 2 nur das Ergebnis, der Weg ist von Claude). Aufgaben 5 und 6 (Besprechung in der Übung am 05.01.) sind von Claude gelöst und mit dem Computer nachgerechnet.`,

  karten: [
    // ---------------- Aufgabe 1 ----------------
    {
      id: 'ue10-a1-reell',
      typ: 'aufgabe',
      thema: 'Komplexe Zahlen',
      quelle: 'Übung 10, Aufgabe 1 a, d, g',
      herkunft: 'offiziell',
      rezept: 'vl19-diskriminante',
      frage: r`Entscheide mit der Diskriminante, welche Art von Lösungen es gibt, und berechne sie:
a) $x^2 + 2x - 8 = 0$ $\quad$ d) $x^2 + 3x - 4 = 0$ $\quad$ g) $x^2 + 10x - 24 = 0$`,
      tipps: [r`$D = \left(\frac{p}{2}\right)^2 - q$. Bei negativem $q$ wird $-q$ positiv.`],
      schritte: [
        { t: r`a) $D = 1^2 - (-8) = 9 > 0$: zwei reelle Lösungen $x_{1/2} = -1 \pm 3$, also $x_1 = 2$, $x_2 = -4$`, q: DISK },
        { t: r`d) $D = \left(\frac{3}{2}\right)^2 - (-4) = 2{,}25 + 4 = 6{,}25 > 0$: $x_{1/2} = -1{,}5 \pm 2{,}5$, also $x_1 = 1$, $x_2 = -4$` },
        { t: r`g) $D = 5^2 - (-24) = 49 > 0$: $x_{1/2} = -5 \pm 7$, also $x_1 = 2$, $x_2 = -12$` },
      ],
      ergebnis: r`a) $2; -4$ $\quad$ d) $1; -4$ $\quad$ g) $2; -12$ (jeweils zwei verschiedene reelle Lösungen)`,
    },
    {
      id: 'ue10-a1-doppelt',
      typ: 'aufgabe',
      thema: 'Komplexe Zahlen',
      quelle: 'Übung 10, Aufgabe 1 b, f, h, i',
      herkunft: 'offiziell',
      rezept: 'vl19-diskriminante',
      frage: r`Entscheide mit der Diskriminante, welche Art von Lösungen es gibt, und berechne sie:
b) $x^2 - 8x + 16 = 0$ $\quad$ f) $x^2 + 20x + 100 = 0$ $\quad$ h) $x^2 - 6x + 9 = 0$ $\quad$ i) $2x^2 + 20x + 50 = 0$`,
      tipps: [r`i) erst durch 2 teilen.`, r`$D = 0$: doppelte Lösung $-\frac{p}{2}$.`],
      schritte: [
        { t: r`b) $D = (-4)^2 - 16 = 0$: doppelte Lösung $x_1 = x_2 = 4$`, q: DISK },
        { t: r`f) $D = 10^2 - 100 = 0$: $x_1 = x_2 = -10$` },
        { t: r`h) $D = (-3)^2 - 9 = 0$: $x_1 = x_2 = 3$` },
        { t: r`i) $2x^2 + 20x + 50 = 0 \Leftrightarrow x^2 + 10x + 25 = 0$; $D = 25 - 25 = 0$: $x_1 = x_2 = -5$`, w: r`Normieren nicht vergessen. Alle vier sind binomische Formeln, z. B. $(x - 4)^2 = 0$.` },
      ],
      ergebnis: r`b) $4$ $\quad$ f) $-10$ $\quad$ h) $3$ $\quad$ i) $-5$ (jeweils doppelte reelle Lösung)`,
    },
    {
      id: 'ue10-a1-komplex',
      typ: 'aufgabe',
      thema: 'Komplexe Zahlen',
      quelle: 'Übung 10, Aufgabe 1 c, e, j',
      herkunft: 'offiziell',
      rezept: 'vl19-diskriminante',
      frage: r`Entscheide mit der Diskriminante, welche Art von Lösungen es gibt, und berechne sie:
c) $x^2 + 4x + 13 = 0$ $\quad$ e) $x^2 + 4x + 20 = 0$ $\quad$ j) $3x^2 + 48 = 0$`,
      tipps: [r`$D < 0$: $x_{1/2} = -\frac{p}{2} \pm i\sqrt{-D}$.`, r`j) durch 3 teilen, $p = 0$.`],
      schritte: [
        { t: r`c) $D = 2^2 - 13 = -9 < 0$: $x_{1/2} = -2 \pm i \cdot \sqrt{9} = -2 \pm 3i$`, q: DISK },
        { t: r`e) $D = 4 - 20 = -16 < 0$: $x_{1/2} = -2 \pm i \cdot 4$` },
        { t: r`j) $3x^2 + 48 = 0 \Leftrightarrow x^2 + 16 = 0$; $D = 0 - 16 = -16 < 0$: $x_{1/2} = \pm 4i$` },
      ],
      ergebnis: r`c) $-2 \pm 3i$ $\quad$ e) $-2 \pm 4i$ $\quad$ j) $\pm 4i$ (jeweils zwei komplex konjugierte Lösungen)`,
      fehler: [r`$\sqrt{-D}$ vergessen und $\sqrt{D}$ mit negativem $D$ ausrechnen wollen.`],
    },

    // ---------------- Aufgabe 2 ----------------
    {
      id: 'ue10-a2',
      typ: 'aufgabe',
      thema: 'Differentialgleichungen',
      quelle: 'Übung 10, Aufgabe 2 (Ergebnis offiziell, Weg von Claude)',
      herkunft: 'claude',
      rezept: 'vl20-trennung',
      frage: r`Löse $y' = \cos(x) \cdot y$ mit Trennung der Variablen (ohne Exponentialansatz).`,
      tipps: [r`Fall $y \ne 0$: $\frac{1}{y}\,dy = \cos(x)\,dx$.`, r`$\ln|y| = \sin(x) + C$, dann $e^{(\ldots)}$.`],
      schritte: [
        { t: r`$\frac{dy}{dx} = \cos(x) \cdot y \Leftrightarrow dy = \cos(x) \cdot y\,dx$`, q: TRENNUNG },
        { t: r`1. Fall $y \ne 0$: $\int \frac{1}{y}\,dy = \int \cos(x)\,dx \Leftrightarrow \ln|y| = \sin(x) + C$`, q: LN_INT },
        { t: r`$\Leftrightarrow |y| = e^{\sin(x) + C} = e^C \cdot e^{\sin(x)} \Leftrightarrow y = \pm e^C \cdot e^{\sin(x)} = c \cdot e^{\sin(x)}$, $c \in \mathbb{R} \setminus \{0\}$` },
        { t: r`2. Fall $y = 0$: $y' = 0 = \cos(x) \cdot 0$ ✓. Zusammengefasst: $y(x) = c \cdot e^{\sin(x)}$, $c \in \mathbb{R}$`, w: r`Kontrolle mit Exponentialansatz 2: $y' - \cos(x)\,y = 0$, $p(x) = -\cos(x)$, $y = c \cdot e^{\int \cos(x)\,dx} = c \cdot e^{\sin(x)}$ ✓` },
      ],
      ergebnis: r`$y(x) = c \cdot e^{\sin(x)}$, $c \in \mathbb{R}$`,
    },

    // ---------------- Aufgabe 3 ----------------
    {
      id: 'ue10-a3ab',
      typ: 'aufgabe',
      thema: 'Differentialgleichungen',
      quelle: 'Übung 10, Aufgabe 3 a, b (nach Koch und Stämpfle)',
      herkunft: 'offiziell',
      rezept: 'vl20-trennung',
      frage: r`Löse mit Trennung der Variablen: a) $yy' - e^{2x} = 0$ $\quad$ b) $y'\tan(x) - 2\sqrt{y} = 0$`,
      tipps: [r`a) $y\,dy = e^{2x}\,dx$.`, r`b) $\frac{1}{2\sqrt{y}}\,dy = \frac{1}{\tan(x)}\,dx$, und $\frac{1}{\tan(x)} = \frac{\cos(x)}{\sin(x)}$ mit $z = \sin(x)$.`],
      schritte: [
        { t: r`a) $y\frac{dy}{dx} = e^{2x} \Leftrightarrow y\,dy = e^{2x}\,dx \Leftrightarrow \frac{1}{2}y^2 = \frac{1}{2}e^{2x} + C$`, q: TRENNUNG + '. ' + POTENZ_INT },
        { t: r`$\Leftrightarrow y^2 = e^{2x} + 2C \Leftrightarrow y = \pm\sqrt{e^{2x} + 2C}$`, w: r`$\cdot 2$, dann $\pm\sqrt{\ }$.` },
        { t: r`b) Fall $y \ne 0$: $\frac{dy}{dx} = \frac{2\sqrt{y}}{\tan(x)} \Leftrightarrow \int \frac{1}{2\sqrt{y}}\,dy = \int \frac{\cos(x)}{\sin(x)}\,dx$`, w: r`$\left(\sqrt{y}\right)' = \frac{1}{2\sqrt{y}}$, also ist links die Stammfunktion $\sqrt{y}$.` },
        { t: r`$\Leftrightarrow \sqrt{y} = \ln|\sin(x)| + C \Rightarrow y = (\ln|\sin(x)| + C)^2$`, w: r`Rechts Substitution $z = \sin(x)$: $\int \frac{1}{z}\,dz = \ln|z|$.`, q: SUBST },
        { t: r`Fall $y = 0$: $0 \cdot \tan(x) - 2\sqrt{0} = 0$ ✓. $y = 0$ ist eine **singuläre Lösung**: Sie lässt sich nicht mit den anderen zusammenfassen.` },
      ],
      ergebnis: r`a) $y = \pm\sqrt{e^{2x} + 2C}$ $\quad$ b) $y = (\ln|\sin(x)| + C)^2$ und $y = 0$ $\quad (C \in \mathbb{R})$`,
    },
    {
      id: 'ue10-a3cd',
      typ: 'aufgabe',
      thema: 'Differentialgleichungen',
      quelle: 'Übung 10, Aufgabe 3 c, d (nach Koch und Stämpfle)',
      herkunft: 'offiziell',
      rezept: 'vl20-trennung',
      frage: r`Löse mit Trennung der Variablen: c) $x^3\,dx + (y + 1)^2\,dy = 0$ $\quad$ d) $e^{yy'} - x = 0$`,
      tipps: [r`c) Ist schon fast getrennt: $(y + 1)^2\,dy = -x^3\,dx$.`, r`d) Erst $\ln$: $yy' = \ln(x)$. $\int \ln(x)\,dx = x\ln(x) - x$.`],
      schritte: [
        { t: r`c) $(y + 1)^2\,dy = -x^3\,dx \Leftrightarrow \frac{1}{3}(y + 1)^3 = -\frac{1}{4}x^4 + \tilde{C}$`, w: r`Links Substitution $z = y + 1$.`, q: SUBST },
        { t: r`$\Leftrightarrow (y + 1)^3 = -\frac{3}{4}x^4 + C \Leftrightarrow y = -1 + \sqrt[3]{-\frac{3}{4}x^4 + C}$`, w: r`$C = 3\tilde{C}$ umbenannt.` },
        { t: r`d) $e^{yy'} = x \Leftrightarrow yy' = \ln(x) \Leftrightarrow y\,dy = \ln(x)\,dx$`, w: r`$\ln$ auf beiden Seiten.` },
        { t: r`$\Leftrightarrow \frac{1}{2}y^2 = x\ln(x) - x + \tilde{C} \Leftrightarrow y = \pm\sqrt{2x\ln(x) - 2x + C}$`, q: r`VL 19, Folie 4: $\int \ln(x)\,dx = x\ln(x) - x + c$ (hergeleitet in VL 18 mit partieller Integration)` },
      ],
      ergebnis: r`c) $y = -1 + \sqrt[3]{-\frac{3}{4}x^4 + C}$ $\quad$ d) $y = \pm\sqrt{2x\ln(x) - 2x + C}$`,
    },

    // ---------------- Aufgabe 4 ----------------
    {
      id: 'ue10-a4',
      typ: 'aufgabe',
      thema: 'Differentialgleichungen',
      quelle: 'Übung 10, Aufgabe 4',
      herkunft: 'offiziell',
      rezept: 'vl20-exp2',
      frage: r`a) Zeige mit Trennung der Variablen, dass $y' + p(x) \cdot y = 0$ die allgemeine Lösung $y(x) = c \cdot e^{-\int p(x)\,dx}$, $c \in \mathbb{R}$, hat.
b) Wie vereinfacht sich die Formel für $p(x) = \alpha \in \mathbb{R}$?`,
      tipps: [r`$dy = -p(x) \cdot y\,dx$, Fall $y \ne 0$ und $y = 0$.`],
      schritte: [
        { t: r`$\frac{dy}{dx} = -p(x) \cdot y \Leftrightarrow dy = -p(x) \cdot y\,dx$`, q: TRENNUNG },
        { t: r`1. Fall $y \ne 0$: $\int \frac{1}{y}\,dy = \int -p(x)\,dx \Leftrightarrow \ln|y| = -\int p(x)\,dx - \tilde{c}$`, q: LN_INT },
        { t: r`$\Leftrightarrow |y| = e^{-\tilde{c}} \cdot e^{-\int p(x)\,dx} \Leftrightarrow y = \pm e^{-\tilde{c}} \cdot e^{-\int p(x)\,dx} = c \cdot e^{-\int p(x)\,dx}$, $c \in \mathbb{R} \setminus \{0\}$` },
        { t: r`2. Fall $y = 0$: $0 + p(x) \cdot 0 = 0$ ✓, passt mit $c = 0$ dazu. Also $y(x) = c \cdot e^{-\int p(x)\,dx}$, $c \in \mathbb{R}$.` },
        { t: r`b) $p(x) = \alpha$: $\ y(x) = c \cdot e^{-\int \alpha\,dx} = c \cdot e^{-\alpha x}$, also der erste Exponentialansatz.`, q: EXP1 },
      ],
      ergebnis: r`a) $y = c \cdot e^{-\int p(x)\,dx}$ $\quad$ b) $y = c \cdot e^{-\alpha x}$ $\quad (c \in \mathbb{R})$`,
    },

    // ---------------- Aufgabe 5 (Besprechung) ----------------
    {
      id: 'ue10-a5',
      typ: 'aufgabe',
      teil: 'besprechung',
      nr: '5',
      thema: 'Differentialgleichungen',
      quelle: 'Übung 10, Aufgabe 5',
      herkunft: 'claude',
      rezept: 'vl20-begriffe',
      frage: r`Beim freien Fall ist die Beschleunigung $g \approx 9{,}81\ \frac{\text{m}}{\text{s}^2}$ konstant. Es gilt $v(0) = 0$ und $s(0) = 0$. Bestimme die Geschwindigkeits-Zeit-Funktion $v(t)$ und die Weg-Zeit-Funktion $s(t)$.`,
      tipps: [
        r`Die Beschleunigung ist die Ableitung der Geschwindigkeit: $v'(t) = g$. Das ist eine (sehr einfache) DGL.`,
        r`Integrieren, dann mit $v(0) = 0$ die Konstante bestimmen.`,
        r`Genauso: $s'(t) = v(t)$, integrieren, $s(0) = 0$ einsetzen.`,
      ],
      schritte: [
        { denk: r`Wie hängen Beschleunigung, Geschwindigkeit und Weg über Ableitungen zusammen? Stell eine DGL für $v$ auf.`, t: r`$v'(t) = g$ (Beschleunigung = Ableitung der Geschwindigkeit)`, q: r`VL 14, Folie 16: Ist $s$ der Weg, dann ist $s'$ die Geschwindigkeit und $s''$ die Beschleunigung` },
        { denk: r`Auf beiden Seiten integrieren. Was ist $\int g\,dt$, wenn $g$ eine Konstante ist?`, t: r`$v(t) = \int g\,dt = g \cdot t + c_1$, $c_1 \in \mathbb{R}$`, w: r`Das ist die allgemeine Lösung: alle Geschwindigkeitsverläufe mit Beschleunigung $g$.`, q: POTENZ_INT },
        { denk: r`Welche spezielle Lösung ist gesucht? Setze $t = 0$ ein.`, t: r`$v(0) = g \cdot 0 + c_1 = 0 \Rightarrow c_1 = 0$, also $v(t) = g \cdot t \approx 9{,}81\,t$ (in m/s)`, w: r`Die Anfangsbedingung macht aus der allgemeinen eine spezielle Lösung.` },
        { denk: r`Jetzt der Weg: Welche DGL gilt für $s$?`, t: r`$s'(t) = v(t) = g \cdot t$` },
        { denk: r`Integrieren und mit $s(0) = 0$ die Konstante bestimmen.`, t: r`$s(t) = \int g \cdot t\,dt = \frac{1}{2}g t^2 + c_2$; $\ s(0) = c_2 = 0 \Rightarrow s(t) = \frac{1}{2}g t^2 \approx 4{,}905\,t^2$ (in m)`, q: POTENZ_INT },
        { denk: r`Kurz prüfen: Stimmen Ableitungen und Startwerte?`, t: r`Probe: $s'(t) = g t = v(t)$, $\ v'(t) = g$ ✓, $\ v(0) = s(0) = 0$ ✓`, w: r`Zum Beispiel nach 2 s: $v = 19{,}62$ m/s, $s \approx 19{,}62$ m.` },
      ],
      ergebnis: r`$v(t) = g \cdot t \approx 9{,}81\,t$; $\ s(t) = \frac{1}{2}g t^2 \approx 4{,}905\,t^2$`,
      fehler: [r`Die Integrationskonstante weglassen: Dann sieht man nicht, wofür $v(0) = 0$ gebraucht wird.`],
    },

    // ---------------- Aufgabe 6 (Besprechung) ----------------
    {
      id: 'ue10-a6a',
      typ: 'aufgabe',
      teil: 'besprechung',
      nr: '6 a)',
      thema: 'Differentialgleichungen',
      quelle: 'Übung 10, Aufgabe 6 a (nach Papula)',
      herkunft: 'claude',
      rezept: 'vl20-trennung',
      frage: r`Löse die DGL $x^2 y' = y^2$.`,
      tipps: [
        r`$y' = \frac{y^2}{x^2} = \frac{1}{x^2} \cdot y^2$: trennbar, aber nicht linear (wegen $y^2$), also Trennung der Variablen.`,
        r`Fall $y \ne 0$: $\frac{1}{y^2}\,dy = \frac{1}{x^2}\,dx$; $\int y^{-2}\,dy = -\frac{1}{y}$.`,
        r`Fall $y = 0$ prüfen.`,
      ],
      schritte: [
        { denk: r`Welches Verfahren passt? Geht ein Exponentialansatz, oder stört etwas?`, t: r`$y' = \frac{1}{x^2} \cdot y^2$ ($x \ne 0$): trennbar. Ein Exponentialansatz passt nicht, weil $y^2$ statt $y$ vorkommt.`, q: TRENNUNG },
        { denk: r`$y'$ als $\frac{dy}{dx}$ schreiben und die Variablen trennen. Wodurch musst du teilen, und welcher Fall ist dann extra?`, t: r`1. Fall $y \ne 0$: $\frac{dy}{dx} = \frac{y^2}{x^2} \Leftrightarrow \frac{1}{y^2}\,dy = \frac{1}{x^2}\,dx$` },
        { denk: r`Beide Seiten integrieren. Schreib die Brüche als Potenz.`, t: r`$\int y^{-2}\,dy = \int x^{-2}\,dx \Leftrightarrow -\frac{1}{y} = -\frac{1}{x} + C$, $C \in \mathbb{R}$`, q: POTENZ_INT },
        { denk: r`Nach $y$ auflösen. Tipp: erst mit $-1$ malnehmen, dann auf einen Bruch bringen.`, t: r`$\frac{1}{y} = \frac{1}{x} - C = \frac{1 - Cx}{x} \Leftrightarrow y = \frac{x}{1 - Cx}$`, w: r`Kehrwert auf beiden Seiten. Mit $K = -C$ schreibt man auch $y = \frac{x}{1 + Kx}$.` },
        { denk: r`Jetzt den Fall $y = 0$: Ist das auch eine Lösung? Lässt er sich mit der Formel zusammenfassen?`, t: r`2. Fall $y = 0$: $x^2 \cdot 0 = 0^2$ ✓. $y = 0$ ist eine weitere (singuläre) Lösung; in $\frac{x}{1 - Cx}$ ist sie für kein $C$ enthalten.`, w: r`Wie bei Aufgabe 3 b: nicht zusammenfassbar.` },
        { denk: r`Probe für die allgemeine Lösung.`, t: r`Probe: $y' = \frac{(1 - Cx) - x \cdot (-C)}{(1 - Cx)^2} = \frac{1}{(1 - Cx)^2}$, also $x^2 y' = \frac{x^2}{(1 - Cx)^2} = y^2$ ✓`, q: r`VL 14, Folie 6 (Quotientenregel)` },
      ],
      ergebnis: r`$y = \dfrac{x}{1 - Cx}$, $C \in \mathbb{R}$, und die singuläre Lösung $y = 0$`,
      fehler: [r`$\int y^{-2}\,dy = \ln(y^2)$ rechnen: Nur $\frac{1}{y}$ gibt $\ln$, $y^{-2}$ geht mit der Potenzregel.`, r`Aus $\frac{1}{y} = \frac{1}{x} - C$ einfach $y = x - \frac{1}{C}$ machen: Kehrwert einer Summe ist nicht die Summe der Kehrwerte.`],
    },
    {
      id: 'ue10-a6b',
      typ: 'aufgabe',
      teil: 'besprechung',
      nr: '6 b)',
      thema: 'Differentialgleichungen',
      quelle: 'Übung 10, Aufgabe 6 b (nach Papula)',
      herkunft: 'claude',
      rezept: 'vl20-exp2',
      frage: r`Löse die DGL $y'(1 + x^2) = xy$.`,
      tipps: [
        r`Umstellen: $y' - \frac{x}{1 + x^2} \cdot y = 0$. Das ist die Form $y' + p(x)\,y = 0$.`,
        r`$p(x) = -\frac{x}{1 + x^2}$. $\int \frac{x}{1 + x^2}\,dx = \frac{1}{2}\ln(1 + x^2)$ (Substitution $z = 1 + x^2$).`,
        r`$e^{\frac{1}{2}\ln(1 + x^2)} = \sqrt{1 + x^2}$.`,
      ],
      schritte: [
        { denk: r`Bring die DGL in eine Form, die du kennst. Durch was teilst du, und was steht dann neben $y$?`, t: r`$y'(1 + x^2) = xy \Leftrightarrow y' = \frac{x}{1 + x^2} \cdot y \Leftrightarrow y' - \frac{x}{1 + x^2} \cdot y = 0$`, w: r`$1 + x^2 > 0$, Teilen ist immer erlaubt.` },
        { denk: r`Welcher Exponentialansatz passt? Was ist $p(x)$?`, t: r`Form $y' + p(x)\,y = 0$ mit $p(x) = -\frac{x}{1 + x^2}$: $\ y = c \cdot e^{-\int p(x)\,dx} = c \cdot e^{\int \frac{x}{1 + x^2}\,dx}$`, w: r`Das Minus aus der Formel und das Minus in $p(x)$ heben sich auf.`, q: EXP2 },
        { denk: r`Das Integral $\int \frac{x}{1 + x^2}\,dx$: Welche Substitution bietet sich an?`, t: r`$z = 1 + x^2$, $dx = \frac{dz}{2x}$: $\ \int \frac{x}{z} \cdot \frac{dz}{2x} = \frac{1}{2}\ln|z| = \frac{1}{2}\ln(1 + x^2)$`, w: r`Wie bei Übung 9, Aufgabe 6 d.`, q: SUBST },
        { denk: r`Einsetzen und vereinfachen. Was ist $e^{\frac{1}{2}\ln(a)}$?`, t: r`$y = c \cdot e^{\frac{1}{2}\ln(1 + x^2)} = c \cdot \left(e^{\ln(1 + x^2)}\right)^{\frac{1}{2}} = c \cdot \sqrt{1 + x^2}$, $c \in \mathbb{R}$`, q: r`VL 5, Folie 3: $(a^m)^n = a^{m \cdot n}$; VL 5, Folie 12: $e^{\ln(a)} = a$` },
        { denk: r`Probe: ableiten und einsetzen.`, t: r`$y' = c \cdot \frac{x}{\sqrt{1 + x^2}}$, $\ y'(1 + x^2) = c \cdot x\sqrt{1 + x^2} = x \cdot y$ ✓`, w: r`Mit Trennung der Variablen kommt dasselbe heraus: $\ln|y| = \frac{1}{2}\ln(1 + x^2) + C$.` },
      ],
      ergebnis: r`$y = c \cdot \sqrt{1 + x^2}$, $c \in \mathbb{R}$`,
      fehler: [r`$p(x) = +\frac{x}{1 + x^2}$ ablesen: Dann kommt $\frac{c}{\sqrt{1 + x^2}}$ heraus, und die Probe geht nicht auf.`],
    },
  ],

  formelblatt: [],
};
