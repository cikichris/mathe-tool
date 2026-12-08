// Vorlesung 16 (01.12.2026) durchgehen: Stammfunktionen, Integrale, Hauptsatz
const r = String.raw;

export default {
  unit: 'vl16',
  abschnitte: [
    {
      id: 'vl16-d01',
      folien: '4–5',
      titel: 'Stammfunktionen',
      folie: r`Eine **Stammfunktion** von $f$ auf $I = (a, b)$ ist eine differenzierbare Funktion $F$ mit $F'(x) = f(x)$ für alle $x \in I$.

Beispiel: $f: \mathbb{R} \to \mathbb{R}$, $f(x) = x^2$`,
      notizen: [
        { t: r`$F_1: \mathbb{R} \to \mathbb{R}$, $F_1(x) = \frac{1}{3}x^3$ ist **eine** Stammfunktion zu $f$, denn $F_1'(x) = x^2$`, w: r`„eine“ ist unterstrichen: Es gibt mehrere.` },
        { t: r`$F_2: \mathbb{R} \to \mathbb{R}$, $F_2(x) = \frac{1}{3}x^3 + 4$ ist auch eine Stammfunktion zu $f$, denn $F_2'(x) = x^2$`, w: r`Die $+4$ fällt beim Ableiten weg.` },
        { t: r`Menge aller Stammfunktionen zu $f$: $F(x) = \frac{1}{3}x^3 + c$, $c \in \mathbb{R}$` },
      ],
      kern: r`Stammfunktion = rückwärts ableiten. Sie ist nur bis auf eine Konstante $c$ bestimmt.`,
      check: { frage: r`Eine Stammfunktion von $f(x) = 3x^2$?`, antwort: r`Zum Beispiel $F(x) = x^3$, allgemein $x^3 + c$.` },
      karten: ['vl16-stammfunktion'],
    },
    {
      id: 'vl16-d02',
      folien: '6–7',
      titel: 'Das unbestimmte Integral',
      folie: r`Das **unbestimmte Integral** über $f$ ist die Menge **aller** Stammfunktionen von $f$ auf $I$. Schreibweise: $\int f(x)\,dx$.

Beispiele: 1) $f(x) = x^4$ 2) $f: (0; \infty) \to \mathbb{R}$, $f(x) = \frac{1}{\sqrt{x}}$`,
      notizen: [
        { t: r`Zu dem Beispiel: $\int x^2\,dx = \frac{1}{3}x^3 + c$, $c \in \mathbb{R}$` },
        { t: r`1) $\int x^4\,dx = \frac{1}{5}x^5 + c$, $c \in \mathbb{R}$`, w: r`Exponent um 1 erhöhen, durch den neuen Exponenten teilen.` },
        { t: r`2) $f(x) = \frac{1}{\sqrt{x}} = x^{-\frac{1}{2}}$, $\ \int x^{-\frac{1}{2}}\,dx = 2x^{\frac{1}{2}} + c = 2\sqrt{x} + c$, $c \in \mathbb{R}$`, w: r`Erst als Potenz schreiben. $-\frac{1}{2} + 1 = \frac{1}{2}$, und $\frac{1}{1/2} = 2$.` },
      ],
      kern: r`$\int f(x)\,dx$ = alle Stammfunktionen, deshalb immer „$+ c$“.`,
      karten: ['vl16-unbestimmt', 'vl16-unbestimmt-aufgabe'],
    },
    {
      id: 'vl16-d03',
      folien: '8–10',
      titel: r`Potenzregel, $\frac{1}{x}$ und Grundintegrale`,
      folie: r`$\int x^r\,dx = \frac{1}{r + 1}x^{r+1} + c$ für $r \ne -1$. $\ \int \frac{1}{x}\,dx = \ln(x) + c$ auf $(0; \infty)$ bzw. $\ln|x| + c$ auf $\mathbb{R} \setminus \{0\}$.

Tabelle der Grundintegrale: $\sin \to -\cos$, $\cos \to \sin$, $\frac{1}{\cos^2} \to \tan$, $e^x \to e^x$, $e^{-x} \to -e^{-x}$, $a^x \to \frac{1}{\ln a}a^x$, $\frac{1}{1 + x^2} \to \arctan$, $\frac{1}{\sqrt{1 - x^2}} \to \arcsin$, $-\frac{1}{\sqrt{1 - x^2}} \to \arccos$`,
      kern: r`Die Grundintegrale sind die Ableitungstabelle rückwärts. Fehlerquelle Nummer 1: $\int \sin(x)\,dx = -\cos(x) + c$.`,
      check: { frage: r`Warum gilt die Potenzregel nicht für $r = -1$?`, antwort: r`Man müsste durch $r + 1 = 0$ teilen. Für $\frac{1}{x}$ gibt es stattdessen $\ln|x|$.` },
      karten: ['vl16-potenzregel-int', 'vl16-grundintegrale', 'vl16-sin-mc'],
    },
    {
      id: 'vl16-d04',
      folien: '11–12',
      titel: 'Linearität mit Beispielen',
      folie: r`$\int k \cdot f(x)\,dx = k \cdot \int f(x)\,dx$ und $\int (f(x) + g(x))\,dx = \int f(x)\,dx + \int g(x)\,dx$.

Beispiele: 1) $9x^2 - 6x + 1$ 2) $\pi\cos(x) + 8x^3$ 3) $-3e^x + 2e^{-x}$`,
      notizen: [
        { t: r`1) $\int (9x^2 - 6x + 1)\,dx = 3x^3 - 3x^2 + x + c$, $c \in \mathbb{R}$`, w: r`$9 \cdot \frac{1}{3} = 3$, $6 \cdot \frac{1}{2} = 3$, $\int 1\,dx = x$.` },
        { t: r`2) $\int (\pi \cdot \cos(x) + 8x^3)\,dx = \pi \cdot \sin(x) + 2x^4 + c$, $c \in \mathbb{R}$`, w: r`$\pi$ ist ein konstanter Faktor, $8 \cdot \frac{1}{4} = 2$.` },
        { t: r`3) $\int (-3e^x + 2e^{-x})\,dx = -3e^x - 2e^{-x} + c$, $c \in \mathbb{R}$`, w: r`$\int e^{-x}\,dx = -e^{-x}$, also $2 \cdot (-e^{-x})$.` },
      ],
      kern: r`Summen gliedweise integrieren, konstante Faktoren bleiben stehen.`,
      karten: ['vl16-linearitaet', 'vl16-unbestimmt-trig-exp'],
    },
    {
      id: 'vl16-d05',
      folien: '14–15',
      titel: 'Bestimmtes Integral: die Badewanne',
      folie: r`Eine Minute lang fließen 10 l/min in eine leere Wanne, danach 1,5 Minuten lang 5 l/min ab. Wie viel Wasser ist nach 2,5 Minuten drin?

Geometrische Bedeutung: $\int_a^b f(x)\,dx$ ist die **Bilanz orientierter Flächen**: oberhalb der $x$-Achse positiv, unterhalb negativ.`,
      notizen: [
        { t: r`Wasserzufluss: $10\ \text{l/min} \cdot 1\ \text{min} = 10\ \text{l}$`, w: r`Gelbe Fläche über der Zeitachse.` },
        { t: r`Wasserabfluss: $5\ \text{l/min} \cdot 1{,}5\ \text{min} = 7{,}5\ \text{l}$`, w: r`Grüne Fläche unter der Zeitachse.` },
        { t: r`$\Rightarrow$ Wassermenge nach 2,5 min: $10\ \text{l} - 7{,}5\ \text{l} = 2{,}5\ \text{l}$`, w: r`Fläche oben minus Fläche unten: Das ist die Idee des bestimmten Integrals.` },
      ],
      plot: {
        x: [-0.3, 3], y: [-6.5, 11.5], u: 22, grid: 1,
        polygons: [[[0, 0], [0, 10], [1, 10], [1, 0]], [[1, 0], [1, -5], [2.5, -5], [2.5, 0]]],
        alt: 'Zuflussgeschwindigkeit: Rechteck der Höhe 10 von 0 bis 1, Rechteck der Höhe −5 von 1 bis 2,5',
      },
      kern: r`Das bestimmte Integral zählt Flächen über der Achse positiv und darunter negativ.`,
      karten: ['vl16-badewanne', 'vl16-flaechenbilanz'],
    },
    {
      id: 'vl16-d06',
      folien: '17–18 und Notizseite',
      titel: r`Hauptsatz, Beispiel 1: $\int_0^1 2x\,dx$`,
      folie: r`**Hauptsatz:** Ist $F$ eine Stammfunktion von $f$, dann gilt $\int_a^b f(x)\,dx = F(b) - F(a)$.`,
      notizen: [
        { t: r`$\int_0^1 2x\,dx = \big[x^2\big]_0^1 = 1^2 - 0^2 = 1$`, w: r`Eckige Klammer mit Grenzen: obere einsetzen, minus untere einsetzen.` },
        { t: r`Was würde passieren, wenn wir eine andere Stammfunktion nehmen würden? $\ \int_0^1 2x\,dx = \big[x^2 + 1\big]_0^1 = 1^2 + 1 - (0^2 + 1) = 1$`, w: r`Dasselbe Ergebnis: Die Konstante hebt sich beim Minus weg. Deshalb lässt man beim bestimmten Integral das $c$ weg.` },
        { t: r`Skizze: $y = 2x$, Fläche zwischen 0 und 1 ist ein Dreieck mit Flächeninhalt 1 FE`, w: r`FE = Flächeneinheiten. $\frac{1}{2} \cdot 1 \cdot 2 = 1$.` },
      ],
      kern: r`$\int_a^b f(x)\,dx = F(b) - F(a)$, mit irgendeiner Stammfunktion.`,
      karten: ['vl16-hauptsatz'],
    },
    {
      id: 'vl16-d07',
      folien: '18 und Notizseite',
      titel: r`Beispiele 2 und 3: $\cos(x)$ über verschiedene Intervalle`,
      folie: r`2) $\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}} \cos(x)\,dx$ 3) $\int_0^{\pi} \cos(x)\,dx$`,
      notizen: [
        { t: r`2) $\big[\sin(x)\big]_{-\frac{\pi}{2}}^{\frac{\pi}{2}} = \sin\left(\frac{\pi}{2}\right) - \sin\left(-\frac{\pi}{2}\right) = 1 - (-1) = 2$`, w: r`Fläche mit Flächeninhalt 2 FE, ganz oberhalb der Achse.` },
        { t: r`3) $\big[\sin(x)\big]_0^{\pi} = \sin(\pi) - \sin(0) = 0 - 0 = 0$` },
        { t: r`Zu 3): Die Flächen ober- und unterhalb der $x$-Achse sind gleich groß, d. h. die Bilanz ist 0.`, w: r`Das Integral ist 0, obwohl Fläche da ist. Will man den Flächeninhalt, muss man die Teile getrennt rechnen.` },
      ],
      plot: {
        x: [-2, 3.6], y: [-1.4, 1.5], u: 44, grid: 0.5, pi: true,
        fns: [{ f: (x) => Math.cos(x) }],
        alt: 'Cosinuskurve von −π/2 bis π',
      },
      kern: r`Das bestimmte Integral ist eine Bilanz und kann 0 sein, auch wenn Fläche da ist.`,
      check: { frage: r`$\int_0^{2\pi} \sin(x)\,dx = ?$`, antwort: r`$\big[-\cos(x)\big]_0^{2\pi} = -1 - (-1) = 0$` },
      karten: ['vl16-hauptsatz-aufgabe'],
    },
    {
      id: 'vl16-d08',
      folien: '19 und Notizseite',
      titel: 'Rechenregeln für das bestimmte Integral',
      folie: r`$\int_a^b f = \int_a^c f + \int_c^b f$; $\ \int_b^a f = -\int_a^b f$; $\ \int_a^b (f \pm g) = \int_a^b f \pm \int_a^b g$; $\ \int_a^b c \cdot f = c \cdot \int_a^b f$`,
      notizen: [
        { t: r`Farbig markiert: In der ersten Regel passen die Grenzen zusammen: $a$ bis $c$ und $c$ bis $b$ ergibt $a$ bis $b$.` },
        { t: r`z. B. $\int_{\frac{\pi}{2}}^{0} \cos(x)\,dx = \big[\sin(x)\big]_{\frac{\pi}{2}}^{0} = \sin(0) - \sin\left(\frac{\pi}{2}\right) = 0 - 1 = -1$` },
        { t: r`$\int_0^{\frac{\pi}{2}} \cos(x)\,dx = \big[\sin(x)\big]_0^{\frac{\pi}{2}} = \sin\left(\frac{\pi}{2}\right) - \sin(0) = 1 - 0 = 1$`, w: r`Grenzen vertauschen dreht das Vorzeichen.` },
      ],
      kern: r`Intervalle lassen sich aufteilen, und Grenzen tauschen dreht das Vorzeichen.`,
      karten: ['vl16-rechenregeln', 'vl16-grenzen-mc'],
    },
  ],
};
