// Vorlesung 18 (08.12.2026) durchgehen: partielle Integration und Verfahrenswahl
const r = String.raw;

export default {
  unit: 'vl18',
  abschnitte: [
    {
      id: 'vl18-d01',
      folien: '3',
      titel: r`Einführungsbeispiel: $\int x \cdot \sin(x)\,dx$`,
      folie: r`$\int x \cdot \sin(x)\,dx$`,
      notizen: [
        { t: r`Hier hilft die Integration durch Substitution nicht weiter. Würden wir das versuchen:` },
        { t: r`$z(x) = \sin(x) \Rightarrow \frac{dz}{dx} = \cos(x) \Leftrightarrow dz = \cos(x)\,dx \Leftrightarrow \frac{dz}{\cos(x)} = dx$` },
        { t: r`$\Rightarrow \int x \cdot \sin(x)\,dx = \int x \cdot z\,\frac{dz}{\cos(x)}$`, w: r`$x$ und $\cos(x)$ bleiben übrig, man kommt nicht weiter. Es braucht eine neue Methode für Produkte.` },
      ],
      kern: r`Substitution klappt nur, wenn die Ableitung der inneren Funktion als Faktor dasteht. Für „$x$ mal Funktion“ braucht es etwas anderes.`,
      karten: ['vl18-einstieg-mc'],
    },
    {
      id: 'vl18-d02',
      folien: '4–6',
      titel: 'Partielle Integration und Wahl von $u$ und $v\'$',
      folie: r`Aus der Produktregel $(u \cdot v)' = u'v + uv'$ folgt: $$\int u(x) \cdot v'(x)\,dx = u(x) \cdot v(x) - \int u'(x) \cdot v(x)\,dx$$ bzw. mit Grenzen $\big[u \cdot v\big]_a^b - \int_a^b u' \cdot v\,dx$.

Merkregel: $u(x)$ sollte sich beim Ableiten vereinfachen, und $v'(x)$ muss man integrieren können. Es gibt aber Ausnahmen!`,
      kern: r`Partielle Integration ist die Produktregel rückwärts: ein Faktor wird abgeleitet ($u$), der andere integriert ($v'$).`,
      check: { frage: r`Bei $\int x e^{x}\,dx$: Was ist $u$, was $v'$?`, antwort: r`$u = x$ (wird zu 1), $v' = e^x$.` },
      karten: ['vl18-partiell', 'vl18-wahl-uv'],
    },
    {
      id: 'vl18-d03',
      folien: '7 und Notizseite',
      titel: r`Beispiel 1: $\int x \sin(x)\,dx$ und eine falsche Wahl`,
      folie: r`1) $\int x \cdot \sin(x)\,dx$`,
      notizen: [
        { t: r`$u(x) = x$, $u'(x) = 1$; $\ v'(x) = \sin(x)$, $v(x) = -\cos(x)$` },
        { t: r`$\Rightarrow \int x\sin(x)\,dx = x \cdot (-\cos(x)) - \int 1 \cdot (-\cos(x))\,dx = -x\cos(x) + \int \cos(x)\,dx = -x\cos(x) + \sin(x) + c$` },
        { t: r`Anderer Versuch (nicht zielführend!): $u(x) = \sin(x)$, $u'(x) = \cos(x)$; $v'(x) = x$, $v(x) = \frac{1}{2}x^2$`, w: r`$\Rightarrow \sin(x) \cdot \frac{1}{2}x^2 - \int \cos(x) \cdot \frac{1}{2}x^2\,dx$: Hier müsste immer noch ein Produkt integriert werden.` },
      ],
      kern: r`$u = x$ wählen: Das $x$ verschwindet beim Ableiten.`,
      karten: ['vl18-x-sin'],
    },
    {
      id: 'vl18-d04',
      folien: '7 und Notizseite',
      titel: r`Beispiel 2: $\int e^{-x} x^2\,dx$, zweimal partiell`,
      folie: r`2) $\int e^{-x} \cdot x^2\,dx$`,
      notizen: [
        { t: r`$u = x^2$, $u' = 2x$; $v' = e^{-x}$, $v = -e^{-x}$ $\Rightarrow$ $\int e^{-x}x^2\,dx = -x^2e^{-x} + 2\int x e^{-x}\,dx$`, w: r`Das neue Integral (gelb markiert) ist einfacher: nur noch $x$ statt $x^2$.` },
        { t: r`Nochmal partielle Integration: $\tilde{u} = x$, $\tilde{u}' = 1$; $\tilde{v}' = e^{-x}$, $\tilde{v} = -e^{-x}$` },
        { t: r`$\int x e^{-x}\,dx = -xe^{-x} + \int e^{-x}\,dx = -xe^{-x} - e^{-x} + c$` },
        { t: r`$\Rightarrow \int e^{-x}x^2\,dx = -x^2e^{-x} + 2(-xe^{-x} - e^{-x} + c)$` },
      ],
      kern: r`Bei $x^n$ mal $e$-Funktion $n$-mal partiell integrieren, bis das $x$ weg ist.`,
      karten: ['vl18-zweimal'],
    },
    {
      id: 'vl18-d05',
      folien: '7 und Notizseite',
      titel: r`Beispiel 3: $\int \ln(x)\,dx$ mit dem Faktor 1`,
      folie: r`3) $\int \ln(x)\,dx$`,
      notizen: [
        { t: r`$\int \ln(x)\,dx = \int \ln(x) \cdot 1\,dx$`, w: r`Eine 1 ergänzen, dann ist es ein Produkt.` },
        { t: r`$u = \ln(x)$, $u' = \frac{1}{x}$; $v' = 1$, $v = x$` },
        { t: r`$\Rightarrow \int \ln(x)\,dx = \ln(x) \cdot x - \int \frac{1}{x} \cdot x\,dx = x\ln(x) - \int 1\,dx = x\ln(x) - x + c$` },
      ],
      kern: r`$\int \ln(x)\,dx = x\ln(x) - x + c$.`,
      karten: ['vl18-ln'],
    },
    {
      id: 'vl18-d06',
      folien: '7 und Notizseite',
      titel: r`Beispiel 4: $\int_0^{\frac{\pi}{2}} \sin(x)\cos(x)\,dx$, Phönix aus der Asche`,
      folie: r`4) $\int_0^{\frac{\pi}{2}} \sin(x) \cdot \cos(x)\,dx$`,
      notizen: [
        { t: r`Hier klappt partielle Integration oder Substitution.` },
        { t: r`$u = \sin(x)$, $u' = \cos(x)$; $v' = \cos(x)$, $v = \sin(x)$` },
        { t: r`$\int_0^{\frac{\pi}{2}} \sin\cos\,dx = \big[\sin(x)\sin(x)\big]_0^{\frac{\pi}{2}} - \int_0^{\frac{\pi}{2}} \cos(x)\sin(x)\,dx$`, w: r`Gelb markiert: Rechts steht wieder das gesuchte Integral.` },
        { t: r`$\Leftrightarrow 2\int_0^{\frac{\pi}{2}} \sin\cos\,dx = \big[\sin(x)\sin(x)\big]_0^{\frac{\pi}{2}} \Leftrightarrow \int_0^{\frac{\pi}{2}} \sin\cos\,dx = \frac{1}{2}(1 \cdot 1 - 0) = \frac{1}{2}$`, w: r`$+\int\cos\sin\,dx$ auf beiden Seiten, dann $:2$.` },
      ],
      kern: r`Taucht das gesuchte Integral wieder auf, wie eine Gleichung danach auflösen.`,
      karten: ['vl18-phoenix'],
    },
    {
      id: 'vl18-d07',
      folien: '8',
      titel: 'Tricks bei der partiellen Integration',
      folie: r`Mehrfach anwenden (Beispiel 2). 1 als Faktor ergänzen (Beispiel 3). Das gesuchte Integral entsteht rechts wieder „wie Phönix aus der Asche“: Gleichung umstellen und auflösen (Beispiel 4).`,
      kern: r`Drei Tricks: mehrfach, Faktor 1, Phönix.`,
      karten: ['vl18-tricks'],
    },
    {
      id: 'vl18-d08',
      folien: '10–12',
      titel: 'Substitution oder partielle Integration?',
      folie: r`Vorgehen: Erst schauen, ob eine Verkettung vorkommt, und die innere Funktion bestimmen. Unterscheidet sich der andere Faktor nur um einen konstanten Faktor von der Ableitung der inneren Funktion: Substitution. Sonst eher partielle Integration. Es gibt Ausnahmen!`,
      notizen: [
        { t: r`1) $\int xe^{2x}\,dx$: partielle Integration mit $u(x) = x$ und $v'(x) = e^{2x}$` },
        { t: r`2) $\int \frac{\cos(x)}{\sqrt{1 - \sin(x)}}\,dx$: Substitution mit $z(x) = 1 - \sin(x)$` },
        { t: r`3) $\int \frac{x^8}{x^9 - 1}\,dx$: Substitution mit $z(x) = x^9 - 1$` },
        { t: r`4) $\int \frac{e^{\tan(x)}}{\cos^2(x)}\,dx = \int e^{\tan(x)} \cdot \frac{1}{\cos^2(x)}\,dx$: Substitution mit $z(x) = \tan(x)$` },
        { t: r`5) $\int \frac{x - 1}{e^x}\,dx = \int (x - 1) \cdot e^{-x}\,dx$: partielle Integration mit $u(x) = x - 1$ und $v'(x) = e^{-x}$`, w: r`Beispiel 6 ($\int \sin(\sqrt{x})\,dx$) kommt in VL 19.` },
      ],
      kern: r`Erst nach einer Verkettung mit passender Ableitung suchen (Substitution), sonst partiell.`,
      karten: ['vl18-verfahrenswahl', 'vl18-vermischt'],
    },
  ],
};
