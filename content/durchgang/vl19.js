// Vorlesung 19 (14.12.2026) durchgehen: Integrale kombiniert, Bestand rekonstruieren, komplexe Zahlen
const r = String.raw;

export default {
  unit: 'vl19',
  abschnitte: [
    {
      id: 'vl19-d01',
      folien: '3 und Notizseite',
      titel: r`Beispiel 6: $\int \sin(\sqrt{x})\,dx$, Substitution und partiell`,
      folie: r`6) $\int \sin(\sqrt{x})\,dx$: Kombination aus Substitution und partieller Integration`,
      notizen: [
        { t: r`Substitution: $z(x) = \sqrt{x} \Rightarrow \frac{dz}{dx} = \frac{1}{2\sqrt{x}} \Leftrightarrow dz = \frac{dx}{2\sqrt{x}} \Leftrightarrow 2\sqrt{x}\,dz = dx$` },
        { t: r`$\Rightarrow \int \sin(\sqrt{x})\,dx = \int \sin(z) \cdot 2\sqrt{x}\,dz = \int \sin(z) \cdot 2z\,dz$`, w: r`$\sqrt{x} = z$ einsetzen.` },
        { t: r`Partielle Integration: $u(z) = 2z$, $u'(z) = 2$; $v'(z) = \sin(z)$, $v(z) = -\cos(z)$` },
        { t: r`$\int \sin(z) \cdot 2z\,dz = 2z \cdot (-\cos(z)) - \int 2 \cdot (-\cos(z))\,dz = -2z\cos(z) + 2\sin(z) + c$` },
        { t: r`$= -2\sqrt{x}\cos(\sqrt{x}) + 2\sin(\sqrt{x}) + c$, $c \in \mathbb{R}$`, w: r`Rücksubstitution.` },
      ],
      kern: r`Manchmal braucht ein Integral beide Methoden nacheinander.`,
      karten: ['vl19-sin-wurzel'],
    },
    {
      id: 'vl19-d02',
      folien: '4–6 und Notizseite',
      titel: 'Ergänzte Grundintegrale und Wassertank',
      folie: r`Neu in der Tabelle: $\int \tan(x)\,dx = -\ln|\cos(x)| + c$ und $\int \ln(x)\,dx = x\ln(x) - x + c$.

Anwendungen der Integralrechnung: Bestände rekonstruieren, Flächen, Mittelwerte, Volumen und Oberfläche von Rotationskörpern, Schwerpunkte …

Wassertank (40 000 m³, morgens voll), Änderungsrate $f(t) = -t^3 + 39t^2 - 360t$ in m³/h. Wie viel Wasser ist am Ende des Tages drin?`,
      notizen: [
        { t: r`$\int_0^{24} (-t^3 + 39t^2 - 360t)\,dt = \left[-\frac{1}{4}t^4 + 13t^3 - 180t^2\right]_0^{24}$` },
        { t: r`$= -\frac{1}{4} \cdot 24^4 + 13 \cdot 24^3 - 180 \cdot 24^2 - 0 = -6912$` },
        { t: r`$40\,000 - 6912 = 33\,088$: Am Ende des Tages sind 33 088 m³ Wasser im Tank.`, w: r`Integral der Änderungsrate = Änderung des Bestands.` },
      ],
      kern: r`Bestand am Ende = Anfangsbestand + Integral der Änderungsrate.`,
      karten: ['vl19-grundintegrale', 'vl19-bestand'],
    },
    {
      id: 'vl19-d03',
      folien: '8–10',
      titel: 'Imaginäre Einheit und komplexe Zahlen',
      folie: r`$x^2 - 1 = 0$ hat zwei Lösungen, $x^2 + 1 = 0$ keine reelle. Die **imaginäre Einheit** $i$ ist eine Lösung von $x^2 = -1$: $i^2 = -1$ (in der Elektrotechnik $j$). Achtung: $i = \sqrt{-1}$ zu definieren führt zu Widersprüchen.

Komplexe Zahlen $\mathbb{C}$: $z = a + i \cdot b$ mit $a, b \in \mathbb{R}$ (kartesische Form), Realteil $a$, Imaginärteil $b$.`,
      notizen: [
        { t: r`1) $x^2 - 1 = 0 \Leftrightarrow x^2 = 1 \Leftrightarrow x_1 = 1,\ x_2 = -1$` },
        { t: r`2) $x^2 + 1 = 0 \Leftrightarrow x^2 = -1$: Diese Gleichung hat keine reellen Lösungen.` },
        { t: r`Die reellen Zahlen sind eine Teilmenge der komplexen Zahlen (mit Imaginärteil $b = 0$).` },
      ],
      kern: r`$i^2 = -1$, und jede komplexe Zahl ist $a + ib$ mit reellem Real- und Imaginärteil.`,
      check: { frage: r`Was ist $i^3$?`, antwort: r`$i^3 = i^2 \cdot i = -i$` },
      karten: ['vl19-imaginaer', 'vl19-komplex'],
    },
    {
      id: 'vl19-d04',
      folien: '11 und Notizseite',
      titel: 'Komplex konjugiert und die Zahlenebene',
      folie: r`Zu $z = a + i \cdot b$ ist $\bar{z} = a - i \cdot b$ die komplex konjugierte Zahl.`,
      notizen: [
        { t: r`z. B. $z = 2 + i \cdot 5 \Rightarrow \bar{z} = 2 - i \cdot 5$` },
        { t: r`Warum „kartesische“ Darstellungsform? Man zeichnet $z$ als Punkt: Realteil auf der reellen Achse (waagerecht), Imaginärteil auf der imaginären Achse (senkrecht).` },
        { t: r`z. B. $z = 3 + i$, $\bar{z} = 3 - i$: im Vergleich zu $z$ an der reellen Achse gespiegelt.` },
      ],
      plot: {
        x: [-1, 5], y: [-2.5, 2.5], u: 34, grid: 1,
        points: [[3, 1], [3, -1]],
        labels: [{ at: [3.25, 1.15], text: 'z' }, { at: [3.25, -0.85], text: 'z̄' }],
        alt: 'Zahlenebene mit z = 3 + i oberhalb und z̄ = 3 − i unterhalb der reellen Achse',
      },
      kern: r`Konjugieren dreht nur das Vorzeichen des Imaginärteils: Spiegelung an der reellen Achse.`,
      karten: ['vl19-teile-mc'],
    },
    {
      id: 'vl19-d05',
      folien: '12–14',
      titel: 'Komplexe Lösungen quadratischer Gleichungen',
      folie: r`$x^2 + px + q = 0$ mit $p, q \in \mathbb{R}$, Diskriminante $D = \left(\frac{p}{2}\right)^2 - q$.

Reell: $D > 0$ zwei Lösungen, $D = 0$ eine doppelte, $D < 0$ keine.

Komplex: Bei $D < 0$ gibt es zwei zueinander komplex konjugierte Lösungen $x_{1/2} = -\frac{p}{2} \pm i \cdot \sqrt{-\left(\left(\frac{p}{2}\right)^2 - q\right)}$.`,
      notizen: [
        { t: r`$-\frac{p}{2}$ ist der Realteil, die Wurzel der Imaginärteil.`, w: r`Gelb markiert: $D < 0$, das $i$ und das Minus unter der Wurzel. Das Minus macht den Term unter der Wurzel positiv.` },
        { t: r`Ergebnis: zwei zueinander komplex konjugierte Zahlen.` },
      ],
      kern: r`Bei $D < 0$: $x_{1/2} = -\frac{p}{2} \pm i\sqrt{-D}$.`,
      karten: ['vl19-diskriminante'],
    },
    {
      id: 'vl19-d06',
      folien: '15 und Notizseiten',
      titel: r`Beispiel $2x^2 - 12x + 26 = 0$ mit Probe`,
      folie: r`$2x^2 - 12x + 26 = 0$`,
      notizen: [
        { t: r`$\Leftrightarrow x^2 - 6x + 13 = 0 \quad (:2)$` },
        { t: r`$D = \left(\frac{-6}{2}\right)^2 - 13 = -4 < 0$: Die Gleichung hat keine reellen Lösungen, sondern zwei zueinander komplex konjugierte Lösungen.` },
        { t: r`$x_{1/2} = -\frac{-6}{2} \pm i \cdot \sqrt{-(-4)} = 3 \pm i \cdot \sqrt{4} = 3 \pm i \cdot 2$, also $x_1 = 3 + i \cdot 2$, $x_2 = 3 - i \cdot 2$` },
        { t: r`Probe für $x_1$: $2(3 + 2i)^2 - 12(3 + 2i) + 26 = 2(9 + 12i + 4i^2) - 36 - 24i + 26 = 2(9 + 12i - 4) - 10 - 24i = 10 + 24i - 10 - 24i = 0$ ✓`, w: r`Mit $i^2 = -1$. Die Probe für $x_2$ geht genauso, nur mit umgedrehten Vorzeichen vor $12i$ und $24i$.` },
      ],
      kern: r`Normieren, $D$ berechnen, bei $D < 0$ die komplexe Formel nehmen. Probe mit $i^2 = -1$.`,
      check: { frage: r`Löse $x^2 + 4 = 0$.`, antwort: r`$p = 0$, $q = 4$, $D = -4$: $x_{1/2} = \pm 2i$.` },
      karten: ['vl19-quadratisch'],
    },
  ],
};
