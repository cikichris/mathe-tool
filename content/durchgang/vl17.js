// Vorlesung 17 (07.12.2026) durchgehen: Integration durch Substitution
const r = String.raw;

export default {
  unit: 'vl17',
  abschnitte: [
    {
      id: 'vl17-d01',
      folien: '3–4',
      titel: 'Idee: die Kettenregel rückwärts',
      folie: r`Erinnerung Kettenregel: $f(x) = u(v(x)) \Rightarrow f'(x) = u'(v(x)) \cdot v'(x)$.

Einführungsbeispiel: $\int \cos(x^2) \cdot 2x\,dx$`,
      notizen: [
        { t: r`$\underbrace{\cos(x^2)}_{u'(v(x))} \cdot \underbrace{2x}_{v'(x)}$`, w: r`Das Integral hat genau die Form einer Ableitung nach der Kettenregel.` },
        { t: r`$v(x) = x^2 \Rightarrow v'(x) = 2x$; $\ u'(z) = \cos(z) \Rightarrow u(z) = \sin(z)$` },
        { t: r`$\Rightarrow \int \cos(x^2) \cdot 2x\,dx = \sin(x^2) + c$, $c \in \mathbb{R}$` },
      ],
      kern: r`Steht im Integral „verkettete Funktion mal Ableitung der inneren“, ist die Stammfunktion die äußere Stammfunktion an der inneren Funktion.`,
      karten: ['vl17-idee'],
    },
    {
      id: 'vl17-d02',
      folien: '5–6',
      titel: 'Die Substitutionsregel und der konstante Faktor',
      folie: r`$\int f(z(x)) \cdot z'(x)\,dx = F(z(x)) + c$, $c \in \mathbb{R}$, wenn $F$ Stammfunktion von $f$ ist.

Beispiel: $\int \cos(2x^3) \cdot x^2\,dx$`,
      notizen: [
        { t: r`innere Funktion $z(x) = 2x^3 \Rightarrow z'(x) = 6x^2$`, w: r`Farbig: $6x^2$ und $x^2$ unterscheiden sich nur um die 6.` },
        { t: r`Wir haben insgesamt wieder ein Produkt, und der eine Faktor ist wieder eine verkettete Funktion. Bei dem anderen Faktor handelt es sich aber nicht genau um die Ableitung der inneren Funktion, sondern er unterscheidet sich um einen konstanten Faktor.`, w: r`Genau dafür ist die Leibniz-Notation praktisch: Sie kümmert sich automatisch um den Faktor.` },
      ],
      kern: r`Substitution klappt auch, wenn die Ableitung der inneren Funktion nur bis auf einen konstanten Faktor dasteht.`,
      karten: ['vl17-substitutionsregel', 'vl17-faktor-mc'],
    },
    {
      id: 'vl17-d03',
      folien: '7–8',
      titel: 'Leibniz-Notation und Vorgehen',
      folie: r`$z'(x) = \frac{dz}{dx} \Leftrightarrow z'(x)\,dx = dz \Leftrightarrow dx = \frac{dz}{z'(x)}$

Vorgehen: Struktur erkennen; innere Funktion durch $z$ ersetzen, ableiten, nach $dx$ auflösen; $z$ und $dx$ einsetzen, bis kein $x$ mehr vorkommt; in $z$ integrieren; zurück-substituieren.`,
      notizen: [
        { t: r`„Auflösen nach $dx$“`, w: r`Man rechnet mit $dz$ und $dx$ wie mit Zahlen. Das ist nicht ganz streng, funktioniert aber.` },
      ],
      kern: r`Fünf Schritte: erkennen, $z$ und $dx$ bestimmen, einsetzen, integrieren, zurück-substituieren.`,
      check: { frage: r`$z = 3x + 1$. Was ist $dx$?`, antwort: r`$\frac{dz}{dx} = 3$, also $dx = \frac{dz}{3}$.` },
      karten: ['vl17-vorgehen'],
    },
    {
      id: 'vl17-d04',
      folien: '9',
      titel: r`Beispiel: $\int \cos(2x^3) \cdot x^2\,dx$ vollständig`,
      folie: r`$\int \cos(2x^3) \cdot x^2\,dx$`,
      notizen: [
        { t: r`$z(x) = 2x^3 \Rightarrow \frac{dz}{dx} = 6x^2 \Leftrightarrow dz = 6x^2\,dx \Leftrightarrow \frac{dz}{6x^2} = dx$` },
        { t: r`$\Rightarrow \int \cos(2x^3) \cdot x^2\,dx = \int \cos(z) \cdot x^2 \cdot \frac{dz}{6x^2} = \int \cos(z)\,\frac{dz}{6}$`, w: r`$x^2$ ist durchgestrichen: Es kürzt sich weg.` },
        { t: r`$= \frac{1}{6}\int \cos(z)\,dz = \frac{1}{6}\sin(z) + c = \frac{1}{6}\sin(2x^3) + c$, $c \in \mathbb{R}$`, w: r`Gelb markiert: $z$ wird am Ende wieder durch $2x^3$ ersetzt.` },
      ],
      kern: r`Nach dem Einsetzen darf kein $x$ mehr übrig sein. Der konstante Faktor kommt vors Integral.`,
      karten: ['vl17-subst-cos'],
    },
    {
      id: 'vl17-d05',
      folien: '10–11 und Notizseite',
      titel: r`Bestimmte Integrale, Beispiel 1: $\int_0^2 \frac{8x^3}{\sqrt{x^4 + 9}}\,dx$`,
      folie: r`Zwei Wege: erst unbestimmt mit Rücksubstitution, dann Grenzen einsetzen, **oder** Grenzen mit substituieren und ohne Rücksubstitution einsetzen.`,
      notizen: [
        { t: r`Erstmal das unbestimmte Integral: $z(x) = x^4 + 9 \Rightarrow \frac{dz}{dx} = 4x^3 \Leftrightarrow \frac{dz}{4x^3} = dx$` },
        { t: r`$\int \frac{8x^3}{\sqrt{x^4 + 9}}\,dx = \int \frac{8x^3}{\sqrt{z}} \cdot \frac{dz}{4x^3} = \int \frac{2}{\sqrt{z}}\,dz$`, w: r`$\frac{8x^3}{4x^3} = 2$.` },
        { t: r`$= \int 2z^{-\frac{1}{2}}\,dz = 2 \cdot \frac{1}{\frac{1}{2}}z^{\frac{1}{2}} + c = 4\sqrt{z} + c = 4\sqrt{x^4 + 9} + c$` },
        { t: r`Jetzt das bestimmte Integral: $\left[4\sqrt{x^4 + 9}\right]_0^2 = 4\sqrt{2^4 + 9} - 4\sqrt{0^4 + 9} = 20 - 12 = 8$`, w: r`Blau markiert: Die gefundene Stammfunktion wird in die eckige Klammer übernommen.` },
      ],
      kern: r`In der Vorlesung: erst die Stammfunktion in $x$, dann $F(b) - F(a)$.`,
      karten: ['vl17-bestimmt-wege', 'vl17-bestimmt-wurzel'],
    },
    {
      id: 'vl17-d06',
      folien: '11 und Notizseite',
      titel: r`Beispiel 2: $\int_0^{\frac{\pi}{4}} \sin\left(2x + \frac{\pi}{2}\right)dx$`,
      folie: r`2) $\int_0^{\frac{\pi}{4}} \sin\left(2x + \frac{\pi}{2}\right)dx$`,
      notizen: [
        { t: r`$z(x) = 2x + \frac{\pi}{2} \Rightarrow \frac{dz}{dx} = 2 \Leftrightarrow dz = 2\,dx \Leftrightarrow \frac{dz}{2} = dx$` },
        { t: r`$\int \sin(z)\,\frac{dz}{2} = \frac{1}{2}\int \sin(z)\,dz = \frac{1}{2} \cdot (-\cos(z)) + c = -\frac{1}{2}\cos\left(2x + \frac{\pi}{2}\right) + c$` },
        { t: r`$\left[-\frac{1}{2}\cos\left(2x + \frac{\pi}{2}\right)\right]_0^{\frac{\pi}{4}} = -\frac{1}{2}\cos\left(2 \cdot \frac{\pi}{4} + \frac{\pi}{2}\right) - \left(-\frac{1}{2}\cos\left(2 \cdot 0 + \frac{\pi}{2}\right)\right) = \frac{1}{2}$`, w: r`$\cos(\pi) = -1$ und $\cos\left(\frac{\pi}{2}\right) = 0$.` },
      ],
      kern: r`Bei linearer innerer Funktion $ax + b$ kommt einfach der Faktor $\frac{1}{a}$ dazu.`,
      check: { frage: r`$\int \cos(3x)\,dx = ?$`, antwort: r`$\frac{1}{3}\sin(3x) + c$` },
      karten: ['vl17-bestimmt-sin'],
    },
    {
      id: 'vl17-d07',
      folien: '11 und Notizseite',
      titel: r`Beispiel 3: $\int_1^e \frac{\ln(x)}{x}\,dx$`,
      folie: r`3) $\int_1^e \frac{\ln(x)}{x}\,dx$`,
      notizen: [
        { t: r`$\int \frac{\ln(x)}{x}\,dx = \int \ln(x) \cdot \frac{1}{x}\,dx$, $\ z(x) = \ln(x)$`, w: r`$\frac{1}{x}$ ist die Ableitung von $\ln(x)$.` },
        { t: r`$\frac{dz}{dx} = \frac{1}{x} \Leftrightarrow dz = \frac{dx}{x} \Leftrightarrow x\,dz = dx$` },
        { t: r`$\int \frac{z}{x} \cdot x\,dz = \int z\,dz = \frac{1}{2}z^2 + c = \frac{1}{2}(\ln(x))^2 + c$, $c \in \mathbb{R}$` },
        { t: r`$\left[\frac{1}{2}(\ln(x))^2\right]_1^e = \frac{1}{2}(\ln(e))^2 - \frac{1}{2}(\ln(1))^2 = \frac{1}{2}$` },
      ],
      kern: r`Auch $\ln(x)$ kann die innere Funktion sein, wenn $\frac{1}{x}$ als Faktor dasteht.`,
      karten: ['vl17-bestimmt-ln', 'vl17-erkennen-mc'],
    },
  ],
};
