// Vorlesung 15 (30.11.2026) durchgehen: Monotonie, lokale und globale Extrema
const r = String.raw;

const f1 = (x) => 2 * x ** 3 - 4 * x + 1;
const s = Math.sqrt(2 / 3);

export default {
  unit: 'vl15',
  abschnitte: [
    {
      id: 'vl15-d01',
      folien: '3–4',
      titel: 'Monotonie',
      folie: r`$f$ heißt **monoton wachsend in $I$**, falls für alle $x_1 < x_2$ in $I$ gilt: $f(x_1) \le f(x_2)$, und **monoton fallend in $I$**, falls $f(x_1) \ge f(x_2)$.

Beispiel: $f(x) = 2x^3 - 4x + 1$ mit Graph.`,
      notizen: [
        { t: r`Am Graphen zwei Stellen $a$ (Hochpunkt) und $b$ (Tiefpunkt) markiert, dort waagerechte Tangenten.`, w: r`Genau an diesen Stellen ändert sich das Monotonieverhalten.` },
        { t: r`$f$ ist monoton wachsend in $(-\infty; a]$, monoton fallend in $[a; b]$ und monoton wachsend in $[b; \infty)$`, w: r`Erst nur vom Graphen abgelesen. Die genauen Werte von $a$ und $b$ kommen auf Folie 6.` },
      ],
      plot: {
        x: [-2, 2], y: [-3, 5], u: 34, grid: 1,
        fns: [{ f: f1 }],
        points: [[-s, f1(-s)], [s, f1(s)]],
        segments: [{ from: [-s - 0.4, f1(-s)], to: [-s + 0.4, f1(-s)] }, { from: [s - 0.4, f1(s)], to: [s + 0.4, f1(s)] }],
        alt: 'Graph von 2x³ − 4x + 1 mit waagerechten Tangenten im Hoch- und im Tiefpunkt',
      },
      kern: r`Monotonie gibt man für Intervalle an. Die Grenzen sind die Stellen mit waagerechter Tangente.`,
      karten: ['vl15-monotonie-def'],
    },
    {
      id: 'vl15-d02',
      folien: '5–6 und Notizseite',
      titel: 'Monotonie mit der ersten Ableitung berechnen',
      folie: r`$f'(x) \ge 0$ für alle $x \in I$ $\Rightarrow$ $f$ monoton wachsend in $I$; $\ f'(x) \le 0$ für alle $x \in I$ $\Rightarrow$ $f$ monoton fallend in $I$.

Beispiel: $f(x) = 2x^3 - 4x + 1$, rechnerische Untersuchung.`,
      notizen: [
        { t: r`$f'(x) = 6x^2 - 4$`, w: r`Potenzregel.` },
        { t: r`$f'(x) = 0 \Leftrightarrow 6x^2 - 4 = 0 \Leftrightarrow 6x^2 = 4 \Leftrightarrow x^2 = \frac{2}{3}$`, w: r`$+4$, dann $:6$.` },
        { t: r`$\Leftrightarrow x_1 = \sqrt{\frac{2}{3}},\ x_2 = -\sqrt{\frac{2}{3}}$`, w: r`$\pm\sqrt{\ }$: beide Vorzeichen.` },
        { t: r`D. h. an diesen beiden Stellen gibt es waagerechte Tangenten.`, w: r`Im Bild ist $f'$ rot eingezeichnet: Wo die rote Kurve die $x$-Achse schneidet, hat die grüne waagerechte Tangenten.` },
        { t: r`Intervalle: $\left(-\infty; -\sqrt{\frac{2}{3}}\right]$, $\left[-\sqrt{\frac{2}{3}}; \sqrt{\frac{2}{3}}\right]$, $\left[\sqrt{\frac{2}{3}}; \infty\right)$; z. B. $f'(-1) = 2 > 0$, $f'(0) = -4 < 0$, $f'(1) = 2 > 0$`, w: r`Ein Testwert pro Intervall reicht, weil $f'$ zwischen seinen Nullstellen das Vorzeichen nicht wechselt.` },
        { t: r`$\Rightarrow$ $f$ ist monoton wachsend in $\left(-\infty; -\sqrt{\frac{2}{3}}\right]$, monoton fallend in $\left[-\sqrt{\frac{2}{3}}; \sqrt{\frac{2}{3}}\right]$ und monoton wachsend in $\left[\sqrt{\frac{2}{3}}; \infty\right)$` },
      ],
      kern: r`Monotonie berechnen: $f'(x) = 0$ lösen, dann in jedem Intervall das Vorzeichen von $f'$ mit einem Testwert bestimmen.`,
      check: { frage: r`$f'(x) = x - 3$. Wo ist $f$ monoton fallend?`, antwort: r`In $(-\infty; 3]$, denn dort ist $f'(x) \le 0$.` },
      karten: ['vl15-monotonie-ableitung', 'vl15-monotonie-aufgabe', 'vl15-monotonie-mc'],
    },
    {
      id: 'vl15-d03',
      folien: '8–10',
      titel: 'Anwendung: optimale Bestellmenge (Logistik)',
      folie: r`Kosten pro Stück in Abhängigkeit von der Bestellmenge: bestellfixe Kosten $K_f$ (fallen), bestellabhängige Lagerkosten $K_{var}$ (steigen), Gesamtkosten $K_G$. Graphische Lösung: Das Minimum von $K_G$ liefert die optimale Bestellmenge.`,
      kern: r`Optimierungsaufgaben sind Extremwertaufgaben: Gesucht ist der Tiefpunkt der Gesamtkosten.`,
      karten: ['vl15-logistik'],
    },
    {
      id: 'vl15-d04',
      folien: '11',
      titel: 'Lokale Extrema',
      folie: r`$f$ hat bei $x_e$ ein **lokales Minimum**, falls es ein offenes Intervall $I$ um $x_e$ gibt mit $f(x_e) \le f(x)$ für alle $x \in I$ (**lokales Maximum**: $f(x_e) \ge f(x)$).`,
      notizen: [
        { t: r`Skizze links: lokales Maximum und lokales Minimum, jeweils mit waagerechter Tangente.` },
        { t: r`Skizze rechts: ein Punkt mit waagerechter Tangente, aber kein lokales Extremum; weiter oben ein lokales und globales Maximum.`, w: r`Der Graph steigt vor und nach der waagerechten Stelle weiter (Sattelpunkt). $f' = 0$ allein reicht also nicht.` },
      ],
      kern: r`An lokalen Extrema ist die Tangente waagerecht, aber nicht jede waagerechte Tangente ist ein Extremum.`,
      karten: ['vl15-lokale-extrema'],
    },
    {
      id: 'vl15-d05',
      folien: '12–14',
      titel: 'Extrema berechnen: zweite Ableitung oder Vorzeichenwechsel',
      folie: r`(1) $f'(x_0) = 0$ und $f''(x_0) > 0$ $\Rightarrow$ lokales Minimum; $f''(x_0) < 0$ $\Rightarrow$ lokales Maximum.

(2) $f'(x_0) = 0$ und $f'$ wechselt bei $x_0$ von $-$ nach $+$ $\Rightarrow$ lokales Minimum; von $+$ nach $-$ $\Rightarrow$ lokales Maximum.

Bemerkungen: Ein lokales Extremum im Inneren hat $f'(x_e) = 0$. Aus $f'(x_0) = 0$ und $f''(x_0) = 0$ folgt **nicht**, dass kein Extremum vorliegt. Und: Gilt $f'(x_0) = 0$ ohne Vorzeichenwechsel der 1. Ableitung bei $x_0$, kann ebenfalls nicht gefolgert werden, dass kein lokales Extremum vorliegt.`,
      notizen: [
        { t: r`Zwei Gesichter: traurig ☹ „negativ $\Rightarrow$ Maximum“, lachend ☺ „positiv $\Rightarrow$ Minimum“`, w: r`Der Mund hat die Form des Graphen: Der traurige Mund ist ein Bogen nach unten mit dem höchsten Punkt in der Mitte.` },
        { t: r`Bei der Bemerkung „Aus $f'(x_0) = 0$ und $f''(x_0) = 0$ kann nicht gefolgert werden …“ steht ein dickes Ausrufezeichen.`, w: r`Typische Klausurfalle: Dann mit Verfahren (2) weiterprüfen.` },
      ],
      kern: r`Erst $f''$ testen. Ist $f''(x_0) = 0$, mit dem Vorzeichenwechsel von $f'$ weiterprüfen.`,
      check: { frage: r`$f'(2) = 0$ und $f''(2) = -3$. Was liegt bei $x = 2$ vor?`, antwort: r`Ein lokales Maximum ($f'' < 0$, „traurig“).` },
      karten: ['vl15-extrema-f2', 'vl15-extrema-vzw', 'vl15-bemerkungen-mc', 'vl15-extrema-rezept'],
    },
    {
      id: 'vl15-d06',
      folien: '15 und Notizseite',
      titel: r`Beispiel 1: $\frac{1}{4}x^4 + x^3 - 2x^2$`,
      folie: r`1) $f(x) = \frac{1}{4}x^4 + x^3 - 2x^2$`,
      notizen: [
        { t: r`$f'(x) = x^3 + 3x^2 - 4x$, $\ f''(x) = 3x^2 + 6x - 4$` },
        { t: r`$f'(x) = 0 \Leftrightarrow x^3 + 3x^2 - 4x = 0 \Leftrightarrow x \cdot (x^2 + 3x - 4) = 0$`, w: r`$x$ ausklammern.` },
        { t: r`$\Leftrightarrow x = 0 \lor x^2 + 3x - 4 = 0$`, w: r`Satz vom Nullprodukt.` },
        { t: r`$x_1 = 0$, $\ x_{2/3} = -\frac{3}{2} \pm \sqrt{\left(\frac{3}{2}\right)^2 + 4} = -\frac{3}{2} \pm \frac{5}{2}$, also $x_2 = 1$, $x_3 = -4$`, w: r`$pq$-Formel.` },
        { t: r`$f''(0) = -4 < 0$ $\Rightarrow$ lokales Maximum bei $x_1 = 0$`, w: r`Negativ, also „trauriges Gesicht“: Maximum.` },
        { t: r`$f''(1) = 5 > 0$ $\Rightarrow$ lokales Minimum bei $x_2 = 1$; $\ f''(-4) = 20 > 0$ $\Rightarrow$ lokales Minimum bei $x_3 = -4$` },
        { t: r`Notiz am Rand: Falls nach Extrem**punkten** gefragt ist, müssten noch die $y$-Koordinaten berechnet werden.`, w: r`Hier: $(0; 0)$, $\left(1; -\frac{3}{4}\right)$, $(-4; -32)$.` },
      ],
      kern: r`Kandidaten aus $f' = 0$, dann jeden in $f''$ einsetzen.`,
      karten: ['vl15-extrema-aufgabe1'],
    },
    {
      id: 'vl15-d07',
      folien: '15 und Notizseite',
      titel: r`Beispiel 2: $x^4$, wenn $f''$ nicht hilft`,
      folie: r`2) $f(x) = x^4$`,
      notizen: [
        { t: r`$f'(x) = 4x^3$, $\ f''(x) = 12x^2$` },
        { t: r`$f'(x) = 0 \Leftrightarrow 4x^3 = 0 \Leftrightarrow x^3 = 0 \Leftrightarrow x = 0$` },
        { t: r`$f''(0) = 0$: Hier kann nicht geschlussfolgert werden, ob ein lokales Extremum vorliegt oder nicht!` },
        { t: r`$$\begin{array}{c|c|c|c} x & -1 & 0 & 1 \\ \hline f'(x) & -4 & 0 & 4 \end{array}$$ VZW von „$-$“ zu „$+$“`, w: r`VZW = Vorzeichenwechsel. Testwerte links und rechts von 0.` },
        { t: r`$\Rightarrow$ lokales Minimum bei $x = 0$` },
      ],
      kern: r`Ist $f''(x_0) = 0$, entscheidet der Vorzeichenwechsel von $f'$.`,
      check: { frage: r`Und bei $f(x) = x^3$?`, antwort: r`$f'(x) = 3x^2 \ge 0$ links und rechts von 0: kein Vorzeichenwechsel, also kein Extremum (Sattelpunkt).` },
      karten: ['vl15-extrema-x4'],
    },
    {
      id: 'vl15-d08',
      folien: '16–19',
      titel: 'Globale Extrema und Randextrema',
      folie: r`**Globales Minimum** bei $x_0$: $f(x_0) \le f(x)$ für alle $x \in D$ (**globales Maximum**: $\ge$).

Bemerkungen: Kandidaten sind die lokalen Extrema; bei (halb-)abgeschlossenem $D$ auch die Ränder (Randextrema); es kann auch keine globalen Extrema geben; differenzierbare $f: [a; b] \to \mathbb{R}$ haben immer beide.

Beispiele: 1) $x^4$ auf $\mathbb{R}$ 2) $x^4$ auf $[0; 10]$`,
      notizen: [
        { t: r`Skizze: lokales Maximum, lokales Minimum und ein höheres „lokales und globales Maximum“.`, w: r`Global ist nur der höchste Punkt von allen.` },
        { t: r`1) Globales Minimum im Punkt $(0; 0)$. Es gibt kein globales Maximum.`, w: r`Auf $\mathbb{R}$ wird $x^4$ beliebig groß.` },
        { t: r`2) Globales Minimum im Punkt $(0; 0)$, globales Maximum im Punkt $(10; 10\,000)$: „Randextrema“`, w: r`Beide liegen am Rand von $[0; 10]$.` },
      ],
      kern: r`Global = über den ganzen Definitionsbereich. Auf einem Intervall die Ränder mitprüfen.`,
      karten: ['vl15-globale-extrema', 'vl15-global-beispiele'],
    },
    {
      id: 'vl15-d09',
      folien: '20–22 und Notizseite',
      titel: r`Globale Extrema berechnen: $2x^3 - 9x^2 + 12x - 1$ auf $[0; 3]$`,
      folie: r`Vorgehen für $f: [a; b] \to \mathbb{R}$: lokale Extrema bestimmen, ihre Funktionswerte und die an den Rändern $a$, $b$ berechnen, alles vergleichen.

Beispiel: $f: [0; 3] \to \mathbb{R}$, $f(x) = 2x^3 - 9x^2 + 12x - 1$`,
      notizen: [
        { t: r`$f'(x) = 6x^2 - 18x + 12$, $\ f''(x) = 12x - 18$`, w: r`Die Intervallgrenzen 0 und 3 sind farbig markiert: Die braucht man später.` },
        { t: r`$f'(x) = 0 \Leftrightarrow 6x^2 - 18x + 12 = 0 \Leftrightarrow x^2 - 3x + 2 = 0$`, w: r`$:6$.` },
        { t: r`$x_{1/2} = \frac{3}{2} \pm \sqrt{\left(-\frac{3}{2}\right)^2 - 2} = \frac{3}{2} \pm \frac{1}{2}$, also $x_1 = 2 \in D$, $x_2 = 1 \in D$` },
        { t: r`$f''(2) = 6 > 0$ $\Rightarrow$ lokales Minimum bei $x_1 = 2$; $\ f''(1) = -6 < 0$ $\Rightarrow$ lokales Maximum bei $x_2 = 1$` },
        { t: r`Funktionswerte: $f(2) = 3$, $f(1) = 4$, $f(0) = -1$ (insgesamt kleinster Funktionswert), $f(3) = 8$ (insgesamt größter Funktionswert)` },
        { t: r`$\Rightarrow$ Globales Minimum im Punkt $(0; -1)$ und globales Maximum im Punkt $(3; 8)$`, w: r`Folie 22 zeigt den Graphen: Beide globalen Extrema liegen am Rand, das lokale Maximum $(1; 4)$ ist niedriger als $(3; 8)$.` },
      ],
      plot: {
        x: [-0.5, 3.5], y: [-1.5, 8.5], u: 26, grid: 1,
        fns: [{ f: (x) => 2 * x ** 3 - 9 * x ** 2 + 12 * x - 1, from: 0, to: 3 }],
        points: [[0, -1], [1, 4], [2, 3], [3, 8]],
        alt: 'Graph auf [0; 3] mit lokalem Maximum (1; 4), lokalem Minimum (2; 3), globalem Minimum (0; −1) und globalem Maximum (3; 8)',
      },
      kern: r`Globale Extrema auf $[a; b]$: lokale Extrema und Randwerte ausrechnen, dann den kleinsten und größten Wert suchen.`,
      check: { frage: r`Warum ist $(1; 4)$ kein globales Maximum?`, antwort: r`Weil am Rand $f(3) = 8 > 4$ ist.` },
      karten: ['vl15-global-verfahren', 'vl15-global-aufgabe'],
    },
  ],
};
