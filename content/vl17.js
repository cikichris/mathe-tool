// Vorlesung 17 (07.12.2026): Integration durch Substitution
const r = String.raw;

const SUBST = r`VL 17, Folie 5 (Substitutionsregel): $\int f(z(x)) \cdot z'(x)\,dx = F(z(x)) + c$`;
const LEIBNIZ = r`VL 17, Folie 7 (Leibniz-Notation): $z'(x) = \frac{dz}{dx} \Leftrightarrow dx = \frac{dz}{z'(x)}$`;
const VORGEHEN = r`VL 17, Folie 8 (Vorgehen bei der Substitution)`;
const HAUPT = r`VL 16, Folie 17 (Hauptsatz): $\int_a^b f(x)\,dx = F(b) - F(a)$`;
const POTENZ_INT = r`VL 16, Folie 8: $\int z^r\,dz = \frac{1}{r + 1}z^{r+1} + c$`;
const GRUND = r`VL 16, Folie 10 (Grundintegrale)`;

export default {
  id: 'vl17',
  art: 'vorlesung',
  nummer: 17,
  datum: '2026-12-07',
  titel: 'Integration durch Substitution',
  ueberblick: r`Die Kettenregel rückwärts: **Integration durch Substitution**. Innere Funktion durch $z$ ersetzen, mit der **Leibniz-Notation** $\frac{dz}{dx}$ nach $dx$ auflösen, in $z$ integrieren und zurück-substituieren. Dazu drei bestimmte Integrale, bei denen man erst das unbestimmte Integral bildet und dann die Grenzen einsetzt.`,

  karten: [
    {
      id: 'vl17-idee',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 17, Folien 3 und 4',
      herkunft: 'vorlesung',
      rezept: 'vl17-substitutionsregel',
      frage: r`Bestimme $\int \cos(x^2) \cdot 2x\,dx$, indem du die Kettenregel rückwärts liest.`,
      tipps: [r`Kettenregel: $(u(v(x)))' = u'(v(x)) \cdot v'(x)$. Welcher Teil ist $u'(v(x))$, welcher $v'(x)$?`],
      schritte: [
        { t: r`$\cos(x^2) \cdot 2x = u'(v(x)) \cdot v'(x)$ mit $v(x) = x^2$, $v'(x) = 2x$`, w: r`Der zweite Faktor $2x$ ist genau die Ableitung der inneren Funktion $x^2$.`, q: r`VL 13, Folie 8 (Kettenregel): $f'(x) = u'(v(x)) \cdot v'(x)$` },
        { t: r`$u'(z) = \cos(z) \Rightarrow u(z) = \sin(z)$`, q: GRUND },
        { t: r`$\int \cos(x^2) \cdot 2x\,dx = \sin(x^2) + c$, $c \in \mathbb{R}$`, w: r`Probe: $(\sin(x^2))' = \cos(x^2) \cdot 2x$ ✓` },
      ],
      ergebnis: r`$\sin(x^2) + c$`,
    },
    {
      id: 'vl17-substitutionsregel',
      typ: 'satz',
      thema: 'Integrale',
      quelle: 'VL 17, Folien 5 und 7',
      frage: r`Wie lautet die Substitutionsregel, und was ist die Leibniz-Notation?`,
      antwort: r`Ist $F$ eine Stammfunktion von $f$ und $z$ differenzierbar, dann gilt

$$\int f(z(x)) \cdot z'(x)\,dx = F(z(x)) + c, \quad c \in \mathbb{R}.$$

**Leibniz-Notation:** Man schreibt die Ableitung als $z'(x) = \frac{dz}{dx}$ und formt informell um:

$$z'(x) = \frac{dz}{dx} \Leftrightarrow z'(x)\,dx = dz \Leftrightarrow dx = \frac{dz}{z'(x)}$$

(„Auflösen nach $dx$“).`,
      merke: r`Substitution ist die Kettenregel rückwärts. Typisches Erkennungszeichen: eine verkettete Funktion **mal** (fast) die Ableitung ihrer inneren Funktion.`,
    },
    {
      id: 'vl17-vorgehen',
      typ: 'verfahren',
      thema: 'Integrale',
      quelle: 'VL 17, Folie 8',
      frage: r`Wie gehst du bei der Integration durch Substitution vor?`,
      antwort: r`1. **Struktur erkennen:** innere und äußere Funktion identifizieren.
2. **Nebenrechnung:** innere Funktion durch $z$ ersetzen, ableiten und mit $\frac{dz}{dx}$ nach $dx$ auflösen.
3. Im Integral $z$ und $dx$ **einsetzen** und vereinfachen, bis **kein $x$ mehr** vorkommt.
4. Unbestimmtes Integral **in $z$** bilden.
5. **Rücksubstitution** zu $x$.`,
      merke: r`Bleibt nach dem Einsetzen noch ein $x$ übrig, passt die Substitution nicht (oder man hat sich verrechnet). Ein konstanter Faktor ist kein Problem, der wird vors Integral gezogen.`,
    },
    {
      id: 'vl17-faktor-mc',
      typ: 'verstaendnis',
      thema: 'Integrale',
      quelle: 'VL 17, Folie 6',
      frage: r`Bei $\int \cos(2x^3) \cdot x^2\,dx$ ist $z(x) = 2x^3$, also $z'(x) = 6x^2$. Im Integral steht aber nur $x^2$. Klappt Substitution trotzdem?`,
      optionen: [r`Ja, $x^2$ unterscheidet sich von $6x^2$ nur um einen konstanten Faktor`, r`Nein, es muss genau $6x^2$ dastehen`, r`Nein, man braucht die Produktregel`, r`Nur, wenn man vorher ausmultipliziert`],
      richtig: 0,
      erklaerung: r`So in den Notizen zu Folie 6: Der andere Faktor ist nicht genau die Ableitung der inneren Funktion, unterscheidet sich aber nur um einen **konstanten Faktor**. Der Faktor $\frac{1}{6}$ wird vors Integral gezogen. Stünde dort z. B. $x^3$, ginge es so nicht.`,
    },
    {
      id: 'vl17-subst-cos',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 17, Folie 9',
      herkunft: 'vorlesung',
      rezept: 'vl17-vorgehen',
      frage: r`Bestimme $\int \cos(2x^3) \cdot x^2\,dx$.`,
      tipps: [r`$z(x) = 2x^3$. Nach $dx$ auflösen: $dx = \frac{dz}{6x^2}$.`, r`Das $x^2$ kürzt sich weg, übrig bleibt $\frac{1}{6}$.`],
      schritte: [
        { t: r`$z(x) = 2x^3 \Rightarrow \dfrac{dz}{dx} = 6x^2 \Leftrightarrow dz = 6x^2\,dx \Leftrightarrow \dfrac{dz}{6x^2} = dx$`, q: LEIBNIZ },
        { t: r`$\int \cos(2x^3) \cdot x^2\,dx = \int \cos(z) \cdot x^2 \cdot \dfrac{dz}{6x^2} = \int \cos(z)\,\dfrac{dz}{6}$`, w: r`$z$ und $dx$ einsetzen: Das $x^2$ kürzt sich weg. Es kommt kein $x$ mehr vor.`, q: VORGEHEN },
        { t: r`$= \dfrac{1}{6}\int \cos(z)\,dz = \dfrac{1}{6}\sin(z) + c$`, w: r`Konstanter Faktor vors Integral.`, q: GRUND },
        { t: r`$= \dfrac{1}{6}\sin(2x^3) + c$, $c \in \mathbb{R}$`, w: r`Rücksubstitution $z = 2x^3$. Probe: $\left(\frac{1}{6}\sin(2x^3)\right)' = \frac{1}{6}\cos(2x^3) \cdot 6x^2$ ✓` },
      ],
      ergebnis: r`$\dfrac{1}{6}\sin(2x^3) + c$`,
      fehler: [r`Die Rücksubstitution vergessen und $\frac{1}{6}\sin(z)$ stehen lassen.`, r`$dx$ einfach durch $dz$ ersetzen, ohne nach $dx$ aufzulösen: Dann fehlt der Faktor $\frac{1}{6}$.`],
    },
    {
      id: 'vl17-bestimmt-wege',
      typ: 'verstaendnis',
      thema: 'Integrale',
      quelle: 'VL 17, Folie 10',
      frage: r`Wie kann man bei einem **bestimmten** Integral mit Substitution vorgehen?`,
      optionen: [
        r`Beide Wege gehen: erst das unbestimmte Integral mit Rücksubstitution und am Ende die $x$-Grenzen einsetzen, oder die Grenzen mit substituieren und ohne Rücksubstitution einsetzen`,
        r`Nur die Grenzen in $z$ einsetzen, die Rücksubstitution ist immer Pflicht`,
        r`Substitution geht bei bestimmten Integralen nicht`,
        r`Die $x$-Grenzen direkt in die $z$-Stammfunktion einsetzen`,
      ],
      richtig: 0,
      erklaerung: r`Folie 10 nennt beide Wege. In der Vorlesung wurde Weg 1 gerechnet: erst unbestimmt mit Rücksubstitution, dann $F(b) - F(a)$. Falsch ist nur die Mischung: $x$-Grenzen in eine Stammfunktion in $z$ einsetzen.`,
    },
    {
      id: 'vl17-bestimmt-wurzel',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 17, Folie 11, Beispiel 1 mit Notizseite',
      herkunft: 'vorlesung',
      rezept: 'vl17-vorgehen',
      frage: r`Berechne $\displaystyle\int_0^2 \frac{8x^3}{\sqrt{x^4 + 9}}\,dx$.`,
      tipps: [r`$z(x) = x^4 + 9$, also $dx = \frac{dz}{4x^3}$.`, r`Nach dem Kürzen: $\int \frac{2}{\sqrt{z}}\,dz = \int 2z^{-\frac{1}{2}}\,dz$.`],
      schritte: [
        { t: r`Erst das unbestimmte Integral: $z(x) = x^4 + 9 \Rightarrow \dfrac{dz}{dx} = 4x^3 \Leftrightarrow \dfrac{dz}{4x^3} = dx$`, q: LEIBNIZ },
        { t: r`$\int \dfrac{8x^3}{\sqrt{x^4 + 9}}\,dx = \int \dfrac{8x^3}{\sqrt{z}} \cdot \dfrac{dz}{4x^3} = \int \dfrac{2}{\sqrt{z}}\,dz$`, w: r`$\frac{8x^3}{4x^3} = 2$.` },
        { t: r`$= \int 2z^{-\frac{1}{2}}\,dz = 2 \cdot \dfrac{1}{\frac{1}{2}}z^{\frac{1}{2}} + c = 4\sqrt{z} + c = 4\sqrt{x^4 + 9} + c$`, q: POTENZ_INT },
        { t: r`Jetzt das bestimmte Integral: $\left[4\sqrt{x^4 + 9}\right]_0^2 = 4\sqrt{16 + 9} - 4\sqrt{0 + 9} = 4 \cdot 5 - 4 \cdot 3 = 8$`, q: HAUPT },
      ],
      ergebnis: r`$8$`,
    },
    {
      id: 'vl17-bestimmt-sin',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 17, Folie 11, Beispiel 2 mit Notizseite',
      herkunft: 'vorlesung',
      rezept: 'vl17-vorgehen',
      frage: r`Berechne $\displaystyle\int_0^{\frac{\pi}{4}} \sin\left(2x + \frac{\pi}{2}\right)\,dx$.`,
      tipps: [r`$z(x) = 2x + \frac{\pi}{2}$, $dx = \frac{dz}{2}$.`, r`$\int \sin(z)\,dz = -\cos(z) + c$. $\cos(\pi) = -1$, $\cos\left(\frac{\pi}{2}\right) = 0$.`],
      schritte: [
        { t: r`$z(x) = 2x + \dfrac{\pi}{2} \Rightarrow \dfrac{dz}{dx} = 2 \Leftrightarrow \dfrac{dz}{2} = dx$`, q: LEIBNIZ },
        { t: r`$\int \sin\left(2x + \frac{\pi}{2}\right)dx = \int \sin(z)\,\dfrac{dz}{2} = \dfrac{1}{2} \cdot (-\cos(z)) + c = -\dfrac{1}{2}\cos\left(2x + \dfrac{\pi}{2}\right) + c$`, q: GRUND },
        { t: r`$\left[-\dfrac{1}{2}\cos\left(2x + \dfrac{\pi}{2}\right)\right]_0^{\frac{\pi}{4}} = -\dfrac{1}{2}\cos(\pi) - \left(-\dfrac{1}{2}\cos\left(\dfrac{\pi}{2}\right)\right) = \dfrac{1}{2} - 0 = \dfrac{1}{2}$`, w: r`$2 \cdot \frac{\pi}{4} + \frac{\pi}{2} = \pi$.`, q: HAUPT },
      ],
      ergebnis: r`$\dfrac{1}{2}$`,
      fehler: [r`Bei linearer innerer Funktion den Faktor $\frac{1}{2}$ vergessen.`],
    },
    {
      id: 'vl17-bestimmt-ln',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 17, Folie 11, Beispiel 3 mit Notizseite',
      herkunft: 'vorlesung',
      rezept: 'vl17-vorgehen',
      frage: r`Berechne $\displaystyle\int_1^e \frac{\ln(x)}{x}\,dx$.`,
      tipps: [r`$\frac{\ln(x)}{x} = \ln(x) \cdot \frac{1}{x}$, und $\frac{1}{x}$ ist die Ableitung von $\ln(x)$.`, r`$z(x) = \ln(x)$, $dx = x\,dz$.`],
      schritte: [
        { t: r`$\int \dfrac{\ln(x)}{x}\,dx = \int \ln(x) \cdot \dfrac{1}{x}\,dx$ mit $z(x) = \ln(x)$`, w: r`Der Faktor $\frac{1}{x}$ ist genau die Ableitung von $\ln(x)$.` },
        { t: r`$\dfrac{dz}{dx} = \dfrac{1}{x} \Leftrightarrow dz = \dfrac{dx}{x} \Leftrightarrow x\,dz = dx$`, q: LEIBNIZ },
        { t: r`$\int \dfrac{z}{x} \cdot x\,dz = \int z\,dz = \dfrac{1}{2}z^2 + c = \dfrac{1}{2}(\ln(x))^2 + c$`, q: POTENZ_INT },
        { t: r`$\left[\dfrac{1}{2}(\ln(x))^2\right]_1^e = \dfrac{1}{2}(\ln(e))^2 - \dfrac{1}{2}(\ln(1))^2 = \dfrac{1}{2} \cdot 1 - 0 = \dfrac{1}{2}$`, w: r`$\ln(e) = 1$, $\ln(1) = 0$.`, q: HAUPT },
      ],
      ergebnis: r`$\dfrac{1}{2}$`,
    },
    {
      id: 'vl17-erkennen-mc',
      typ: 'verstaendnis',
      thema: 'Integrale',
      quelle: 'VL 17, Folien 6 und 8',
      herkunft: 'zusatz',
      frage: r`Bei welchem Integral hilft die Substitution $z = x^2 + 1$?`,
      optionen: [r`$\int x \cdot e^{x^2 + 1}\,dx$`, r`$\int e^{x^2 + 1}\,dx$`, r`$\int x^3 \cdot e^{x^2 + 1} \cdot x^2\,dx$`, r`$\int (x^2 + 1) \cdot x^2\,dx$`],
      richtig: 0,
      erklaerung: r`$z' = 2x$. Neben der verketteten Funktion muss (bis auf einen konstanten Faktor) $x$ stehen: Bei $\int x \cdot e^{x^2+1}\,dx$ bleibt nach dem Einsetzen $\frac{1}{2}\int e^z\,dz$. Bei den anderen bleibt ein $x$ übrig oder es fehlt ganz.`,
    },
  ],

  formelblatt: [
    {
      id: 'fb-substitution-int',
      titel: 'Integration durch Substitution',
      inhalt: r`$\int f(z(x))\,z'(x)\,dx = F(z(x)) + c$. Ablauf: $z = $ innere Funktion, $\frac{dz}{dx} = z' \Rightarrow dx = \frac{dz}{z'}$, einsetzen bis kein $x$ übrig ist, in $z$ integrieren, zurück-substituieren. Bestimmt: erst unbestimmt, dann $F(b) - F(a)$.`,
    },
  ],
};
