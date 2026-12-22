// Vorlesung 20 (15.12.2026): Gewöhnliche Differentialgleichungen, Trennung der Variablen, Exponentialansätze
const r = String.raw;

const TRENNUNG = r`VL 20, Folie 11 (Trennung der Variablen): $y' = g(x) \cdot h(y)$; $y'$ durch $\frac{dy}{dx}$ ersetzen, Variablen trennen, beide Seiten integrieren, nach $y$ auflösen, Fälle zusammenfassen`;
const EXP1 = r`VL 20, Folie 14 (Exponentialansatz 1): $y' + \alpha y = 0 \Rightarrow y(x) = c \cdot e^{-\alpha x}$, $c \in \mathbb{R}$`;
const EXP2 = r`VL 20, Folie 16 (Exponentialansatz 2): $y' + p(x) \cdot y = 0 \Rightarrow y(x) = c \cdot e^{-\int p(x)\,dx}$, $c \in \mathbb{R}$`;
const PROBE = r`VL 20, Folie 8 (Überprüfung von Lösungen): Ableitungen bilden und in die DGL einsetzen`;

export default {
  id: 'vl20',
  art: 'vorlesung',
  nummer: 20,
  datum: '2026-12-15',
  titel: 'Differentialgleichungen',
  ueberblick: r`Einstieg in die **gewöhnlichen Differentialgleichungen** (DGL): Gleichungen, in denen eine gesuchte Funktion $y$ und ihre Ableitungen vorkommen. Begriffe (Ordnung, allgemeine und spezielle Lösung, stationäre Lösung), die **Probe** durch Einsetzen, die **Trennung der Variablen** mit Fallunterscheidung und die beiden **Exponentialansätze** für lineare homogene DGL 1. Ordnung.`,

  karten: [
    {
      id: 'vl20-dgl',
      typ: 'definition',
      thema: 'Differentialgleichungen',
      quelle: 'VL 20, Folien 3 und 4',
      frage: r`Was ist eine (gewöhnliche) Differentialgleichung? Nenne das Beispiel aus der Vorlesung.`,
      antwort: r`Eine **Differentialgleichung** (DGL) ist eine Gleichung zur Bestimmung einer Funktion $y$, in der **mindestens eine Ableitung** der gesuchten Funktion vorkommt. Hängt $y$ nur von **einer** Variablen ab, heißt sie **gewöhnliche** DGL.

Beispiel (Newtonsches Abkühlungsgesetz, Umgebung 20 °C): $\ y'(t) = k \cdot (y(t) - 20)$ mit $k < 0$, z. B. $k = -0{,}002$, also $y'(t) + 0{,}002 \cdot y(t) = 0{,}04$. Gesucht sind Funktionen $y(t)$, die diese Gleichung erfüllen.`,
      merke: r`Bei normalen Gleichungen sucht man Zahlen, bei Differentialgleichungen sucht man **Funktionen**.`,
    },
    {
      id: 'vl20-begriffe',
      typ: 'definition',
      thema: 'Differentialgleichungen',
      quelle: 'VL 20, Folien 5 bis 7 und 13',
      frage: r`Was bedeuten Ordnung, allgemeine Lösung, spezielle Lösung und stationäre Lösung einer DGL?`,
      antwort: r`- **Ordnung:** die höchste in der Gleichung vorkommende Ableitung.
- **Lösung:** eine Funktion (meist $y(x)$ oder $y(t)$), die mit ihren Ableitungen die Gleichung erfüllt.
- **Allgemeine Lösung:** die Menge aller Lösungen (mit Konstante, z. B. $c \in \mathbb{R}$).
- **Partikuläre / spezielle Lösung:** eine einzelne Lösung (ein bestimmtes $c$).
- **Stationäre Lösung:** eine konstante Lösung einer DGL 1. Ordnung, z. B. $y = 0$.

Arbeitsschritte: DGL aufstellen, ggf. klassifizieren, Verfahren wählen, Lösungen ermitteln, Lösungen interpretieren.`,
      merke: r`$x \cdot y' - y = x^2\cos(x)$ hat Ordnung 1, weil nur $y'$ vorkommt.`,
    },
    {
      id: 'vl20-ordnung-mc',
      typ: 'verstaendnis',
      thema: 'Differentialgleichungen',
      quelle: 'VL 20, Folie 7',
      herkunft: 'zusatz',
      frage: r`Welche Ordnung hat die DGL $y'' + 3x \cdot y' = \sin(x) \cdot y^3$?`,
      optionen: [r`2`, r`3`, r`1`, r`0`],
      richtig: 0,
      erklaerung: r`Die Ordnung ist die **höchste Ableitung**: hier $y''$, also 2. Die Hochzahl bei $y^3$ ist keine Ableitung und zählt nicht.`,
    },
    {
      id: 'vl20-probe',
      typ: 'aufgabe',
      thema: 'Differentialgleichungen',
      quelle: 'VL 20, Folien 8 und 9',
      herkunft: 'vorlesung',
      rezept: 'vl20-begriffe',
      frage: r`Prüfe, ob $y(x) = x \cdot \sin(x) + x$ die DGL $x \cdot y' - y = x^2 \cdot \cos(x)$ löst.`,
      tipps: [r`Erst $y'$ bilden (Produktregel), dann $y$ und $y'$ einsetzen.`],
      schritte: [
        { t: r`DGL 1. Ordnung: $y'$ reicht. $\ y'(x) = \sin(x) + x \cdot \cos(x) + 1$`, q: r`VL 13, Folie 12 (Produktregel)` },
        { t: r`Einsetzen: $x \cdot (\sin(x) + x\cos(x) + 1) - (x\sin(x) + x) \overset{?}{=} x^2\cos(x)$`, q: PROBE },
        { t: r`$\Leftrightarrow x\sin(x) + x^2\cos(x) + x - x\sin(x) - x \overset{?}{=} x^2\cos(x) \Leftrightarrow x^2\cos(x) = x^2\cos(x)$ ✓`, w: r`Ausmultiplizieren, die Klammer hinter dem Minus auflösen.` },
        { t: r`$\Rightarrow y(x) = x\sin(x) + x$ ist eine Lösung der DGL.` },
      ],
      ergebnis: r`Ja, $y(x) = x\sin(x) + x$ ist eine Lösung.`,
      fehler: [r`Beim Einsetzen die Klammer um $y$ vergessen: $-(x\sin x + x)$.`],
    },
    {
      id: 'vl20-trennung',
      typ: 'verfahren',
      thema: 'Differentialgleichungen',
      quelle: 'VL 20, Folie 11',
      frage: r`Für welche DGL eignet sich die Trennung der Variablen, und wie geht man vor?`,
      antwort: r`Geeignet für **trennbare DGL** der Form $y'(x) = g(x) \cdot h(y)$: ein **Produkt** aus einem Teil nur mit $x$ (darin kein $y$) und einem Teil nur mit $y$.

1. $y'$ durch $\frac{dy}{dx}$ ersetzen.
2. Beide Variablen samt Differentialen auf verschiedene Seiten bringen (ggf. Fallunterscheidung, z. B. $y \ne 0$).
3. Auf beiden Seiten integrieren.
4. Die Integrale bestimmen (eine Konstante $C$ reicht).
5. Nach $y$ auflösen.
6. Ggf. die Fälle zusammenfassen.`,
      merke: r`Wer durch $y$ teilt, muss den Fall $y = 0$ extra prüfen: Oft ist $y = 0$ auch eine Lösung (stationäre Lösung).`,
    },
    {
      id: 'vl20-trennung-aufgabe',
      typ: 'aufgabe',
      thema: 'Differentialgleichungen',
      quelle: 'VL 20, Folie 12 mit Notizseiten',
      herkunft: 'vorlesung',
      rezept: 'vl20-trennung',
      frage: r`Löse die DGL $y' = -\dfrac{y}{x}$ durch Trennung der Variablen.`,
      tipps: [r`$y' = -\frac{1}{x} \cdot y$: trennbar.`, r`Für $y \ne 0$ durch $y$ teilen: $\frac{1}{y}\,dy = -\frac{1}{x}\,dx$.`, r`$\ln|y| = -\ln|x| + c$, dann $e^{(\ldots)}$ auf beiden Seiten.`],
      schritte: [
        { t: r`$y' = -\frac{1}{x} \cdot y$, d. h. die DGL ist trennbar.`, w: r`$g(x) = -\frac{1}{x}$, $h(y) = y$.`, q: TRENNUNG },
        { t: r`$\frac{dy}{dx} = -\frac{1}{x} \cdot y \Leftrightarrow dy = -\frac{1}{x} \cdot y\,dx$`, w: r`Mit $dx$ multiplizieren.` },
        { t: r`1. Fall $y \ne 0$: $\ \frac{1}{y}\,dy = -\frac{1}{x}\,dx$ („nach Variablen getrennt“) $\ \Leftrightarrow \int \frac{1}{y}\,dy = \int -\frac{1}{x}\,dx$` },
        { t: r`$\Leftrightarrow \ln|y| = -\ln|x| + c$, $c \in \mathbb{R}$`, q: r`VL 16, Folie 10 (Grundintegrale): $\int \frac{1}{x}\,dx = \ln|x| + c$` },
        { t: r`$\Leftrightarrow |y| = e^{-\ln|x| + c} = e^{-\ln|x|} \cdot e^{c} = \frac{1}{|x|} \cdot e^{c}$`, w: r`$e^{(\ldots)}$ auf beiden Seiten, Potenzgesetz, und $e^{-\ln|x|} = \frac{1}{e^{\ln|x|}} = \frac{1}{|x|}$.` },
        { t: r`$\Leftrightarrow y = \pm e^{c} \cdot \frac{1}{x} = \bar{c} \cdot \frac{1}{x}$ mit $\bar{c} = \pm e^c \in \mathbb{R} \setminus \{0\}$`, w: r`Betrag auflösen gibt $\pm$. $\pm e^c$ kann jede Zahl außer 0 sein.` },
        { t: r`2. Fall $y = 0$: $\Rightarrow y' = 0$. Einsetzen: $0 = -\frac{0}{x}$ ✓, also ist $y = 0$ eine weitere Lösung.`, w: r`Das ist die stationäre Lösung (VL 20, Folie 13).` },
        { t: r`Beide Fälle zusammengefasst: $y(x) = \bar{c} \cdot \frac{1}{x}$ mit $\bar{c} \in \mathbb{R}$ („allgemeine Lösung“)`, w: r`$\bar{c} = 0$ liefert genau den 2. Fall.` },
      ],
      ergebnis: r`$y(x) = \dfrac{\bar{c}}{x}$, $\bar{c} \in \mathbb{R}$`,
      fehler: [r`Den Fall $y = 0$ vergessen.`, r`$e^{-\ln|x| + c} = -|x| + e^c$ rechnen: Bei $e^{a+b}$ wird multipliziert, nicht addiert.`],
    },
    {
      id: 'vl20-exp1',
      typ: 'formel',
      thema: 'Differentialgleichungen',
      quelle: 'VL 20, Folie 14',
      frage: r`Wie lautet der Exponentialansatz für $y' + \alpha y = 0$?`,
      antwort: r`Eine **lineare homogene DGL 1. Ordnung mit konstanten Koeffizienten** $y' + \alpha y = 0$ ($\alpha \in \mathbb{R}$) hat die allgemeine Lösung

$$y(x) = c \cdot e^{-\alpha x}, \quad c \in \mathbb{R}$$`,
      merke: r`Auf das Vorzeichen achten: Bei $y' - 4y = 0$ ist $\alpha = -4$, also $y = c \cdot e^{4x}$.`,
    },
    {
      id: 'vl20-exp2',
      typ: 'formel',
      thema: 'Differentialgleichungen',
      quelle: 'VL 20, Folie 16',
      frage: r`Wie lautet der Exponentialansatz für $y' + p(x) \cdot y = 0$?`,
      antwort: r`Eine **lineare homogene DGL 1. Ordnung** (Koeffizient nicht unbedingt konstant) $y' + p(x) \cdot y = 0$ hat die allgemeine Lösung

$$y(x) = c \cdot e^{-\int p(x)\,dx}, \quad c \in \mathbb{R}$$`,
      merke: r`Mit $p(x) = \alpha$ konstant wird daraus $c \cdot e^{-\alpha x}$, also der erste Ansatz (Übungsblatt 10, Aufgabe 4 b).`,
    },
    {
      id: 'vl20-exp-aufgabe',
      typ: 'aufgabe',
      thema: 'Differentialgleichungen',
      quelle: 'VL 20, Folien 15 und 17 mit Notizen',
      herkunft: 'vorlesung',
      rezept: 'vl20-exp2',
      frage: r`Löse mit einem Exponentialansatz und mache die Probe:
a) $y' - 4y = 0$ $\quad$ b) $y' + \cos(x) \cdot y = 0$`,
      tipps: [r`a) Form $y' + \alpha y = 0$ mit $\alpha = -4$.`, r`b) Form $y' + p(x) y = 0$ mit $p(x) = \cos(x)$, $\int \cos(x)\,dx = \sin(x)$.`],
      schritte: [
        { t: r`a) $\alpha = -4 \Rightarrow y(x) = c \cdot e^{-(-4)x} = c \cdot e^{4x}$, $c \in \mathbb{R}$`, q: EXP1 },
        { t: r`Probe: $y'(x) = 4ce^{4x}$; einsetzen: $4c \cdot e^{4x} - 4 \cdot c \cdot e^{4x} = 0$ ✓`, q: PROBE },
        { t: r`b) $p(x) = \cos(x) \Rightarrow y(x) = c \cdot e^{-\int \cos(x)\,dx} = c \cdot e^{-\sin(x)}$, $c \in \mathbb{R}$`, w: r`Die Integrationskonstante im Exponenten steckt schon im $c$.`, q: EXP2 },
        { t: r`Probe: $y'(x) = -\cos(x) \cdot c \cdot e^{-\sin(x)}$ (Kettenregel); einsetzen: $-\cos(x) \cdot c \cdot e^{-\sin(x)} + \cos(x) \cdot c \cdot e^{-\sin(x)} = 0$ ✓`, q: r`VL 13, Folie 8 (Kettenregel)` },
      ],
      ergebnis: r`a) $y = c \cdot e^{4x}$ $\quad$ b) $y = c \cdot e^{-\sin(x)}$ $\quad (c \in \mathbb{R})$`,
      fehler: [r`a) $\alpha = 4$ ablesen: Die Form ist $y' + \alpha y$, hier steht $-4y$.`],
    },
    {
      id: 'vl20-verfahren-mc',
      typ: 'verstaendnis',
      thema: 'Differentialgleichungen',
      quelle: 'VL 20, Folien 11, 14 und 16',
      herkunft: 'zusatz',
      frage: r`Welches Verfahren passt am schnellsten zu $y' + 2x \cdot y = 0$?`,
      optionen: [r`Exponentialansatz 2 mit $p(x) = 2x$: $y = c \cdot e^{-x^2}$`, r`Exponentialansatz 1 mit $\alpha = 2$: $y = c \cdot e^{-2x}$`, r`Gar keins, die DGL ist nicht lösbar`, r`Nur Trennung der Variablen ist erlaubt`],
      richtig: 0,
      erklaerung: r`Der Koeffizient $2x$ ist nicht konstant, also Ansatz 2: $-\int 2x\,dx = -x^2$. Trennung der Variablen ginge auch und liefert dasselbe.`,
    },
  ],

  formelblatt: [
    {
      id: 'fb-dgl',
      titel: 'Differentialgleichungen 1. Ordnung',
      inhalt: r`Trennung der Variablen ($y' = g(x)h(y)$): $\frac{dy}{dx}$, trennen ($y = 0$ extra prüfen!), integrieren, nach $y$ auflösen. $y' + \alpha y = 0$: $y = ce^{-\alpha x}$. $y' + p(x)y = 0$: $y = ce^{-\int p(x)\,dx}$. Probe: einsetzen.`,
    },
  ],
};
