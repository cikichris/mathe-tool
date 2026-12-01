// Vorlesung 15 (30.11.2026): Monotonie, lokale und globale Extrema
const r = String.raw;

const MONO = r`VL 15, Folie 5: $f'(x) \ge 0$ auf $I$ $\Rightarrow$ $f$ monoton wachsend in $I$; $f'(x) \le 0$ auf $I$ $\Rightarrow$ $f$ monoton fallend in $I$`;
const F2 = r`VL 15, Folie 12: $f'(x_0) = 0$ und $f''(x_0) > 0$ $\Rightarrow$ lokales Minimum; $f'(x_0) = 0$ und $f''(x_0) < 0$ $\Rightarrow$ lokales Maximum`;
const VZW = r`VL 15, Folie 13: $f'(x_0) = 0$ und Vorzeichenwechsel von $f'$ bei $x_0$: von $-$ nach $+$ lokales Minimum, von $+$ nach $-$ lokales Maximum`;
const GLOBAL = r`VL 15, Folie 20: lokale Extrema und Intervallgrenzen berechnen, dann alle Funktionswerte vergleichen`;
const POTENZ = r`VL 12, Folie 11 (Potenzregel): $(x^k)' = k \cdot x^{k-1}$`;
const PQ = r`VL 3, Folie 13 ($pq$-Formel): $x^2 + px + q = 0 \Rightarrow x_{1/2} = -\frac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}$`;
const NP = r`VL 3, Folie 17 (Satz vom Nullprodukt): $a \cdot b = 0 \Leftrightarrow a = 0 \lor b = 0$`;

