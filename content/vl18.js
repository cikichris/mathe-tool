// Vorlesung 18 (08.12.2026): Partielle Integration, Wahl des Verfahrens
const r = String.raw;

const PARTIELL = r`VL 18, Folie 5 (partielle Integration): $\int u \cdot v'\,dx = u \cdot v - \int u' \cdot v\,dx$`;
const WAHL = r`VL 18, Folie 6: $u$ soll beim Ableiten einfacher werden, $v'$ muss man integrieren können`;
const TRICKS = r`VL 18, Folie 8 (Tricks bei der partiellen Integration)`;
const GRUND = r`VL 16, Folie 10 (Grundintegrale)`;
const HAUPT = r`VL 16, Folie 17 (Hauptsatz): $\int_a^b f(x)\,dx = F(b) - F(a)$`;
const SUBST = r`VL 17, Folie 8 (Vorgehen bei der Substitution)`;

export default {
  id: 'vl18',
  art: 'vorlesung',
  nummer: 18,
  datum: '2026-12-08',
  titel: 'Partielle Integration',
  ueberblick: r`Die **partielle Integration** (Produktintegration) als Produktregel rückwärts: $\int u \cdot v'\,dx = u \cdot v - \int u' \cdot v\,dx$. Wie man $u$ und $v'$ geschickt wählt, drei Tricks (mehrfach anwenden, Faktor 1 ergänzen, „Phönix aus der Asche“) und wann man **Substitution** und wann **partielle Integration** nimmt.`,

  karten: [
    {
      id: 'vl18-partiell',
      typ: 'formel',
      thema: 'Integrale',
      quelle: 'VL 18, Folien 4 und 5',
      frage: r`Wie lautet die Formel der partiellen Integration (Produktintegration)?`,
      antwort: r`Für differenzierbare $u$ und $v$:

$$\int u(x) \cdot v'(x)\,dx = u(x) \cdot v(x) - \int u'(x) \cdot v(x)\,dx$$

Für bestimmte Integrale:

$$\int_a^b u(x) \cdot v'(x)\,dx = \big[u(x) \cdot v(x)\big]_a^b - \int_a^b u'(x) \cdot v(x)\,dx$$`,
      merke: r`Sie folgt aus der Produktregel $(u \cdot v)' = u'v + uv'$. Ablauf: $u$ ableiten, $v'$ integrieren, dann „$u \cdot v$ minus Integral über $u' \cdot v$“. Das neue Integral muss einfacher sein als das alte.`,
    },
    {
      id: 'vl18-wahl-uv',
      typ: 'verfahren',
      thema: 'Integrale',
      quelle: 'VL 18, Folie 6',
      frage: r`Wie wählt man bei der partiellen Integration $u(x)$ und $v'(x)$?`,
      antwort: r`Grobe Merkregel: **$u(x)$ soll beim Ableiten einfacher werden**, und **$v'(x)$ muss man integrieren können**.

Typisch:
- Potenz von $x$ mal $\sin$, $\cos$ oder $e^{x}$: $u = x^n$ (wird beim Ableiten kleiner), $v'$ = der Rest
- $\ln(x)$ mal etwas: $u = \ln(x)$ (wird zu $\frac{1}{x}$)

Es gibt aber Ausnahmen!`,
      merke: r`Falsche Wahl erkennt man daran, dass das neue Integral schwieriger wird (z. B. $\int x \sin(x)\,dx$ mit $u = \sin(x)$ gibt $\int \frac{1}{2}x^2\cos(x)\,dx$).`,
    },
    {
      id: 'vl18-einstieg-mc',
      typ: 'verstaendnis',
      thema: 'Integrale',
      quelle: 'VL 18, Folie 3',
      frage: r`Warum hilft bei $\int x \cdot \sin(x)\,dx$ die Substitution $z = \sin(x)$ nicht?`,
      optionen: [r`Nach dem Einsetzen bleibt $\int x \cdot z\,\frac{dz}{\cos(x)}$, es kommen noch $x$-Terme vor`, r`Weil $\sin(x)$ keine Stammfunktion hat`, r`Weil Substitution nur bei bestimmten Integralen geht`, r`Sie hilft doch, man muss nur genau rechnen`],
      richtig: 0,
      erklaerung: r`So in den Notizen zu Folie 3: Der Faktor $x$ ist nicht die Ableitung der inneren Funktion. Nach dem Einsetzen bleiben $x$ und $\cos(x)$ übrig. Für ein Produkt „$x$ mal Funktion“ nimmt man partielle Integration.`,
    },
    {
      id: 'vl18-x-sin',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 18, Folie 7, Beispiel 1 mit Notizseite',
      herkunft: 'vorlesung',
      rezept: 'vl18-partiell',
      frage: r`Bestimme $\int x \cdot \sin(x)\,dx$.`,
      tipps: [r`$u = x$ wird beim Ableiten zu 1.`, r`$v' = \sin(x)$, also $v = -\cos(x)$.`],
      schritte: [
        { t: r`$u(x) = x$, $u'(x) = 1$; $\ v'(x) = \sin(x)$, $v(x) = -\cos(x)$`, q: WAHL + '. ' + GRUND },
        { t: r`$\int x\sin(x)\,dx = x \cdot (-\cos(x)) - \int 1 \cdot (-\cos(x))\,dx = -x\cos(x) + \int \cos(x)\,dx$`, q: PARTIELL },
        { t: r`$= -x\cos(x) + \sin(x) + c$, $c \in \mathbb{R}$`, w: r`Probe: $(-x\cos x + \sin x)' = -\cos x + x\sin x + \cos x = x\sin x$ ✓` },
        { t: r`Anderer Versuch (nicht zielführend!): $u = \sin(x)$, $v' = x$, $v = \frac{1}{2}x^2$ gibt $\sin(x) \cdot \frac{1}{2}x^2 - \int \cos(x) \cdot \frac{1}{2}x^2\,dx$`, w: r`Hier müsste immer noch ein Produkt integriert werden, und zwar ein schwierigeres.` },
      ],
      ergebnis: r`$-x\cos(x) + \sin(x) + c$`,
      fehler: [r`$\int \sin(x)\,dx = \cos(x)$ ohne Minus.`, r`$u$ und $v'$ falsch herum wählen.`],
    },
    {
      id: 'vl18-zweimal',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 18, Folie 7, Beispiel 2 mit Notizseite',
      herkunft: 'vorlesung',
      rezept: 'vl18-partiell',
      frage: r`Bestimme $\int e^{-x} \cdot x^2\,dx$.`,
      tipps: [r`$u = x^2$, $v' = e^{-x}$, $v = -e^{-x}$.`, r`Das neue Integral $\int x e^{-x}\,dx$ braucht nochmal partielle Integration.`],
      schritte: [
        { t: r`$u = x^2$, $u' = 2x$; $\ v' = e^{-x}$, $v = -e^{-x}$`, q: GRUND },
        { t: r`$\int e^{-x}x^2\,dx = x^2 \cdot (-e^{-x}) - \int 2x \cdot (-e^{-x})\,dx = -x^2e^{-x} + 2\int x e^{-x}\,dx$`, q: PARTIELL },
        { t: r`Nochmal partielle Integration: $\tilde{u} = x$, $\tilde{u}' = 1$; $\tilde{v}' = e^{-x}$, $\tilde{v} = -e^{-x}$ $$\int x e^{-x}\,dx = -xe^{-x} - \int (-e^{-x})\,dx = -xe^{-x} - e^{-x} + c$$`, w: r`Der Grad von $x$ ist um 1 gesunken. Noch ein Schritt, dann ist das $x$ ganz weg.`, q: TRICKS + r`: manchmal mehrfach anwenden.` },
        { t: r`$\int e^{-x}x^2\,dx = -x^2e^{-x} + 2(-xe^{-x} - e^{-x}) + c = -e^{-x}(x^2 + 2x + 2) + c$`, w: r`Zusammengefasst mit $e^{-x}$ ausgeklammert (von Claude ergänzt).` },
      ],
      ergebnis: r`$-e^{-x}(x^2 + 2x + 2) + c$`,
      fehler: [r`Die 2 vor dem zweiten Integral vergessen.`],
    },
    {
      id: 'vl18-ln',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 18, Folie 7, Beispiel 3 mit Notizseite',
      herkunft: 'vorlesung',
      rezept: 'vl18-partiell',
      frage: r`Bestimme $\int \ln(x)\,dx$.`,
      tipps: [r`Trick: $\ln(x) = \ln(x) \cdot 1$. Dann $u = \ln(x)$, $v' = 1$.`],
      schritte: [
        { t: r`$\int \ln(x)\,dx = \int \ln(x) \cdot 1\,dx$`, w: r`Eine 1 als Faktor ergänzen, damit es ein Produkt wird.`, q: TRICKS + r`: 1 als Faktor ergänzen.` },
        { t: r`$u = \ln(x)$, $u' = \frac{1}{x}$; $\ v' = 1$, $v = x$` },
        { t: r`$\int \ln(x)\,dx = \ln(x) \cdot x - \int \frac{1}{x} \cdot x\,dx = x\ln(x) - \int 1\,dx = x\ln(x) - x + c$`, q: PARTIELL },
      ],
      ergebnis: r`$x\ln(x) - x + c$`,
    },
    {
      id: 'vl18-phoenix',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 18, Folie 7, Beispiel 4 mit Notizseite',
      herkunft: 'vorlesung',
      rezept: 'vl18-partiell',
      frage: r`Berechne $\displaystyle\int_0^{\frac{\pi}{2}} \sin(x) \cdot \cos(x)\,dx$ mit partieller Integration.`,
      tipps: [r`$u = \sin(x)$, $v' = \cos(x)$, $v = \sin(x)$.`, r`Rechts taucht das gesuchte Integral wieder auf: auf die linke Seite bringen.`],
      schritte: [
        { t: r`$u = \sin(x)$, $u' = \cos(x)$; $\ v' = \cos(x)$, $v = \sin(x)$`, w: r`Hier klappt partielle Integration oder Substitution.` },
        { t: r`$\int_0^{\frac{\pi}{2}} \sin(x)\cos(x)\,dx = \big[\sin(x)\sin(x)\big]_0^{\frac{\pi}{2}} - \int_0^{\frac{\pi}{2}} \cos(x)\sin(x)\,dx$`, w: r`Das gesuchte Integral steht rechts wieder da: „Phönix aus der Asche“.`, q: PARTIELL },
        { t: r`$\Leftrightarrow 2\int_0^{\frac{\pi}{2}} \sin(x)\cos(x)\,dx = \big[\sin(x)\sin(x)\big]_0^{\frac{\pi}{2}}$`, w: r`Auf beiden Seiten $+\int \cos(x)\sin(x)\,dx$.`, q: TRICKS + r`: das gesuchte Integral entsteht wieder, dann nach ihm auflösen.` },
        { t: r`$\Leftrightarrow \int_0^{\frac{\pi}{2}} \sin(x)\cos(x)\,dx = \frac{1}{2}\left(\sin\left(\frac{\pi}{2}\right)\sin\left(\frac{\pi}{2}\right) - \sin(0)\sin(0)\right) = \frac{1}{2}$`, w: r`Durch 2 teilen.`, q: HAUPT },
      ],
      ergebnis: r`$\dfrac{1}{2}$`,
    },
    {
      id: 'vl18-tricks',
      typ: 'verfahren',
      thema: 'Integrale',
      quelle: 'VL 18, Folie 8',
      frage: r`Welche drei Tricks gibt es bei der partiellen Integration?`,
      antwort: r`1. **Mehrfach anwenden**, wenn im neuen Integral noch ein Produkt steht (z. B. $\int x^2 e^{-x}\,dx$).
2. **1 als Faktor ergänzen**, wenn gar kein Produkt dasteht (z. B. $\int \ln(x)\,dx = \int \ln(x) \cdot 1\,dx$).
3. **„Phönix aus der Asche“:** Taucht das gesuchte Integral rechts wieder auf, Gleichung umstellen und danach auflösen (z. B. $\int \sin(x)\cos(x)\,dx$).`,
    },
    {
      id: 'vl18-verfahrenswahl',
      typ: 'verfahren',
      thema: 'Integrale',
      quelle: 'VL 18, Folie 10',
      frage: r`Wie entscheidest du zwischen Substitution und partieller Integration?`,
      antwort: r`1. Schauen, ob irgendwo eine **Verkettung** vorkommt, und die innere Funktion bestimmen.
2. Unterscheidet sich der andere Faktor nur um einen **konstanten Faktor von der Ableitung der inneren Funktion** → **Substitution**.
3. Andernfalls eher **partielle Integration**.

Es gibt Ausnahmen!`,
      merke: r`Merkhilfe: Substitution = Kettenregel rückwärts, partielle Integration = Produktregel rückwärts.`,
    },
    {
      id: 'vl18-vermischt',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'VL 18, Folien 11 und 12 (Entscheidungen aus den Notizen)',
      herkunft: 'vorlesung',
      rezept: 'vl18-verfahrenswahl',
      frage: r`Welches Verfahren passt jeweils?
a) $\int xe^{2x}\,dx$ $\quad$ b) $\int \dfrac{\cos(x)}{\sqrt{1 - \sin(x)}}\,dx$ $\quad$ c) $\int \dfrac{x^8}{x^9 - 1}\,dx$
d) $\int \dfrac{e^{\tan(x)}}{\cos^2(x)}\,dx$ $\quad$ e) $\int \dfrac{x - 1}{e^x}\,dx$`,
      tipps: [r`Gibt es eine innere Funktion, deren Ableitung (bis auf einen Faktor) daneben steht?`],
      schritte: [
        { t: r`a) Partielle Integration mit $u(x) = x$ und $v'(x) = e^{2x}$`, w: r`$x$ ist nicht die Ableitung von $2x$ (das wäre die Zahl 2).`, q: r`VL 18, Folie 10` },
        { t: r`b) Substitution mit $z(x) = 1 - \sin(x)$`, w: r`$z' = -\cos(x)$, und $\cos(x)$ steht im Zähler.` },
        { t: r`c) Substitution mit $z(x) = x^9 - 1$`, w: r`$z' = 9x^8$, und $x^8$ steht im Zähler.` },
        { t: r`d) $= \int e^{\tan(x)} \cdot \frac{1}{\cos^2(x)}\,dx$: Substitution mit $z(x) = \tan(x)$`, w: r`$(\tan x)' = \frac{1}{\cos^2(x)}$ steht genau daneben.` },
        { t: r`e) $= \int (x - 1) \cdot e^{-x}\,dx$: partielle Integration mit $u(x) = x - 1$ und $v'(x) = e^{-x}$`, w: r`Bruch mit $e^x$ im Nenner als $e^{-x}$ schreiben, dann ist es ein Produkt.` },
      ],
      ergebnis: r`a) partiell b) Substitution c) Substitution d) Substitution e) partiell (alle fertig gerechnet in Übungsblatt 9, Aufgabe 4)`,
    },
  ],

  formelblatt: [
    {
      id: 'fb-partiell',
      titel: 'Partielle Integration',
      inhalt: r`$\int u v'\,dx = uv - \int u'v\,dx$ ($u$ wird beim Ableiten einfacher, $v'$ integrierbar). Tricks: mehrfach anwenden; $\ln x = \ln x \cdot 1$; gesuchtes Integral taucht wieder auf → umstellen. Wahl: innere Funktion + ihre Ableitung als Faktor → Substitution, sonst partiell.`,
    },
  ],
};
