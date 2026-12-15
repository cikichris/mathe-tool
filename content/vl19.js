// Vorlesung 19 (14.12.2026): Substitution und partielle Integration kombiniert, Bestände rekonstruieren, komplexe Zahlen
const r = String.raw;

const PARTIELL = r`VL 18, Folie 5 (partielle Integration): $\int u \cdot v'\,dx = u \cdot v - \int u' \cdot v\,dx$`;
const LEIBNIZ = r`VL 17, Folie 7 (Leibniz-Notation): $dx = \frac{dz}{z'(x)}$`;
const HAUPT = r`VL 16, Folie 17 (Hauptsatz): $\int_a^b f(x)\,dx = F(b) - F(a)$`;
const POTENZ_INT = r`VL 16, Folie 8: $\int x^r\,dx = \frac{1}{r + 1}x^{r+1} + c$`;
const KOMPLEX_PQ = r`VL 19, Folie 14: Ist $D = \left(\frac{p}{2}\right)^2 - q < 0$, dann $x_{1/2} = -\frac{p}{2} \pm i\sqrt{-D}$`;

export default {
  id: 'vl19',
  art: 'vorlesung',
  nummer: 19,
  datum: '2026-12-14',
  titel: 'Integrale kombiniert und komplexe Zahlen',
  ueberblick: r`Abschluss der Integralrechnung: ein Integral, das **Substitution und partielle Integration** braucht ($\int \sin(\sqrt{x})\,dx$), die ergänzte Tabelle der Grundintegrale und die **Rekonstruktion eines Bestands** aus der Änderungsrate (Wassertank). Dann der Einstieg in die **komplexen Zahlen**: imaginäre Einheit $i$ mit $i^2 = -1$, Real- und Imaginärteil, komplex konjugierte Zahl und **komplexe Lösungen quadratischer Gleichungen**.`,

  karten: [
    // ---------------- Integralrechnung ----------------
    {
      id: 'vl19-sin-wurzel',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 18, Folie 12, Beispiel 6; vorgerechnet in VL 19, Folie 3 mit Notizseite',
      herkunft: 'vorlesung',
      rezept: 'vl18-verfahrenswahl',
      frage: r`Bestimme $\int \sin(\sqrt{x})\,dx$.`,
      tipps: [r`Erst Substitution $z = \sqrt{x}$: $dx = 2\sqrt{x}\,dz = 2z\,dz$.`, r`Dann $\int \sin(z) \cdot 2z\,dz$ mit partieller Integration: $u = 2z$, $v' = \sin(z)$.`],
      schritte: [
        { t: r`Substitution: $z(x) = \sqrt{x} \Rightarrow \dfrac{dz}{dx} = \dfrac{1}{2\sqrt{x}} \Leftrightarrow 2\sqrt{x}\,dz = dx$`, q: LEIBNIZ },
        { t: r`$\int \sin(\sqrt{x})\,dx = \int \sin(z) \cdot 2\sqrt{x}\,dz = \int \sin(z) \cdot 2z\,dz$`, w: r`$\sqrt{x} = z$: Jetzt kommt kein $x$ mehr vor, aber es ist ein Produkt.` },
        { t: r`Partielle Integration: $u(z) = 2z$, $u'(z) = 2$; $\ v'(z) = \sin(z)$, $v(z) = -\cos(z)$` },
        { t: r`$\int \sin(z) \cdot 2z\,dz = 2z \cdot (-\cos(z)) - \int 2 \cdot (-\cos(z))\,dz = -2z\cos(z) + 2\sin(z) + c$`, q: PARTIELL },
        { t: r`Rücksubstitution: $= -2\sqrt{x}\cos(\sqrt{x}) + 2\sin(\sqrt{x}) + c$, $c \in \mathbb{R}$`, w: r`Genau das soll man in Übungsblatt 9, Aufgabe 1 nachweisen.` },
      ],
      ergebnis: r`$-2\sqrt{x}\cos(\sqrt{x}) + 2\sin(\sqrt{x}) + c$`,
    },
    {
      id: 'vl19-grundintegrale',
      typ: 'formel',
      thema: 'Integrale',
      quelle: 'VL 19, Folie 4',
      frage: r`Welche zwei Grundintegrale sind in der ergänzten Tabelle neu?`,
      antwort: r`$$\int \tan(x)\,dx = -\ln|\cos(x)| + c \qquad \int \ln(x)\,dx = x\ln(x) - x + c$$

Beide wurden hergeleitet: $\tan$ mit Substitution (Präsenzübung 8), $\ln$ mit partieller Integration und dem Faktor 1 (VL 18).`,
      merke: r`Die übrigen Einträge sind die Tabelle aus VL 16, Folie 10.`,
    },
    {
      id: 'vl19-bestand',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 19, Folie 6 mit Notizseite',
      herkunft: 'vorlesung',
      rezept: 'vl16-hauptsatz',
      frage: r`Ein Wassertank fasst $40\,000\ \text{m}^3$ und ist um 0 Uhr voll. Die Änderungsrate ist $f(t) = -t^3 + 39t^2 - 360t$ (in $\text{m}^3/\text{h}$, $t$ in Stunden seit 0 Uhr, $t \in [0; 24]$). Wie viel Wasser ist am Ende des Tages im Tank?`,
      tipps: [r`Die Änderung über den Tag ist $\int_0^{24} f(t)\,dt$.`, r`Stammfunktion: $-\frac{1}{4}t^4 + 13t^3 - 180t^2$.`],
      schritte: [
        { t: r`Änderung des Bestands: $\int_0^{24} (-t^3 + 39t^2 - 360t)\,dt = \left[-\frac{1}{4}t^4 + 13t^3 - 180t^2\right]_0^{24}$`, w: r`Integral der Änderungsrate = Änderung des Bestands (wie beim Badewannen-Beispiel).`, q: POTENZ_INT },
        { t: r`$= -\frac{1}{4} \cdot 24^4 + 13 \cdot 24^3 - 180 \cdot 24^2 - 0 = -82\,944 + 179\,712 - 103\,680 = -6912$`, q: HAUPT },
        { t: r`$40\,000 - 6912 = 33\,088$`, w: r`Anfangsbestand plus (negative) Änderung.` },
        { t: r`Am Ende des Tages sind $33\,088\ \text{m}^3$ Wasser im Tank.` },
      ],
      ergebnis: r`$33\,088\ \text{m}^3$`,
      fehler: [r`Das Ergebnis des Integrals ($-6912$) schon für den Bestand halten: Der Anfangsbestand muss dazu.`],
    },

    // ---------------- Komplexe Zahlen ----------------
    {
      id: 'vl19-imaginaer',
      typ: 'definition',
      thema: 'Komplexe Zahlen',
      quelle: 'VL 19, Folien 8 und 9',
      frage: r`Was ist die imaginäre Einheit $i$? Warum braucht man sie?`,
      antwort: r`$x^2 - 1 = 0$ hat die Lösungen $\pm 1$, aber $x^2 + 1 = 0$ (also $x^2 = -1$) hat **keine reelle** Lösung.

Die **imaginäre Einheit** $i$ ist definiert als eine Lösung von $x^2 = -1$:

$$i^2 = -1$$

In der Elektrotechnik schreibt man meist $j$ statt $i$.`,
      merke: r`**Achtung:** Nicht $i = \sqrt{-1}$ definieren, das führt zu Widersprüchen. Die Definition ist $i^2 = -1$.`,
    },
    {
      id: 'vl19-komplex',
      typ: 'definition',
      thema: 'Komplexe Zahlen',
      quelle: 'VL 19, Folien 10 und 11 mit Notizseite',
      frage: r`Was ist eine komplexe Zahl in kartesischer Form, und was ist die komplex konjugierte Zahl?`,
      antwort: r`Die **komplexen Zahlen** $\mathbb{C}$ sind alle Zahlen

$$z = a + i \cdot b, \quad a, b \in \mathbb{R} \qquad (\text{kartesische Form})$$

$a$ heißt **Realteil**, $b$ heißt **Imaginärteil** von $z$. Die reellen Zahlen sind die komplexen Zahlen mit $b = 0$.

Die **komplex konjugierte** Zahl zu $z = a + i \cdot b$ ist $\bar{z} = a - i \cdot b$. Beispiel: $z = 2 + i \cdot 5 \Rightarrow \bar{z} = 2 - i \cdot 5$.`,
      merke: r`„Kartesisch“, weil man $z$ wie einen Punkt $(a; b)$ ins Koordinatensystem einträgt: Realteil auf der reellen Achse (waagerecht), Imaginärteil auf der imaginären Achse (senkrecht). $\bar{z}$ ist $z$ an der reellen Achse gespiegelt.`,
    },
    {
      id: 'vl19-teile-mc',
      typ: 'verstaendnis',
      thema: 'Komplexe Zahlen',
      quelle: 'VL 19, Folien 10 und 11',
      herkunft: 'zusatz',
      frage: r`Was sind Realteil, Imaginärteil und die konjugierte Zahl von $z = 3 - 4i$?`,
      optionen: [r`Realteil $3$, Imaginärteil $-4$, $\bar{z} = 3 + 4i$`, r`Realteil $3$, Imaginärteil $-4i$, $\bar{z} = -3 + 4i$`, r`Realteil $3$, Imaginärteil $4$, $\bar{z} = 3 - 4i$`, r`Realteil $-4$, Imaginärteil $3$, $\bar{z} = 4 + 3i$`],
      richtig: 0,
      erklaerung: r`$z = a + i \cdot b$ mit $a = 3$, $b = -4$. Der Imaginärteil ist die reelle Zahl $b$ (ohne $i$). Konjugieren dreht nur das Vorzeichen vor dem $i$.`,
    },
    {
      id: 'vl19-diskriminante',
      typ: 'satz',
      thema: 'Komplexe Zahlen',
      quelle: 'VL 19, Folien 12 bis 14',
      frage: r`Welche Lösungen hat $x^2 + px + q = 0$ ($p, q \in \mathbb{R}$), wenn komplexe Lösungen erlaubt sind?`,
      antwort: r`Mit der **Diskriminante** $D = \left(\frac{p}{2}\right)^2 - q$:

- $D > 0$: zwei verschiedene reelle Lösungen $x_{1/2} = -\frac{p}{2} \pm \sqrt{D}$
- $D = 0$: eine doppelte reelle Lösung $x_1 = x_2 = -\frac{p}{2}$
- $D < 0$: zwei **zueinander komplex konjugierte** Lösungen $$x_{1/2} = \underbrace{-\frac{p}{2}}_{\text{Realteil}} \pm i \cdot \underbrace{\sqrt{-D}}_{\text{Imaginärteil}}$$`,
      merke: r`Bei $D < 0$ ist $-D$ positiv: Man zieht die Wurzel aus $-D$ und schreibt ein $i$ davor. Früher hieß es bei $D < 0$ „keine Lösung“, jetzt gibt es zwei komplexe.`,
    },
    {
      id: 'vl19-quadratisch',
      typ: 'aufgabe',
      thema: 'Komplexe Zahlen',
      quelle: 'VL 19, Folie 15 mit Probe auf den Notizseiten',
      herkunft: 'vorlesung',
      rezept: 'vl19-diskriminante',
      frage: r`Löse $2x^2 - 12x + 26 = 0$ in $\mathbb{C}$ und mache die Probe für $x_1$.`,
      tipps: [r`Erst durch 2 teilen: $x^2 - 6x + 13 = 0$.`, r`$D = 9 - 13 = -4 < 0$.`],
      schritte: [
        { t: r`$2x^2 - 12x + 26 = 0 \Leftrightarrow x^2 - 6x + 13 = 0 \quad (\,:2\,)$`, w: r`Normieren wie bei der $pq$-Formel.` },
        { t: r`$D = \left(\frac{-6}{2}\right)^2 - 13 = 9 - 13 = -4 < 0$`, w: r`Keine reellen Lösungen, sondern zwei zueinander komplex konjugierte.` },
        { t: r`$x_{1/2} = -\frac{-6}{2} \pm i \cdot \sqrt{-(-4)} = 3 \pm i \cdot \sqrt{4} = 3 \pm i \cdot 2$`, q: KOMPLEX_PQ },
        { t: r`$x_1 = 3 + 2i$, $\ x_2 = 3 - 2i$` },
        { t: r`Probe für $x_1$: $2(3 + 2i)^2 - 12(3 + 2i) + 26 = 2(9 + 12i + 4i^2) - 36 - 24i + 26$`, w: r`Binomische Formel: $(3 + 2i)^2 = 9 + 2 \cdot 3 \cdot 2i + (2i)^2$.` },
        { t: r`$= 2(9 + 12i - 4) - 10 - 24i = 2(5 + 12i) - 10 - 24i = 10 + 24i - 10 - 24i = 0$ ✓`, w: r`$i^2 = -1$, also $4i^2 = -4$. Für $x_2 = 3 - 2i$ geht es genauso (nur die Vorzeichen vor $12i$ und $24i$ drehen sich).` },
      ],
      ergebnis: r`$x_1 = 3 + 2i$, $x_2 = 3 - 2i$`,
      fehler: [r`$\sqrt{-4}$ als $-2$ schreiben: Es ist $\sqrt{-D} = \sqrt{4} = 2$, mit $i$ davor.`, r`In der Probe $i^2 = 1$ rechnen.`],
    },
  ],

  formelblatt: [
    {
      id: 'fb-komplex',
      titel: 'Komplexe Zahlen',
      inhalt: r`$i^2 = -1$; $z = a + ib$ (Realteil $a$, Imaginärteil $b$); $\bar{z} = a - ib$. $x^2 + px + q = 0$ mit $D = \left(\frac{p}{2}\right)^2 - q < 0$: $x_{1/2} = -\frac{p}{2} \pm i\sqrt{-D}$.`,
    },
    {
      id: 'fb-int-tan-ln',
      titel: 'Integrale von tan und ln',
      standard: false,
      inhalt: r`$\int \tan(x)\,dx = -\ln|\cos(x)| + c$; $\ \int \ln(x)\,dx = x\ln(x) - x + c$`,
    },
  ],
};
