// Vorlesung 20 (15.12.2026) durchgehen: Differentialgleichungen
const r = String.raw;

export default {
  unit: 'vl20',
  abschnitte: [
    {
      id: 'vl20-d01',
      folien: '3–4',
      titel: 'Einführung: Newtonsches Abkühlungsgesetz',
      folie: r`$y(t)$: Temperatur eines Objekts (°C) zur Zeit $t$ (s). Bei 20 °C Umgebung gilt $y'(t) = k \cdot (y(t) - 20)$ mit $k < 0$, z. B. $k = -0{,}002$: $\ y'(t) = -0{,}002\,y(t) + 0{,}04 \Leftrightarrow y'(t) + 0{,}002\,y(t) = 0{,}04$. Gesucht sind Funktionen $y(t)$, die diese Gleichung lösen.

Eine Gleichung zur Bestimmung einer Funktion $y$ heißt **Differentialgleichung**, wenn sie mindestens eine Ableitung von $y$ enthält. Hängt $y$ nur von einer Variablen ab: **gewöhnliche** DGL.`,
      kern: r`Bei einer DGL ist die Unbekannte eine Funktion, und in der Gleichung kommt ihre Ableitung vor.`,
      check: { frage: r`Was bedeutet $y'(t) < 0$ beim Abkühlen?`, antwort: r`Die Temperatur sinkt: Ist das Objekt wärmer als 20 °C, ist $y - 20 > 0$ und mit $k < 0$ wird $y' < 0$.` },
      karten: ['vl20-dgl'],
    },
    {
      id: 'vl20-d02',
      folien: '5–7',
      titel: 'Arbeitsschritte, Lösungen und Ordnung',
      folie: r`Arbeitsschritte: DGL aufstellen, ggf. klassifizieren, Verfahren wählen, Lösungen ermitteln, Lösungen interpretieren.

**Lösung:** Funktion, die mit ihren Ableitungen die Gleichung erfüllt. **Allgemeine Lösung:** Menge aller Lösungen. **Partikuläre/spezielle Lösung:** eine Lösung.

**Ordnung:** die höchste vorkommende Ableitung.`,
      kern: r`Allgemeine Lösung = alle Lösungen (mit Konstante), spezielle Lösung = eine davon.`,
      karten: ['vl20-begriffe', 'vl20-ordnung-mc'],
    },
    {
      id: 'vl20-d03',
      folien: '8–9',
      titel: 'Lösungen überprüfen',
      folie: r`Ableitungen bis zur Ordnung der DGL bilden, Funktion und Ableitungen einsetzen. Ist die Gleichung erfüllt, ist die Funktion eine Lösung.

Beispiel: DGL $x \cdot y' - y = x^2\cos(x)$, Funktion $y(x) = x\sin(x) + x$`,
      notizen: [
        { t: r`1. Ordnung`, w: r`Nur $y'$ kommt vor.` },
        { t: r`$y'(x) = \sin(x) + x \cdot \cos(x) + 1$`, w: r`Produktregel für $x \cdot \sin(x)$. Grün markiert: Das wird für $y'$ eingesetzt.` },
        { t: r`Einsetzen: $x \cdot (\sin(x) + x\cos(x) + 1) - (x\sin(x) + x) \overset{?}{=} x^2\cos(x)$`, w: r`Gelb markiert: $y$ selbst, in Klammern, weil davor ein Minus steht.` },
        { t: r`$\Leftrightarrow x\sin(x) + x^2\cos(x) + x - x\sin(x) - x \overset{?}{=} x^2\cos(x) \Leftrightarrow x^2\cos(x) = x^2\cos(x)$ ✓` },
        { t: r`$\Rightarrow y(x) = x\sin(x) + x$ ist eine Lösung der DGL.` },
      ],
      kern: r`Probe: ableiten, einsetzen, vereinfachen. Gilt die Gleichung, ist es eine Lösung.`,
      karten: ['vl20-probe'],
    },
    {
      id: 'vl20-d04',
      folien: '11',
      titel: 'Trennung der Variablen: die Schritte',
      folie: r`Geeignet für $y'(x) = g(x) \cdot h(y)$ („trennbare DGLs“): 1. $y'$ durch $\frac{dy}{dx}$ ersetzen, 2. Variablen und Differentiale auf verschiedene Seiten (ggf. Fallunterscheidung), 3. beidseitig integrieren, 4. Integrale bestimmen, 5. nach $y$ auflösen, 6. ggf. Fälle zusammenfassen.`,
      notizen: [
        { t: r`Über $g(x) \cdot h(y)$: „Produkt“`, w: r`Die rechte Seite muss sich als Produkt schreiben lassen.` },
        { t: r`Unter $g(x)$: „Hier darf kein $y$ vorkommen“. Unter $h(y)$: „Hier darf $y$ vorkommen“.`, w: r`Und in $h$ darf kein $x$ stehen, sonst lässt sich nicht trennen.` },
      ],
      kern: r`Alles mit $y$ zu $dy$, alles mit $x$ zu $dx$, dann beide Seiten integrieren.`,
      karten: ['vl20-trennung'],
    },
    {
      id: 'vl20-d05',
      folien: '12 und Notizseiten',
      titel: r`Beispiel: $y' = -\frac{y}{x}$`,
      folie: r`$y' = -\frac{y}{x}$`,
      notizen: [
        { t: r`$\Leftrightarrow y' = -\frac{1}{x} \cdot y$, d. h. die DGL ist trennbar.` },
        { t: r`$\Leftrightarrow \frac{dy}{dx} = -\frac{1}{x} \cdot y \quad | \cdot dx \quad \Leftrightarrow dy = -\frac{1}{x} \cdot y\,dx$` },
        { t: r`1. Fall $y \ne 0$: $\ \frac{1}{y}\,dy = -\frac{1}{x}\,dx$ („nach Variablen getrennt“) $\ \Leftrightarrow \int \frac{1}{y}\,dy = \int -\frac{1}{x}\,dx$` },
        { t: r`$\Leftrightarrow \ln|y| = -\ln|x| + c \quad | e^{(\ldots)},\ c \in \mathbb{R}$` },
        { t: r`$\Leftrightarrow |y| = e^{-\ln|x| + c} = e^{-\ln|x|} \cdot e^c = \frac{1}{e^{\ln|x|}} \cdot e^c = \frac{1}{|x|} \cdot e^c$` },
        { t: r`$\Leftrightarrow y = \pm\frac{1}{x} \cdot e^c = \underbrace{\pm e^c}_{\bar{c}} \cdot \frac{1}{x}$, $\ \bar{c} \in \mathbb{R} \setminus \{0\}$` },
        { t: r`2. Fall $y = 0$: $\Rightarrow y' = 0$. Einsetzen in $y' = -\frac{y}{x}$: $0 = -\frac{0}{x}$ ✓, also ist $y = 0$ eine weitere Lösung.` },
        { t: r`1. und 2. Fall zusammengefasst: $y(x) = \bar{c} \cdot \frac{1}{x}$ mit $\bar{c} \in \mathbb{R}$ („allgemeine Lösung“)` },
      ],
      kern: r`Fallunterscheidung beim Teilen durch $y$; am Ende fasst $\bar{c} \in \mathbb{R}$ beide Fälle zusammen.`,
      check: { frage: r`Warum ist $\bar{c} = \pm e^c$ nie 0?`, antwort: r`Weil $e^c > 0$ für jedes $c$. Die 0 kommt erst durch den 2. Fall dazu.` },
      karten: ['vl20-trennung-aufgabe'],
    },
    {
      id: 'vl20-d06',
      folien: '13',
      titel: 'Stationäre Lösung',
      folie: r`Konstante Lösungen einer gewöhnlichen DGL 1. Ordnung heißen **stationäre Lösungen**.`,
      notizen: [
        { t: r`Aus dem Beispiel von eben: stationäre Lösung $y = 0$` },
      ],
      kern: r`Konstante Lösungen ($y' = 0$) heißen stationär.`,
      karten: ['vl20-begriffe'],
    },
    {
      id: 'vl20-d07',
      folien: '14–15',
      titel: r`Exponentialansatz 1: $y' + \alpha y = 0$`,
      folie: r`$y' + \alpha y = 0$ mit $\alpha \in \mathbb{R}$ („lineare homogene DGL 1. Ordnung mit konstanten Koeffizienten“) hat die allgemeine Lösung $y(x) = c \cdot e^{-\alpha x}$, $c \in \mathbb{R}$.

Beispiel: $y' - 4y = 0$`,
      notizen: [
        { t: r`Bei uns ist $\alpha = -4$ $\Rightarrow y(x) = c \cdot e^{-(-4)x} = c \cdot e^{4x}$, $c \in \mathbb{R}$` },
        { t: r`Probe: $y'(x) = 4ce^{4x}$. Einsetzen in die DGL: $4c \cdot e^{4x} - 4 \cdot c \cdot e^{4x} = 0$ ✓` },
      ],
      kern: r`$y' + \alpha y = 0 \Rightarrow y = ce^{-\alpha x}$. Auf das Vorzeichen von $\alpha$ achten.`,
      karten: ['vl20-exp1'],
    },
    {
      id: 'vl20-d08',
      folien: '16–17',
      titel: r`Exponentialansatz 2: $y' + p(x)\,y = 0$`,
      folie: r`$y' + p(x) \cdot y = 0$ („lineare homogene DGL 1. Ordnung, nicht unbedingt konstante Koeffizienten“) hat die allgemeine Lösung $y(x) = c \cdot e^{-\int p(x)\,dx}$, $c \in \mathbb{R}$.

Beispiel: $y' + \cos(x) \cdot y = 0$`,
      notizen: [
        { t: r`$\Rightarrow y(x) = c \cdot e^{-\int \cos(x)\,dx} = c \cdot e^{-\sin(x)}$, $c \in \mathbb{R}$`, w: r`Gelb: $p(x) = \cos(x)$ aus der DGL in die Formel.` },
        { t: r`Probe: $y'(x) = -\cos(x) \cdot c \cdot e^{-\sin(x)}$` },
        { t: r`Einsetzen: $-\cos(x) \cdot c \cdot e^{-\sin(x)} + \cos(x) \cdot c \cdot e^{-\sin(x)} = 0$ ✓` },
      ],
      kern: r`$y' + p(x)y = 0 \Rightarrow y = c \cdot e^{-\int p(x)\,dx}$.`,
      karten: ['vl20-exp2', 'vl20-exp-aufgabe', 'vl20-verfahren-mc'],
    },
  ],
};