export default {
  id: 'vl15',
  art: 'vorlesung',
  nummer: 15,
  datum: '2026-11-30',
  titel: 'Monotonie und Extrema',
  ueberblick: r`Wann eine Funktion **monoton wachsend** oder **fallend** ist und wie man das mit der ersten Ableitung prüft. Dann **lokale Extrema** (Hoch- und Tiefpunkte) mit zwei Verfahren: über die zweite Ableitung und über den **Vorzeichenwechsel** von $f'$. Zum Schluss **globale Extrema** und Randextrema auf einem Intervall $[a; b]$. Als Anwendung die optimale Bestellmenge in der Logistik.`,

  karten: [
    // ---------------- Monotonie ----------------
    {
      id: 'vl15-monotonie-def',
      typ: 'definition',
      thema: 'Monotonie',
      quelle: 'VL 15, Folie 3',
      frage: r`Wann heißt eine Funktion $f$ in einem Intervall $I$ monoton wachsend bzw. monoton fallend?`,
      antwort: r`- **monoton wachsend in $I$**, falls für alle $x_1, x_2 \in I$ mit $x_1 < x_2$ gilt: $f(x_1) \le f(x_2)$
- **monoton fallend in $I$**, falls für alle $x_1, x_2 \in I$ mit $x_1 < x_2$ gilt: $f(x_1) \ge f(x_2)$`,
      merke: r`Wachsend: Geht man nach rechts, geht es (nicht) nach unten. Fallend: Geht man nach rechts, geht es (nicht) nach oben. Monotonie gibt man immer **für ein Intervall** an.`,
    },
    {
      id: 'vl15-monotonie-ableitung',
      typ: 'satz',
      thema: 'Monotonie',
      quelle: 'VL 15, Folie 5',
      frage: r`Wie hängen Monotonie und erste Ableitung zusammen?`,
      antwort: r`Sei $f$ differenzierbar und $I$ ein Intervall im Definitionsbereich.

- $f'(x) \ge 0$ für alle $x \in I$ $\Rightarrow$ $f$ ist monoton wachsend in $I$
- $f'(x) \le 0$ für alle $x \in I$ $\Rightarrow$ $f$ ist monoton fallend in $I$`,
      merke: r`Die Ableitung ist die Steigung. Positive Steigung heißt bergauf, negative heißt bergab. Die Grenzen der Intervalle sind die Stellen mit $f'(x) = 0$ (waagerechte Tangente).`,
    },
    {
      id: 'vl15-monotonie-aufgabe',
      typ: 'aufgabe',
      thema: 'Monotonie',
      quelle: 'VL 15, Folien 4 und 6 mit Notizseite',
      herkunft: 'vorlesung',
      rezept: 'vl15-monotonie-ableitung',
      frage: r`Bestimme die Intervalle, in denen $f: \mathbb{R} \to \mathbb{R},\ f(x) = 2x^3 - 4x + 1$ monoton wachsend bzw. fallend ist.`,
      tipps: [r`Erst $f'(x) = 0$ lösen: Dort ändert sich das Monotonieverhalten.`, r`Dann in jedem Intervall einen Testwert in $f'$ einsetzen, z. B. $-1$, $0$ und $1$.`],
      schritte: [
        { t: r`$f'(x) = 6x^2 - 4$`, q: POTENZ },
        { t: r`$f'(x) = 0 \Leftrightarrow 6x^2 - 4 = 0 \Leftrightarrow 6x^2 = 4 \Leftrightarrow x^2 = \dfrac{2}{3}$`, w: r`$+4$, dann $:6$.` },
        { t: r`$\Leftrightarrow x_1 = \sqrt{\dfrac{2}{3}},\ x_2 = -\sqrt{\dfrac{2}{3}}$`, w: r`An diesen beiden Stellen gibt es waagerechte Tangenten ($\sqrt{2/3} \approx 0{,}82$).` },
        { t: r`Intervalle: $\left(-\infty; -\sqrt{\frac{2}{3}}\right]$, $\left[-\sqrt{\frac{2}{3}}; \sqrt{\frac{2}{3}}\right]$, $\left[\sqrt{\frac{2}{3}}; \infty\right)$`, w: r`Zwischen zwei Nullstellen von $f'$ kann $f'$ das Vorzeichen nicht wechseln. Ein Testwert pro Intervall reicht.` },
        { t: r`Testwerte: $f'(-1) = 2 > 0$, $\ f'(0) = -4 < 0$, $\ f'(1) = 2 > 0$`, q: MONO },
        { t: r`$f$ ist monoton wachsend in $\left(-\infty; -\sqrt{\frac{2}{3}}\right]$, monoton fallend in $\left[-\sqrt{\frac{2}{3}}; \sqrt{\frac{2}{3}}\right]$ und monoton wachsend in $\left[\sqrt{\frac{2}{3}}; \infty\right)$` },
      ],
      plotLoesung: {
        x: [-2, 2], y: [-3, 5], u: 34, grid: 1,
        fns: [{ f: (x) => 2 * x ** 3 - 4 * x + 1 }],
        points: [[-Math.sqrt(2 / 3), 2 * (-Math.sqrt(2 / 3)) ** 3 + 4 * Math.sqrt(2 / 3) + 1], [Math.sqrt(2 / 3), 2 * Math.sqrt(2 / 3) ** 3 - 4 * Math.sqrt(2 / 3) + 1]],
        alt: 'Kubische Funktion mit Hochpunkt bei etwa x = −0,82 und Tiefpunkt bei etwa x = 0,82',
      },
      ergebnis: r`wachsend in $\left(-\infty; -\sqrt{\frac{2}{3}}\right]$, fallend in $\left[-\sqrt{\frac{2}{3}}; \sqrt{\frac{2}{3}}\right]$, wachsend in $\left[\sqrt{\frac{2}{3}}; \infty\right)$`,
      fehler: [r`Die negative Lösung $-\sqrt{\frac{2}{3}}$ vergessen.`, r`Testwerte in $f$ statt in $f'$ einsetzen: Es geht um das Vorzeichen der **Steigung**.`],
    },
    {
      id: 'vl15-monotonie-mc',
      typ: 'verstaendnis',
      thema: 'Monotonie',
      quelle: 'VL 15, Folie 5',
      herkunft: 'zusatz',
      frage: r`Für eine Funktion gilt $f'(x) = (x - 2)^2$. Was folgt?`,
      optionen: [r`$f$ ist auf ganz $\mathbb{R}$ monoton wachsend`, r`$f$ ist fallend bis $x = 2$, dann wachsend`, r`$f$ hat bei $x = 2$ ein lokales Minimum`, r`$f$ ist auf ganz $\mathbb{R}$ monoton fallend`],
      richtig: 0,
      erklaerung: r`Ein Quadrat ist nie negativ: $f'(x) \ge 0$ für alle $x$, also monoton wachsend. Bei $x = 2$ ist zwar $f'(2) = 0$, aber $f'$ wechselt das Vorzeichen nicht: kein Extremum, nur eine waagerechte Tangente.`,
    },

    // ---------------- Lokale Extrema ----------------
    {
      id: 'vl15-logistik',
      typ: 'verstaendnis',
      thema: 'Extrema',
      quelle: 'VL 15, Folien 8 bis 10 (Beispiel von Prof. Abel)',
      frage: r`Logistik: Pro Stück sinken die bestellfixen Kosten $K_f$ mit der Bestellmenge, die Lagerkosten $K_{var}$ steigen. Welche Bestellmenge ist optimal?`,
      optionen: [r`Die Menge, bei der die Gesamtkosten $K_G = K_f + K_{var}$ ihr Minimum haben`, r`Die größtmögliche Menge, weil $K_f$ dann am kleinsten ist`, r`Die kleinstmögliche Menge, weil $K_{var}$ dann am kleinsten ist`, r`Jede Menge ist gleich gut`],
      richtig: 0,
      erklaerung: r`Gesucht ist der **Tiefpunkt** der Gesamtkostenkurve $K_G$. Dort ist die Tangente waagerecht. Genau solche Extrempunkte lernt man in dieser Vorlesung zu berechnen.`,
    },
    {
      id: 'vl15-lokale-extrema',
      typ: 'definition',
      thema: 'Extrema',
      quelle: 'VL 15, Folie 11',
      frage: r`Was ist ein lokales Minimum bzw. lokales Maximum?`,
      antwort: r`$f$ hat an der Stelle $x_e$ ein

- **lokales Minimum**, falls es ein offenes Intervall $I$ um $x_e$ gibt mit $f(x_e) \le f(x)$ für alle $x \in I$,
- **lokales Maximum**, falls es ein offenes Intervall $I$ um $x_e$ gibt mit $f(x_e) \ge f(x)$ für alle $x \in I$.

„Lokal“ heißt: Nur in der Nähe von $x_e$ ist kein Wert kleiner (bzw. größer).`,
      merke: r`Skizze aus den Notizen: An Hoch- und Tiefpunkten ist die Tangente waagerecht. Aber nicht jede waagerechte Tangente gehört zu einem Extremum (Sattelpunkt: Der Graph steigt davor und danach).`,
    },
    {
      id: 'vl15-extrema-f2',
      typ: 'satz',
      thema: 'Extrema',
      quelle: 'VL 15, Folie 12',
      frage: r`Wie erkennt man lokale Extrema mit der zweiten Ableitung?`,
      antwort: r`Sei $f$ zweimal differenzierbar.

- $f'(x_0) = 0$ und $f''(x_0) > 0$ $\Rightarrow$ **lokales Minimum** bei $x_0$
- $f'(x_0) = 0$ und $f''(x_0) < 0$ $\Rightarrow$ **lokales Maximum** bei $x_0$`,
      merke: r`Merkbild aus der Vorlesung: Ein lachender Mund ☺ ist nach oben offen (positiv → Minimum unten im Mund), ein trauriger ☹ ist nach unten offen (negativ → Maximum). Ist $f''(x_0) = 0$, sagt dieses Verfahren **nichts**.`,
    },
    {
      id: 'vl15-extrema-vzw',
      typ: 'satz',
      thema: 'Extrema',
      quelle: 'VL 15, Folie 13',
      frage: r`Wie erkennt man lokale Extrema mit dem Vorzeichenwechsel der ersten Ableitung?`,
      antwort: r`Sei $f$ differenzierbar und $f'(x_0) = 0$.

- $f'$ wechselt bei $x_0$ von **$-$ nach $+$** (erst fallend, dann wachsend) $\Rightarrow$ **lokales Minimum**
- $f'$ wechselt bei $x_0$ von **$+$ nach $-$** (erst wachsend, dann fallend) $\Rightarrow$ **lokales Maximum**

Genauer: Es gibt ein Intervall $(a; b)$ um $x_0$, in dem $f'$ links von $x_0$ das eine und rechts das andere Vorzeichen hat.`,
      merke: r`Praktisch: eine kleine Tabelle mit Testwerten links und rechts von $x_0$ (wie in den Notizen zu $x^4$). Dieses Verfahren funktioniert auch, wenn $f''(x_0) = 0$ ist.`,
    },
    {
      id: 'vl15-bemerkungen-mc',
      typ: 'verstaendnis',
      thema: 'Extrema',
      quelle: 'VL 15, Folie 14',
      frage: r`Es gilt $f'(x_0) = 0$ und $f''(x_0) = 0$. Was kann man sagen?`,
      optionen: [r`Noch nichts: Man muss den Vorzeichenwechsel von $f'$ prüfen`, r`Bei $x_0$ liegt sicher kein Extremum`, r`Bei $x_0$ liegt sicher ein Minimum`, r`Bei $x_0$ liegt sicher ein Sattelpunkt`],
      richtig: 0,
      erklaerung: r`Folie 14 (mit Ausrufezeichen in den Notizen): Aus $f''(x_0) = 0$ folgt **nicht**, dass kein Extremum vorliegt. Beispiel $x^4$: $f''(0) = 0$, trotzdem Minimum bei 0. Bei $x^3$ dagegen: $f''(0) = 0$ und kein Extremum. Also mit dem Vorzeichenwechsel weiter prüfen.`,
    },
    {
      id: 'vl15-extrema-rezept',
      typ: 'verfahren',
      thema: 'Extrema',
      quelle: 'VL 15, Folien 12 bis 15 (Ablauf von Claude zusammengefasst)',
      herkunft: 'zusatz',
      frage: r`Wie bestimmst du die lokalen Extrema (Hoch- und Tiefpunkte) einer Funktion?`,
      antwort: r`1. $f'(x)$ und $f''(x)$ bilden.
2. **Notwendige Bedingung:** $f'(x) = 0$ lösen. Die Lösungen sind die Kandidaten.
3. **Jeden Kandidaten in $f''$ einsetzen:** $f'' > 0$ Minimum, $f'' < 0$ Maximum.
4. Ist $f''(x_0) = 0$: **Vorzeichenwechsel** von $f'$ mit Testwerten links und rechts prüfen.
5. Bei Extrem**punkten** noch die $y$-Koordinate $f(x_0)$ ausrechnen.`,
      merke: r`„Extremstelle“ heißt nur $x$, „Extrempunkt“ heißt $(x; f(x))$. Auf das Wort in der Aufgabe achten.`,
    },
    {
      id: 'vl15-extrema-aufgabe1',
      typ: 'aufgabe',
      thema: 'Extrema',
      quelle: 'VL 15, Folie 15, Beispiel 1 mit Notizseite',
      herkunft: 'vorlesung',
      rezept: 'vl15-extrema-rezept',
      frage: r`Bestimme die lokalen Extrema von $f: \mathbb{R} \to \mathbb{R},\ f(x) = \dfrac{1}{4}x^4 + x^3 - 2x^2$.`,
      tipps: [r`$f'(x) = x^3 + 3x^2 - 4x$: Kein Absolutglied, also $x$ ausklammern.`, r`Drei Kandidaten. Jeden in $f''(x) = 3x^2 + 6x - 4$ einsetzen.`],
      schritte: [
        { t: r`$f'(x) = x^3 + 3x^2 - 4x$, $\quad f''(x) = 3x^2 + 6x - 4$`, q: POTENZ },
        { t: r`$f'(x) = 0 \Leftrightarrow x \cdot (x^2 + 3x - 4) = 0$`, w: r`$x$ ausklammern.` },
        { t: r`$\Leftrightarrow x = 0 \lor x^2 + 3x - 4 = 0$`, q: NP },
        { t: r`$x_{2/3} = -\dfrac{3}{2} \pm \sqrt{\left(\dfrac{3}{2}\right)^2 + 4} = -\dfrac{3}{2} \pm \dfrac{5}{2}$, also $x_1 = 0,\ x_2 = 1,\ x_3 = -4$`, w: r`$\frac{9}{4} + \frac{16}{4} = \frac{25}{4}$, Wurzel $\frac{5}{2}$.`, q: PQ },
        { t: r`$f''(0) = -4 < 0$ $\Rightarrow$ lokales Maximum bei $x_1 = 0$`, q: F2 },
        { t: r`$f''(1) = 5 > 0$ $\Rightarrow$ lokales Minimum bei $x_2 = 1$; $\ f''(-4) = 20 > 0$ $\Rightarrow$ lokales Minimum bei $x_3 = -4$` },
        { t: r`Falls nach Extrem**punkten** gefragt ist: $f(0) = 0$, $\ f(1) = -\dfrac{3}{4}$, $\ f(-4) = -32$, also Hochpunkt $(0; 0)$, Tiefpunkte $\left(1; -\frac{3}{4}\right)$ und $(-4; -32)$`, w: r`Hinweis aus den Notizen: Bei Extrempunkten müssen noch die $y$-Koordinaten berechnet werden. Die Werte hat Claude ergänzt: $f(-4) = 64 - 64 - 32 = -32$.` },
      ],
      ergebnis: r`lokales Maximum bei $x = 0$, lokale Minima bei $x = 1$ und $x = -4$ (Punkte $(0; 0)$, $\left(1; -\frac{3}{4}\right)$, $(-4; -32)$)`,
      fehler: [r`Durch $x$ teilen statt ausklammern: Dann geht der Kandidat $x = 0$ verloren.`, r`Kandidaten in $f'$ statt in $f''$ einsetzen: $f'$ ist dort immer 0.`],
    },
    {
      id: 'vl15-extrema-x4',
      typ: 'aufgabe',
      thema: 'Extrema',
      quelle: 'VL 15, Folie 15, Beispiel 2 mit Notizseite',
      herkunft: 'vorlesung',
      rezept: 'vl15-extrema-vzw',
      frage: r`Bestimme die lokalen Extrema von $f: \mathbb{R} \to \mathbb{R},\ f(x) = x^4$.`,
      tipps: [r`$f''(0) = 0$: Die zweite Ableitung hilft hier nicht.`, r`Vorzeichen von $f'$ links und rechts von 0 prüfen, z. B. bei $-1$ und $1$.`],
      schritte: [
        { t: r`$f'(x) = 4x^3$, $\quad f''(x) = 12x^2$`, q: POTENZ },
        { t: r`$f'(x) = 0 \Leftrightarrow 4x^3 = 0 \Leftrightarrow x^3 = 0 \Leftrightarrow x = 0$`, w: r`$:4$, dann dritte Wurzel.` },
        { t: r`$f''(0) = 0$: Hier kann nicht geschlussfolgert werden, ob ein lokales Extremum vorliegt oder nicht!`, q: r`VL 15, Folie 14: Aus $f'(x_0) = 0$ und $f''(x_0) = 0$ folgt nichts.` },
        { t: r`$$\begin{array}{c|c|c|c} x & -1 & 0 & 1 \\ \hline f'(x) & -4 & 0 & 4 \end{array}$$ Vorzeichenwechsel von „$-$“ zu „$+$“`, w: r`Testwerte links und rechts von 0 in $f'$ einsetzen.`, q: VZW },
        { t: r`$\Rightarrow$ lokales Minimum bei $x = 0$`, w: r`Passt zum Graphen: $x^4$ sieht aus wie eine flache Parabel mit Tiefpunkt $(0; 0)$.` },
      ],
      ergebnis: r`lokales Minimum bei $x = 0$ (Vorzeichenwechsel von $f'$ von $-$ nach $+$)`,
      fehler: [r`Aus $f''(0) = 0$ schließen, dass es kein Extremum gibt.`],
    },

    // ---------------- Globale Extrema ----------------
    {
      id: 'vl15-globale-extrema',
      typ: 'definition',
      thema: 'Extrema',
      quelle: 'VL 15, Folien 16 und 17',
      frage: r`Was ist ein globales Minimum bzw. Maximum, und wo kann es liegen?`,
      antwort: r`$f$ hat bei $x_0 \in D$ ein **globales Minimum**, falls $f(x_0) \le f(x)$ für **alle** $x \in D$, und ein **globales Maximum**, falls $f(x_0) \ge f(x)$ für alle $x \in D$.

- Kandidaten sind die lokalen Extrema.
- Ist $D$ ein (halb-)abgeschlossenes Intervall, können globale Extrema auch **am Rand** liegen (**Randextrema**).
- Es kann sein, dass es keine globalen Extrema gibt.
- Differenzierbare Funktionen auf $[a; b]$ haben immer ein globales Minimum und ein globales Maximum.`,
      merke: r`Lokal = der höchste Punkt in der Umgebung, global = der höchste Punkt überhaupt. Ein globales Extremum im Inneren ist immer auch ein lokales.`,
    },
    {
      id: 'vl15-global-beispiele',
      typ: 'verstaendnis',
      thema: 'Extrema',
      quelle: 'VL 15, Folien 18 und 19',
      frage: r`$f(x) = x^4$ einmal auf $D = \mathbb{R}$ und einmal auf $D = [0; 10]$. Welche Aussage stimmt?`,
      optionen: [r`Auf $\mathbb{R}$: nur globales Minimum $(0; 0)$. Auf $[0; 10]$: globales Minimum $(0; 0)$ und globales Maximum $(10; 10\,000)$`, r`Auf beiden Definitionsbereichen gibt es nur ein globales Minimum`, r`Auf $\mathbb{R}$ ist $(0; 0)$ ein globales Maximum`, r`Auf $[0; 10]$ gibt es kein globales Maximum`],
      richtig: 0,
      erklaerung: r`Auf $\mathbb{R}$ wächst $x^4$ unbegrenzt: kein globales Maximum. Auf $[0; 10]$ endet der Graph bei $x = 10$: Dort liegt das globale Maximum am Rand (Randextremum).`,
    },
    {
      id: 'vl15-global-verfahren',
      typ: 'verfahren',
      thema: 'Extrema',
      quelle: 'VL 15, Folie 20',
      frage: r`Wie bestimmt man die globalen Extrema einer differenzierbaren Funktion $f: [a; b] \to \mathbb{R}$?`,
      antwort: r`1. Alle **lokalen Extrema** bestimmen.
2. Die **Funktionswerte** der lokalen Extremstellen in $[a; b]$ berechnen.
3. Die Funktionswerte an den **Intervallgrenzen** $a$ und $b$ berechnen.
4. **Vergleichen:** Kleinster Wert = globales Minimum, größter Wert = globales Maximum.`,
      merke: r`Die Ränder nie vergessen! Und nur Kandidaten verwenden, die im Intervall liegen.`,
    },
    {
      id: 'vl15-global-aufgabe',
      typ: 'aufgabe',
      thema: 'Extrema',
      quelle: 'VL 15, Folien 21 und 22 mit Notizseite',
      herkunft: 'vorlesung',
      rezept: 'vl15-global-verfahren',
      frage: r`Bestimme die globalen Extrema von $f: [0; 3] \to \mathbb{R},\ f(x) = 2x^3 - 9x^2 + 12x - 1$.`,
      tipps: [r`Erst die lokalen Extrema: $f'(x) = 6x^2 - 18x + 12 = 0$, durch 6 teilen.`, r`Dann $f$ an den lokalen Extremstellen **und** an den Rändern 0 und 3 ausrechnen und vergleichen.`],
      schritte: [
        { t: r`$f'(x) = 6x^2 - 18x + 12$, $\quad f''(x) = 12x - 18$`, q: POTENZ },
        { t: r`$f'(x) = 0 \Leftrightarrow x^2 - 3x + 2 = 0 \Leftrightarrow x_{1/2} = \dfrac{3}{2} \pm \sqrt{\dfrac{9}{4} - 2} = \dfrac{3}{2} \pm \dfrac{1}{2}$`, w: r`Durch 6 teilen, dann $pq$-Formel.`, q: PQ },
        { t: r`$x_1 = 2 \in D$, $\ x_2 = 1 \in D$`, w: r`Prüfen, ob die Kandidaten im Intervall $[0; 3]$ liegen.` },
        { t: r`$f''(2) = 6 > 0$ $\Rightarrow$ lokales Minimum bei 2; $\ f''(1) = -6 < 0$ $\Rightarrow$ lokales Maximum bei 1`, q: F2 },
        { t: r`Funktionswerte: $f(2) = 3$, $\ f(1) = 4$, $\ f(0) = -1$, $\ f(3) = 8$`, w: r`Auch die Ränder 0 und 3 einsetzen. $f(3) = 54 - 81 + 36 - 1 = 8$.`, q: GLOBAL },
        { t: r`Kleinster Wert $-1$ bei $x = 0$, größter Wert $8$ bei $x = 3$: globales Minimum im Punkt $(0; -1)$, globales Maximum im Punkt $(3; 8)$`, w: r`Beide liegen am Rand: Randextrema. Die lokalen Extrema bei 1 und 2 sind nicht global.` },
      ],
      plotLoesung: {
        x: [-0.5, 3.5], y: [-1.5, 8.5], u: 26, grid: 1,
        fns: [{ f: (x) => 2 * x ** 3 - 9 * x ** 2 + 12 * x - 1, from: 0, to: 3 }],
        points: [[0, -1], [1, 4], [2, 3], [3, 8]],
        alt: 'Graph auf [0; 3] mit lokalem Maximum (1; 4), lokalem Minimum (2; 3) und den Randpunkten (0; −1) und (3; 8)',
      },
      ergebnis: r`globales Minimum $(0; -1)$, globales Maximum $(3; 8)$ (beides Randextrema)`,
      fehler: [r`Die Randwerte $f(0)$ und $f(3)$ vergessen und die lokalen Extrema für global halten.`],
    },
  ],

  formelblatt: [
    {
      id: 'fb-monotonie-extrema',
      titel: 'Monotonie und Extrema',
      inhalt: r`$f' \ge 0$: wachsend, $f' \le 0$: fallend. Extrema: $f'(x_0) = 0$, dann $f''(x_0) > 0$ Min, $< 0$ Max; bei $f''(x_0) = 0$ Vorzeichenwechsel von $f'$ prüfen ($-\to+$ Min, $+\to-$ Max). Global auf $[a; b]$: lokale Extrema und Ränder vergleichen.`,
    },
  ],
};
