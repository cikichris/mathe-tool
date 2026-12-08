// Vorlesung 16 (01.12.2026): Stammfunktionen, unbestimmtes und bestimmtes Integral, Hauptsatz
const r = String.raw;

const STAMM = r`VL 16, Folie 4: $F$ ist Stammfunktion von $f$, wenn $F'(x) = f(x)$`;
const POTENZ_INT = r`VL 16, Folie 8: $\int x^r\,dx = \frac{1}{r + 1}x^{r+1} + c$ für $r \ne -1$`;
const LIN = r`VL 16, Folie 11 (Linearität): $\int k \cdot f(x)\,dx = k \int f(x)\,dx$ und $\int (f + g)\,dx = \int f\,dx + \int g\,dx$`;
const GRUND = r`VL 16, Folie 10 (Grundintegrale)`;
const HAUPT = r`VL 16, Folie 17 (Hauptsatz): $\int_a^b f(x)\,dx = F(b) - F(a) = \big[F(x)\big]_a^b$`;
const WURZEL = r`VL 5, Folie 3: $\sqrt[n]{x^m} = x^{\frac{m}{n}}$ und $\frac{1}{x^n} = x^{-n}$`;

export default {
  id: 'vl16',
  art: 'vorlesung',
  nummer: 16,
  datum: '2026-12-01',
  titel: 'Stammfunktionen und Integrale',
  ueberblick: r`Start der **Integralrechnung**: Stammfunktionen als „Ableiten rückwärts“, das **unbestimmte Integral** mit Konstante $c$, die Potenzregel fürs Integrieren, Grundintegrale und Linearität. Dann das **bestimmte Integral** als Flächenbilanz (Badewannen-Beispiel), der **Hauptsatz** $\int_a^b f(x)\,dx = F(b) - F(a)$ und die Rechenregeln für bestimmte Integrale.`,

  karten: [
    // ---------------- Stammfunktionen und unbestimmtes Integral ----------------
    {
      id: 'vl16-stammfunktion',
      typ: 'definition',
      thema: 'Integrale',
      quelle: 'VL 16, Folien 4 und 5',
      frage: r`Was ist eine Stammfunktion? Gib zwei Stammfunktionen von $f(x) = x^2$ an.`,
      antwort: r`Eine **Stammfunktion** von $f$ auf einem offenen Intervall $I$ ist eine differenzierbare Funktion $F$ mit

$$F'(x) = f(x) \quad \text{für alle } x \in I.$$

Beispiel $f(x) = x^2$: $\ F_1(x) = \frac{1}{3}x^3$ ist eine Stammfunktion, denn $F_1'(x) = x^2$. Auch $F_2(x) = \frac{1}{3}x^3 + 4$ ist eine, denn $F_2'(x) = x^2$.

Alle Stammfunktionen: $F(x) = \frac{1}{3}x^3 + c$, $c \in \mathbb{R}$.`,
      merke: r`Stammfunktion = „rückwärts ableiten“. Weil eine Konstante beim Ableiten wegfällt, gibt es immer unendlich viele Stammfunktionen, die sich nur um eine Konstante unterscheiden.`,
    },
    {
      id: 'vl16-unbestimmt',
      typ: 'definition',
      thema: 'Integrale',
      quelle: 'VL 16, Folie 6',
      frage: r`Was ist das unbestimmte Integral $\int f(x)\,dx$?`,
      antwort: r`Das **unbestimmte Integral** über $f$ ist die **Menge aller Stammfunktionen** von $f$ auf $I$.

Schreibweise: $\int f(x)\,dx$. Zum Beispiel $\int x^2\,dx = \frac{1}{3}x^3 + c$, $c \in \mathbb{R}$.`,
      merke: r`Beim unbestimmten Integral immer „$+ c$, $c \in \mathbb{R}$“ dazuschreiben. Das $dx$ sagt, nach welcher Variablen integriert wird.`,
    },
    {
      id: 'vl16-potenzregel-int',
      typ: 'formel',
      thema: 'Integrale',
      quelle: 'VL 16, Folien 8 und 9',
      frage: r`Wie integriert man $x^r$? Und was ist mit $\frac{1}{x}$?`,
      antwort: r`Für $r \ne -1$:

$$\int x^r\,dx = \frac{1}{r + 1}x^{r+1} + c$$

Für $r = -1$, also $\frac{1}{x}$: $\ \int \frac{1}{x}\,dx = \ln|x| + c$ (auf $(0; \infty)$ einfach $\ln(x) + c$).`,
      merke: r`Umgekehrt zur Potenzregel beim Ableiten: **Exponent plus 1**, dann **durch den neuen Exponenten teilen**. Kontrolle durch Ableiten. Bei $r = -1$ würde man durch 0 teilen, deshalb gibt es dafür den $\ln$.`,
    },
    {
      id: 'vl16-grundintegrale',
      typ: 'formel',
      thema: 'Integrale',
      quelle: 'VL 16, Folie 10',
      frage: r`Nenne die wichtigen Grundintegrale (Folie „Einige wichtige Grundintegrale“).`,
      antwort: r`$$\begin{array}{l|l}
f(x) & \int f(x)\,dx \\ \hline
x^r\ (r \ne -1) & \frac{1}{r+1}x^{r+1} + c \\
\frac{1}{x} & \ln|x| + c \\
\sin(x) & -\cos(x) + c \\
\cos(x) & \sin(x) + c \\
\frac{1}{\cos^2(x)} = 1 + \tan^2(x) & \tan(x) + c
\end{array}$$

$$\begin{array}{l|l}
f(x) & \int f(x)\,dx \\ \hline
e^x & e^x + c \\
e^{-x} & -e^{-x} + c \\
a^x & \frac{1}{\ln(a)} \cdot a^x + c \\
\frac{1}{1 + x^2} & \arctan(x) + c \\
\frac{1}{\sqrt{1 - x^2}} & \arcsin(x) + c \\
-\frac{1}{\sqrt{1 - x^2}} & \arccos(x) + c
\end{array}$$`,
      merke: r`Alles ist die Ableitungstabelle rückwärts gelesen (VL 14, Folie 9). Achtung bei $\sin$: $\int \sin(x)\,dx = -\cos(x) + c$ mit Minus.`,
    },
    {
      id: 'vl16-sin-mc',
      typ: 'verstaendnis',
      thema: 'Integrale',
      quelle: 'VL 16, Folie 10',
      herkunft: 'zusatz',
      frage: r`Was ist $\int \sin(x)\,dx$?`,
      optionen: [r`$-\cos(x) + c$`, r`$\cos(x) + c$`, r`$-\sin(x) + c$`, r`$\sin(x) \cdot x + c$`],
      richtig: 0,
      erklaerung: r`Probe durch Ableiten: $(-\cos(x))' = -(-\sin(x)) = \sin(x)$ ✓. Mit $+\cos(x)$ käme $-\sin(x)$ heraus.`,
    },
    {
      id: 'vl16-linearitaet',
      typ: 'satz',
      thema: 'Integrale',
      quelle: 'VL 16, Folie 11',
      frage: r`Was besagt die Linearität des unbestimmten Integrals?`,
      antwort: r`Für Funktionen $f$, $g$ und eine Konstante $k \in \mathbb{R}$:

$$\int k \cdot f(x)\,dx = k \cdot \int f(x)\,dx \qquad \int (f(x) + g(x))\,dx = \int f(x)\,dx + \int g(x)\,dx$$`,
      merke: r`Wie Faktor- und Summenregel beim Ableiten: Summen gliedweise integrieren, konstante Faktoren bleiben stehen. Für Produkte gibt es **keine** so einfache Regel.`,
    },
    {
      id: 'vl16-unbestimmt-aufgabe',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 16, Folien 7 und 12 (Beispiele)',
      herkunft: 'vorlesung',
      rezept: 'vl16-potenzregel-int',
      frage: r`Bestimme:
a) $\int x^4\,dx$ $\quad$ b) $\int \dfrac{1}{\sqrt{x}}\,dx$ $\quad$ c) $\int (9x^2 - 6x + 1)\,dx$`,
      tipps: [r`b) Erst als Potenz schreiben: $\frac{1}{\sqrt{x}} = x^{-\frac{1}{2}}$.`, r`c) Gliedweise integrieren. $1 = x^0$ wird zu $x$.`],
      schritte: [
        { t: r`a) $\int x^4\,dx = \frac{1}{5}x^5 + c$, $c \in \mathbb{R}$`, w: r`Exponent $4 + 1 = 5$, durch 5 teilen.`, q: POTENZ_INT },
        { t: r`b) $\frac{1}{\sqrt{x}} = x^{-\frac{1}{2}}$, also $\int x^{-\frac{1}{2}}\,dx = \frac{1}{\frac{1}{2}}x^{\frac{1}{2}} + c = 2x^{\frac{1}{2}} + c = 2\sqrt{x} + c$`, w: r`$-\frac{1}{2} + 1 = \frac{1}{2}$, und durch $\frac{1}{2}$ teilen heißt mal 2.`, q: WURZEL },
        { t: r`c) $\int (9x^2 - 6x + 1)\,dx = 9 \cdot \frac{1}{3}x^3 - 6 \cdot \frac{1}{2}x^2 + x + c = 3x^3 - 3x^2 + x + c$`, q: LIN },
        { t: r`Probe zu c): $(3x^3 - 3x^2 + x)' = 9x^2 - 6x + 1$ ✓`, w: r`Integrieren lässt sich immer durch Ableiten kontrollieren.`, q: STAMM },
      ],
      ergebnis: r`a) $\frac{1}{5}x^5 + c$ $\quad$ b) $2\sqrt{x} + c$ $\quad$ c) $3x^3 - 3x^2 + x + c$ $\quad (c \in \mathbb{R})$`,
      fehler: [r`Mit dem alten Exponenten multiplizieren (wie beim Ableiten) statt durch den neuen zu teilen.`, r`Das $+ c$ vergessen.`],
    },
    {
      id: 'vl16-unbestimmt-trig-exp',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 16, Folie 12, Beispiele 2 und 3',
      herkunft: 'vorlesung',
      rezept: 'vl16-grundintegrale',
      frage: r`Bestimme:
a) $\int (\pi \cdot \cos(x) + 8x^3)\,dx$ $\quad$ b) $\int (-3e^x + 2e^{-x})\,dx$`,
      tipps: [r`$\pi$ ist eine Konstante. $\int \cos(x)\,dx = \sin(x) + c$.`, r`$\int e^{-x}\,dx = -e^{-x} + c$.`],
      schritte: [
        { t: r`a) $\int (\pi\cos(x) + 8x^3)\,dx = \pi\sin(x) + 8 \cdot \frac{1}{4}x^4 + c = \pi\sin(x) + 2x^4 + c$`, q: GRUND + '. ' + LIN },
        { t: r`b) $\int (-3e^x + 2e^{-x})\,dx = -3e^x + 2 \cdot (-e^{-x}) + c = -3e^x - 2e^{-x} + c$`, w: r`Probe: $(-2e^{-x})' = -2e^{-x} \cdot (-1) = 2e^{-x}$ ✓`, q: GRUND },
      ],
      ergebnis: r`a) $\pi\sin(x) + 2x^4 + c$ $\quad$ b) $-3e^x - 2e^{-x} + c$ $\quad (c \in \mathbb{R})$`,
      fehler: [r`$\int e^{-x}\,dx = e^{-x}$: Das Minus fehlt.`],
    },

    // ---------------- Bestimmtes Integral ----------------
    {
      id: 'vl16-badewanne',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 16, Folie 14 (Beispiel nach Danckwerts und Vogel)',
      herkunft: 'vorlesung',
      rezept: 'vl16-flaechenbilanz',
      frage: r`In eine leere Badewanne fließen 1 Minute lang 10 Liter pro Minute. Dann wird die Zufuhr gestoppt und der Abfluss geöffnet: 1,5 Minuten lang fließen 5 Liter pro Minute ab. Wie viel Wasser ist nach 2,5 Minuten in der Wanne?`,
      tipps: [r`Menge = Geschwindigkeit mal Zeit: die Rechteckfläche im Diagramm.`, r`Abfluss zählt negativ.`],
      schritte: [
        { t: r`Wasserzufluss: $10\ \frac{\text{l}}{\text{min}} \cdot 1\ \text{min} = 10\ \text{l}$`, w: r`Rechteck oberhalb der Zeitachse.` },
        { t: r`Wasserabfluss: $5\ \frac{\text{l}}{\text{min}} \cdot 1{,}5\ \text{min} = 7{,}5\ \text{l}$`, w: r`Rechteck unterhalb der Zeitachse (Geschwindigkeit $-5$).` },
        { t: r`Wassermenge nach 2,5 min: $10\ \text{l} - 7{,}5\ \text{l} = 2{,}5\ \text{l}$`, w: r`Fläche oben minus Fläche unten: genau das ist das bestimmte Integral der Zuflussgeschwindigkeit.`, q: r`VL 16, Folie 15: Das bestimmte Integral ist die Bilanz orientierter Flächen.` },
      ],
      plotLoesung: {
        x: [-0.3, 3], y: [-6.5, 11.5], u: 22, grid: 1,
        polygons: [[[0, 0], [0, 10], [1, 10], [1, 0]], [[1, 0], [1, -5], [2.5, -5], [2.5, 0]]],
        alt: 'Zuflussgeschwindigkeit: Rechteck der Höhe 10 von 0 bis 1 Minute, Rechteck der Höhe −5 von 1 bis 2,5 Minuten',
      },
      ergebnis: r`$2{,}5$ Liter`,
    },
    {
      id: 'vl16-flaechenbilanz',
      typ: 'definition',
      thema: 'Integrale',
      quelle: 'VL 16, Folie 15',
      frage: r`Was bedeutet das bestimmte Integral $\int_a^b f(x)\,dx$ geometrisch?`,
      antwort: r`Es ist die **Bilanz orientierter Flächeninhalte** zwischen dem Graphen von $f$ und der $x$-Achse von $a$ bis $b$:

- Flächen **oberhalb** der $x$-Achse zählen **positiv**,
- Flächen **unterhalb** der $x$-Achse zählen **negativ**.`,
      merke: r`Das bestimmte Integral ist eine **Zahl**, keine Funktion (kein $+ c$). Es kann 0 oder negativ sein, auch wenn Fläche da ist (z. B. $\int_0^\pi \cos(x)\,dx = 0$).`,
    },
    {
      id: 'vl16-hauptsatz',
      typ: 'satz',
      thema: 'Integrale',
      quelle: 'VL 16, Folie 17',
      frage: r`Was besagt der Hauptsatz der Differential- und Integralrechnung?`,
      antwort: r`Ist $f$ auf $[a; b]$ integrierbar und $F$ eine Stammfunktion von $f$, dann gilt

$$\int_a^b f(x)\,dx = F(b) - F(a).$$

Schreibweise: $\big[F(x)\big]_a^b = F(b) - F(a)$.`,
      merke: r`Rezept: Stammfunktion bilden, obere Grenze einsetzen, **minus** untere Grenze einsetzen. Welche Stammfunktion (welches $c$) man nimmt, ist egal: Das $c$ hebt sich weg.`,
    },
    {
      id: 'vl16-hauptsatz-aufgabe',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 16, Folie 18 mit Notizseiten',
      herkunft: 'vorlesung',
      rezept: 'vl16-hauptsatz',
      frage: r`Berechne:
a) $\displaystyle\int_0^1 2x\,dx$ $\quad$ b) $\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}} \cos(x)\,dx$ $\quad$ c) $\displaystyle\int_0^{\pi} \cos(x)\,dx$`,
      tipps: [r`Stammfunktionen: $x^2$ bzw. $\sin(x)$.`, r`$\sin\left(\frac{\pi}{2}\right) = 1$, $\sin\left(-\frac{\pi}{2}\right) = -1$, $\sin(\pi) = \sin(0) = 0$.`],
      schritte: [
        { t: r`a) $\int_0^1 2x\,dx = \big[x^2\big]_0^1 = 1^2 - 0^2 = 1$`, q: HAUPT },
        { t: r`Mit einer anderen Stammfunktion: $\big[x^2 + 1\big]_0^1 = 1^2 + 1 - (0^2 + 1) = 1$`, w: r`Frage aus der Vorlesung: Was passiert mit einer anderen Stammfunktion? Nichts, die Konstante hebt sich weg. Geometrisch: Dreieck unter $y = 2x$ mit Fläche $\frac{1}{2} \cdot 1 \cdot 2 = 1$ FE.` },
        { t: r`b) $\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}} \cos(x)\,dx = \big[\sin(x)\big]_{-\frac{\pi}{2}}^{\frac{\pi}{2}} = \sin\left(\frac{\pi}{2}\right) - \sin\left(-\frac{\pi}{2}\right) = 1 - (-1) = 2$`, w: r`Der Cosinusbogen liegt hier ganz oberhalb der Achse: Fläche 2 FE.`, q: GRUND },
        { t: r`c) $\int_0^{\pi} \cos(x)\,dx = \big[\sin(x)\big]_0^{\pi} = \sin(\pi) - \sin(0) = 0 - 0 = 0$`, w: r`Die Flächen ober- und unterhalb der $x$-Achse sind gleich groß, die Bilanz ist 0.` },
      ],
      plotLoesung: {
        x: [-2, 3.6], y: [-1.4, 1.5], u: 44, grid: 0.5, pi: true,
        fns: [{ f: (x) => Math.cos(x) }],
        segments: [{ from: [0, 0], to: [0, 1] }, { from: [Math.PI, 0], to: [Math.PI, -1] }],
        alt: 'Cosinus von 0 bis π: Fläche über der Achse bis π/2 gleich groß wie die Fläche darunter bis π',
      },
      ergebnis: r`a) $1$ $\quad$ b) $2$ $\quad$ c) $0$`,
      fehler: [r`Untere minus obere Grenze rechnen: Es ist immer $F(\text{oben}) - F(\text{unten})$.`, r`Bei $\sin\left(-\frac{\pi}{2}\right) = -1$ das doppelte Minus übersehen.`],
    },
    {
      id: 'vl16-rechenregeln',
      typ: 'formel',
      thema: 'Integrale',
      quelle: 'VL 16, Folie 19',
      frage: r`Welche Rechenregeln gelten für bestimmte Integrale?`,
      antwort: r`- Intervall aufteilen: $\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$
- Grenzen vertauschen: $\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$
- Summen: $\int_a^b (f(x) \pm g(x))\,dx = \int_a^b f(x)\,dx \pm \int_a^b g(x)\,dx$
- Faktoren: $\int_a^b c \cdot f(x)\,dx = c \cdot \int_a^b f(x)\,dx$`,
      merke: r`Beispiel aus den Notizen: $\int_{\frac{\pi}{2}}^{0} \cos(x)\,dx = \sin(0) - \sin\left(\frac{\pi}{2}\right) = -1$, aber $\int_0^{\frac{\pi}{2}} \cos(x)\,dx = 1$. Grenzen tauschen dreht das Vorzeichen.`,
    },
    {
      id: 'vl16-grenzen-mc',
      typ: 'verstaendnis',
      thema: 'Integrale',
      quelle: 'VL 16, Folien 15 und 19',
      herkunft: 'zusatz',
      frage: r`Es gilt $\int_0^2 f(x)\,dx = 5$ und $\int_2^3 f(x)\,dx = -1$. Was ist $\int_3^0 f(x)\,dx$?`,
      optionen: [r`$-4$`, r`$4$`, r`$6$`, r`$-6$`],
      richtig: 0,
      erklaerung: r`Erst zusammensetzen: $\int_0^3 f\,dx = 5 + (-1) = 4$. Dann Grenzen vertauschen: $\int_3^0 f\,dx = -4$.`,
    },
  ],

  formelblatt: [
    {
      id: 'fb-integrale',
      titel: 'Integrale',
      inhalt: r`$\int x^r\,dx = \frac{x^{r+1}}{r+1} + c\ (r \ne -1)$; $\int \frac{1}{x}\,dx = \ln|x| + c$; $\int \sin = -\cos + c$; $\int \cos = \sin + c$; $\int e^{-x}\,dx = -e^{-x} + c$; $\int a^x\,dx = \frac{a^x}{\ln a} + c$. Hauptsatz: $\int_a^b f\,dx = F(b) - F(a)$. Grenzen tauschen: Vorzeichen dreht.`,
    },
  ],
};
