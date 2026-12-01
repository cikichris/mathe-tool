// Übungsblatt 7 (Besprechung 01.12.2026): Kettenregel, Produktregel, Quotientenregel, zweite Ableitung
const r = String.raw;

const KETTE = r`VL 13, Folie 8 (Kettenregel): $f(x) = u(v(x)) \Rightarrow f'(x) = u'(v(x)) \cdot v'(x)$`;
const PRODUKT = r`VL 13, Folie 12 (Produktregel): $(g \cdot h)' = g' \cdot h + g \cdot h'$`;
const QUOTIENT = r`VL 14, Folie 6 (Quotientenregel): $\left(\frac{g}{h}\right)' = \frac{g' \cdot h - g \cdot h'}{h^2}$`;
const POTENZ = r`VL 12, Folie 11 (Potenzregel): $(x^k)' = k \cdot x^{k-1}$`;
const EXP = r`VL 12, Folie 17: $(e^x)' = e^x$, $(a^x)' = \ln(a) \cdot a^x$`;
const TRIG = r`VL 12, Folie 16: $(\sin x)' = \cos x$; $(\cos x)' = -\sin x$`;
const TAN = r`VL 14, Folie 9: $(\tan x)' = \frac{1}{\cos^2(x)} = 1 + \tan^2(x)$`;
const LN = r`VL 13, Folie 3: $(\ln x)' = \frac{1}{x}$`;
const WURZEL = r`VL 5, Folie 3: $\sqrt[n]{x^m} = x^{\frac{m}{n}}$ und $x^{-n} = \frac{1}{x^n}$`;
const ZWEITE = r`VL 14, Folie 13: Die zweite Ableitung $f''$ ist die Ableitung von $f'$.`;
const LOGGESETZ = r`VL 5, Folie 14 (Logarithmengesetz): $\log_a(x^b) = b \cdot \log_a(x)$`;
const POTGESETZ = r`VL 5, Folie 3 (Potenzgesetz): $\left(a^m\right)^n = a^{m \cdot n}$ und $\sqrt{a} = a^{\frac{1}{2}}$`;

export default {
  id: 'ue07',
  art: 'uebung',
  nummer: 7,
  datum: '2026-12-01',
  besprechung: ['2026-12-01'],
  titel: 'Ketten-, Produkt- und Quotientenregel',
  ueberblick: r`Aufgaben 1 bis 3 mit den offiziellen Lösungen aus campUAS. Aufgabe 4 (erste und zweite Ableitung, Besprechung in der Übung) ist von Claude gelöst und mit dem Computer nachgerechnet.`,

  karten: [
    // ---------------- Aufgabe 1: Kettenregel ----------------
    {
      id: 'ue07-a1abc',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 1 a bis c',
      herkunft: 'offiziell',
      rezept: 'vl13-kettenregel',
      frage: r`Leite mit der Kettenregel ab:
a) $f(x) = e^{-x}$ $\quad$ b) $f(x) = e^{x^2}$ $\quad$ c) $f(x) = \sin\left(x^2\right)$`,
      tipps: [r`Immer zuerst innere Funktion $v$ und äußere Funktion $u$ hinschreiben.`, r`a) $v(x) = -x$, b) und c) $v(x) = x^2$.`],
      schritte: [
        { t: r`a) $v(x) = -x$, $v'(x) = -1$; $\ u(z) = e^z$, $u'(z) = e^z$ $\Rightarrow f'(x) = e^{-x} \cdot (-1) = -e^{-x}$`, q: KETTE + '. ' + EXP },
        { t: r`b) $v(x) = x^2$, $v'(x) = 2x$; $\ u(z) = e^z$, $u'(z) = e^z$ $\Rightarrow f'(x) = e^{x^2} \cdot 2x = 2xe^{x^2}$`, w: r`Die $e$-Funktion bleibt beim Ableiten stehen, die innere Ableitung kommt als Faktor davor.` },
        { t: r`c) $v(x) = x^2$, $v'(x) = 2x$; $\ u(z) = \sin(z)$, $u'(z) = \cos(z)$ $\Rightarrow f'(x) = \cos\left(x^2\right) \cdot 2x = 2x\cos\left(x^2\right)$`, q: TRIG },
      ],
      ergebnis: r`a) $-e^{-x}$ $\quad$ b) $2xe^{x^2}$ $\quad$ c) $2x\cos\left(x^2\right)$`,
      fehler: [r`c) $\cos(2x)$ schreiben: In $u'$ wird die innere **Funktion** $x^2$ eingesetzt, nicht ihre Ableitung.`],
    },
    {
      id: 'ue07-a1def',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 1 d bis f',
      herkunft: 'offiziell',
      rezept: 'vl13-kettenregel',
      frage: r`Leite mit der Kettenregel ab:
d) $f(x) = \sin^2(x)$ $\quad$ e) $f(x) = \sqrt[3]{5x^2 + x - 3}$ $\quad$ f) $f(x) = 2^{x + 3}$`,
      tipps: [r`d) $\sin^2(x) = (\sin(x))^2$: außen $z^2$, innen $\sin(x)$.`, r`e) $\sqrt[3]{z} = z^{\frac{1}{3}}$.`, r`f) $(2^z)' = \ln(2) \cdot 2^z$.`],
      schritte: [
        { t: r`d) $v(x) = \sin(x)$, $v'(x) = \cos(x)$; $\ u(z) = z^2$, $u'(z) = 2z$ $\Rightarrow f'(x) = 2\sin(x) \cdot \cos(x)$`, w: r`$\sin^2(x)$ heißt: erst den Sinus ausrechnen, dann quadrieren. Also ist das Quadrat außen.`, q: KETTE + '. ' + TRIG },
        { t: r`e) $v(x) = 5x^2 + x - 3$, $v'(x) = 10x + 1$; $\ u(z) = \sqrt[3]{z} = z^{\frac{1}{3}}$, $u'(z) = \frac{1}{3}z^{-\frac{2}{3}} = \dfrac{1}{3\sqrt[3]{z^2}}$`, q: WURZEL + '. ' + POTENZ },
        { t: r`$f'(x) = \dfrac{1}{3\sqrt[3]{(5x^2 + x - 3)^2}} \cdot (10x + 1) = \dfrac{10x + 1}{3\sqrt[3]{(5x^2 + x - 3)^2}}$`, q: KETTE },
        { t: r`f) $v(x) = x + 3$, $v'(x) = 1$; $\ u(z) = 2^z$, $u'(z) = \ln(2) \cdot 2^z$ $\Rightarrow f'(x) = \ln(2) \cdot 2^{x + 3}$`, q: EXP },
      ],
      ergebnis: r`d) $2\sin(x)\cos(x)$ $\quad$ e) $\dfrac{10x + 1}{3\sqrt[3]{(5x^2 + x - 3)^2}}$ $\quad$ f) $\ln(2) \cdot 2^{x + 3}$`,
      fehler: [r`d) $\cos^2(x)$ oder $2\cos(x)$ schreiben: Beide Ableitungen (außen $2z$, innen $\cos x$) gehören dazu.`, r`f) Potenzregel benutzen: $x$ steht im Exponenten.`],
    },
    {
      id: 'ue07-a1gh',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 1 g, h',
      herkunft: 'offiziell',
      rezept: 'vl13-kettenregel',
      frage: r`Leite mit der Kettenregel ab:
g) $f(x) = \sin(\ln(x))$ $\quad$ h) $f(x) = \ln\left(e^{3x} + \cos(2x)\right)$`,
      tipps: [r`h) Außen $\ln(z)$, innen $v(x) = e^{3x} + \cos(2x)$.`, r`h) Für $v'$ brauchst du zweimal die Kettenregel in Nebenrechnungen: $(e^{3x})'$ und $(\cos(2x))'$.`],
      schritte: [
        { t: r`g) $v(x) = \ln(x)$, $v'(x) = \frac{1}{x}$; $\ u(z) = \sin(z)$, $u'(z) = \cos(z)$ $\Rightarrow f'(x) = \cos(\ln(x)) \cdot \dfrac{1}{x} = \dfrac{\cos(\ln(x))}{x}$`, q: KETTE + '. ' + LN },
        { t: r`h) mehrfache Verkettung: $v(x) = e^{3x} + \cos(2x)$, $\ u(z) = \ln(z)$, $u'(z) = \frac{1}{z}$`, w: r`Erst das große Ganze zerlegen, die Einzelteile in Nebenrechnungen.` },
        { t: r`Nebenrechnung: $v_1(x) = 3x$, $v_1' = 3$; $u_1(z) = e^z$ $\Rightarrow \left(e^{3x}\right)' = e^{3x} \cdot 3$`, q: KETTE + '. ' + EXP },
        { t: r`Nebenrechnung: $v_2(x) = 2x$, $v_2' = 2$; $u_2(z) = \cos(z)$, $u_2'(z) = -\sin(z)$ $\Rightarrow (\cos(2x))' = -\sin(2x) \cdot 2$`, q: TRIG },
        { t: r`Also $v'(x) = 3e^{3x} - 2\sin(2x)$ und $f'(x) = \dfrac{1}{e^{3x} + \cos(2x)} \cdot \left(3e^{3x} - 2\sin(2x)\right) = \dfrac{3e^{3x} - 2\sin(2x)}{e^{3x} + \cos(2x)}$`, w: r`Typisch für $\ln$ von etwas: Ableitung des Inneren durch das Innere.`, q: KETTE },
      ],
      ergebnis: r`g) $\dfrac{\cos(\ln(x))}{x}$ $\quad$ h) $\dfrac{3e^{3x} - 2\sin(2x)}{e^{3x} + \cos(2x)}$`,
      fehler: [r`h) $-\sin(2x)$ ohne den Faktor 2 schreiben: innere Ableitung von $2x$ vergessen.`],
    },

    // ---------------- Aufgabe 2: Produkt- und Quotientenregel ----------------
    {
      id: 'ue07-a2ad',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 2 a, d',
      herkunft: 'offiziell',
      rezept: 'vl13-produktregel',
      frage: r`Leite ab und fasse zusammen:
a) $f(x) = e^x \cdot \sin(x)$ $\quad$ d) $f(x) = \left(2x^2 - 1\right)\cos(x)$`,
      tipps: [r`Beides sind Produkte: $g$ und $h$ samt Ableitungen untereinander schreiben, dann über Kreuz.`],
      schritte: [
        { t: r`a) $g(x) = e^x$, $g'(x) = e^x$; $\ h(x) = \sin(x)$, $h'(x) = \cos(x)$`, q: EXP + '. ' + TRIG },
        { t: r`$f'(x) = e^x \sin(x) + e^x \cos(x) = e^x(\sin(x) + \cos(x))$`, w: r`$e^x$ ausklammern.`, q: PRODUKT },
        { t: r`d) $g(x) = 2x^2 - 1$, $g'(x) = 4x$; $\ h(x) = \cos(x)$, $h'(x) = -\sin(x)$` },
        { t: r`$f'(x) = 4x\cos(x) + \left(2x^2 - 1\right)(-\sin(x)) = 4x\cos(x) - \left(2x^2 - 1\right)\sin(x)$`, q: PRODUKT },
      ],
      ergebnis: r`a) $e^x(\sin(x) + \cos(x))$ $\quad$ d) $4x\cos(x) - \left(2x^2 - 1\right)\sin(x)$`,
      fehler: [r`d) Das Minus aus $(\cos x)' = -\sin x$ verlieren.`],
    },
    {
      id: 'ue07-a2b',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 2 b',
      herkunft: 'offiziell',
      rezept: 'vl14-quotientenregel',
      frage: r`Leite ab und fasse zusammen: $f(x) = \dfrac{2\ln(x)}{x^2}$`,
      tipps: [r`Quotient: $g(x) = 2\ln(x)$, $h(x) = x^2$.`, r`Am Ende $x$ im Zähler ausklammern und kürzen.`],
      schritte: [
        { t: r`$g(x) = 2\ln(x)$, $g'(x) = \dfrac{2}{x}$; $\ h(x) = x^2$, $h'(x) = 2x$`, q: LN },
        { t: r`$f'(x) = \dfrac{\frac{2}{x} \cdot x^2 - 2\ln(x) \cdot 2x}{\left(x^2\right)^2} = \dfrac{2x - 4x\ln(x)}{x^4}$`, w: r`$\frac{2}{x} \cdot x^2 = 2x$.`, q: QUOTIENT },
        { t: r`$= \dfrac{x(2 - 4\ln(x))}{x \cdot x^3} = \dfrac{2 - 4\ln(x)}{x^3}$`, w: r`Im Zähler $x$ ausklammern, dann gegen ein $x$ im Nenner kürzen.` },
      ],
      ergebnis: r`$f'(x) = \dfrac{2 - 4\ln(x)}{x^3}$`,
      fehler: [r`Im Zähler $g h' - g' h$ rechnen: Bei der Quotientenregel kommt es auf die Reihenfolge an, $g'$ steht vorne.`, r`Aus einer Summe kürzen: Erst ausklammern, dann kürzen.`],
    },
    {
      id: 'ue07-a2c',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 2 c',
      herkunft: 'offiziell',
      rezept: 'vl14-quotientenregel',
      frage: r`Leite ab und fasse zusammen: $f(x) = \dfrac{\sqrt{x}}{e^x}$`,
      tipps: [r`$g(x) = \sqrt{x} = x^{\frac{1}{2}}$, $h(x) = e^x$.`, r`Im Zähler $e^x$ ausklammern und kürzen. Den Doppelbruch durch Erweitern mit $2\sqrt{x}$ auflösen.`],
      schritte: [
        { t: r`$g(x) = x^{\frac{1}{2}}$, $g'(x) = \frac{1}{2}x^{-\frac{1}{2}} = \dfrac{1}{2\sqrt{x}}$; $\ h(x) = e^x$, $h'(x) = e^x$`, q: WURZEL + '. ' + POTENZ },
        { t: r`$f'(x) = \dfrac{\frac{1}{2\sqrt{x}} e^x - \sqrt{x}\, e^x}{\left(e^x\right)^2} = \dfrac{e^x\left(\frac{1}{2\sqrt{x}} - \sqrt{x}\right)}{e^x \cdot e^x} = \dfrac{\frac{1}{2\sqrt{x}} - \sqrt{x}}{e^x}$`, w: r`$e^x$ ausklammern und kürzen.`, q: QUOTIENT },
        { t: r`$\sqrt{x} = \dfrac{2x}{2\sqrt{x}}$, also $\dfrac{1}{2\sqrt{x}} - \sqrt{x} = \dfrac{1 - 2x}{2\sqrt{x}}$`, w: r`Auf den Hauptnenner $2\sqrt{x}$ bringen: $\sqrt{x} \cdot 2\sqrt{x} = 2x$.` },
        { t: r`$f'(x) = \dfrac{1 - 2x}{2\sqrt{x}\, e^x}$` },
      ],
      ergebnis: r`$f'(x) = \dfrac{1 - 2x}{2\sqrt{x}\,e^x}$`,
      fehler: [r`$(e^x)^2 = e^{x^2}$ schreiben: Es ist $e^{2x}$ (Potenzgesetz).`],
    },
    {
      id: 'ue07-a2e',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 2 e',
      herkunft: 'offiziell',
      rezept: 'vl13-produktregel',
      frage: r`Leite ab und fasse zusammen: $f(x) = xe^{2x^2}$`,
      tipps: [r`Insgesamt ein Produkt: $g(x) = x$, $h(x) = e^{2x^2}$.`, r`$h'$ per Kettenregel mit $v(x) = 2x^2$.`],
      schritte: [
        { t: r`Produkt: $g(x) = x$, $g'(x) = 1$; $\ h(x) = e^{2x^2}$` },
        { t: r`Nebenrechnung: $v(x) = 2x^2$, $v'(x) = 4x$; $u(z) = e^z$ $\Rightarrow h'(x) = 4xe^{2x^2}$`, q: KETTE + '. ' + EXP },
        { t: r`$f'(x) = 1 \cdot e^{2x^2} + x \cdot 4xe^{2x^2} = e^{2x^2} + 4x^2e^{2x^2} = \left(1 + 4x^2\right)e^{2x^2}$`, w: r`$e^{2x^2}$ ausklammern.`, q: PRODUKT },
      ],
      ergebnis: r`$f'(x) = \left(1 + 4x^2\right)e^{2x^2}$`,
    },
    {
      id: 'ue07-a2f',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 2 f',
      herkunft: 'offiziell',
      rezept: 'vl13-produktregel',
      frage: r`Leite ab und fasse zusammen: $f(x) = 2x\sin\left(x^2 - x\right)$`,
      tipps: [r`Produkt mit $g(x) = 2x$ und $h(x) = \sin(x^2 - x)$; $h'$ per Kettenregel.`],
      schritte: [
        { t: r`Produkt: $g(x) = 2x$, $g'(x) = 2$; $\ h(x) = \sin\left(x^2 - x\right)$` },
        { t: r`Nebenrechnung: $v(x) = x^2 - x$, $v'(x) = 2x - 1$; $u(z) = \sin(z)$ $\Rightarrow h'(x) = (2x - 1)\cos\left(x^2 - x\right)$`, q: KETTE + '. ' + TRIG },
        { t: r`$f'(x) = 2\sin\left(x^2 - x\right) + 2x(2x - 1)\cos\left(x^2 - x\right) = 2\sin\left(x^2 - x\right) + \left(4x^2 - 2x\right)\cos\left(x^2 - x\right)$`, q: PRODUKT },
      ],
      ergebnis: r`$f'(x) = 2\sin\left(x^2 - x\right) + \left(4x^2 - 2x\right)\cos\left(x^2 - x\right)$`,
    },

    // ---------------- Aufgabe 3: vermischt (in VL 14 vorbereitet) ----------------
    {
      id: 'ue07-a3a',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 3 a (VL 14, Folie 11)',
      herkunft: 'offiziell',
      rezept: 'vl14-strategie',
      frage: r`Leite ab: $f(x) = \dfrac{e^{x^2}}{x^2 + 1}$`,
      tipps: [r`Insgesamt ein Quotient. $g(x) = e^{x^2}$ braucht die Kettenregel.`, r`Im Zähler $e^{x^2} \cdot 2x$ ausklammern.`],
      schritte: [
        { t: r`Quotient: $g(x) = e^{x^2}$; $\ h(x) = x^2 + 1$, $h'(x) = 2x$`, w: r`So weit wurde es in VL 14 vorbereitet.` },
        { t: r`Nebenrechnung: $v(x) = x^2$, $v'(x) = 2x$; $u(z) = e^z$ $\Rightarrow g'(x) = 2xe^{x^2}$`, q: KETTE + '. ' + EXP },
        { t: r`$f'(x) = \dfrac{2xe^{x^2}\left(x^2 + 1\right) - e^{x^2} \cdot 2x}{\left(x^2 + 1\right)^2}$`, q: QUOTIENT },
        { t: r`$= \dfrac{e^{x^2}\left(2x^3 + 2x - 2x\right)}{\left(x^2 + 1\right)^2} = \dfrac{2x^3e^{x^2}}{\left(x^2 + 1\right)^2}$`, w: r`$e^{x^2}$ ausklammern: $2x + 2x^3 - 2x = 2x^3$.` },
      ],
      ergebnis: r`$f'(x) = \dfrac{2x^3e^{x^2}}{\left(x^2 + 1\right)^2}$`,
    },
    {
      id: 'ue07-a3b',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 3 b (VL 14, Folie 11)',
      herkunft: 'offiziell',
      rezept: 'vl14-strategie',
      frage: r`Leite ab: $f(x) = \tan(x \cdot \ln(x))$`,
      tipps: [r`Insgesamt eine Verkettung: außen $\tan(z)$, innen $v(x) = x\ln(x)$.`, r`$v'$ mit der Produktregel.`],
      schritte: [
        { t: r`Verkettung: $v(x) = x \cdot \ln(x)$; $\ u(z) = \tan(z)$, $u'(z) = \dfrac{1}{\cos^2(z)}$`, q: TAN },
        { t: r`Nebenrechnung (Produkt): $g = x$, $g' = 1$; $h = \ln(x)$, $h' = \frac{1}{x}$ $\Rightarrow v'(x) = \ln(x) + x \cdot \dfrac{1}{x} = \ln(x) + 1$`, q: PRODUKT + '. ' + LN },
        { t: r`$f'(x) = \dfrac{1}{\cos^2(x\ln(x))} \cdot (\ln(x) + 1) = \dfrac{\ln(x) + 1}{\cos^2(x \cdot \ln(x))}$`, q: KETTE },
      ],
      ergebnis: r`$f'(x) = \dfrac{\ln(x) + 1}{\cos^2(x \cdot \ln(x))}$`,
      fehler: [r`Im Nenner $\cos^2(x)$ schreiben: Die innere Funktion $x\ln(x)$ gehört in $u'$.`],
    },
    {
      id: 'ue07-a3c',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 3 c (VL 14, Folie 11)',
      herkunft: 'offiziell',
      rezept: 'vl14-strategie',
      frage: r`Leite ab: $f(x) = \tan(x) \cdot \tan(\ln(x))$`,
      tipps: [r`Insgesamt ein Produkt: $g(x) = \tan(x)$, $h(x) = \tan(\ln(x))$.`, r`$h'$ per Kettenregel mit $v(x) = \ln(x)$.`],
      schritte: [
        { t: r`Produkt: $g(x) = \tan(x)$, $g'(x) = \dfrac{1}{\cos^2(x)}$; $\ h(x) = \tan(\ln(x))$`, q: TAN },
        { t: r`Nebenrechnung: $v(x) = \ln(x)$, $v' = \frac{1}{x}$; $u(z) = \tan(z)$, $u' = \frac{1}{\cos^2(z)}$ $\Rightarrow h'(x) = \dfrac{1}{x\cos^2(\ln(x))}$`, q: KETTE },
        { t: r`$f'(x) = \dfrac{1}{\cos^2(x)}\tan(\ln(x)) + \tan(x) \cdot \dfrac{1}{x\cos^2(\ln(x))} = \dfrac{\tan(\ln(x))}{\cos^2(x)} + \dfrac{\tan(x)}{x\cos^2(\ln(x))}$`, q: PRODUKT },
      ],
      ergebnis: r`$f'(x) = \dfrac{\tan(\ln(x))}{\cos^2(x)} + \dfrac{\tan(x)}{x \cdot \cos^2(\ln(x))}$`,
    },

    // ---------------- Aufgabe 4 (Besprechung) ----------------
    {
      id: 'ue07-a4a',
      typ: 'aufgabe',
      teil: 'besprechung',
      nr: '4 a)',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 4 a',
      herkunft: 'claude',
      rezept: 'vl14-zweite-ableitung',
      frage: r`Bestimme die erste und zweite Ableitungsfunktion von $f(x) = \cos(2x + \pi)$.`,
      tipps: [
        r`Kettenregel: innen $v(x) = 2x + \pi$, außen $u(z) = \cos(z)$.`,
        r`$\pi$ ist eine Konstante: $v'(x) = 2$.`,
        r`Für $f''$ leitest du $f'(x) = -2\sin(2x + \pi)$ nochmal mit der Kettenregel ab.`,
      ],
      schritte: [
        { denk: r`Was ist innen, was außen? Und wie leitet man $\cos$ ab?`, t: r`$v(x) = 2x + \pi$, $v'(x) = 2$; $\ u(z) = \cos(z)$, $u'(z) = -\sin(z)$`, w: r`Die Ableitung von $\pi$ ist 0, wie bei jeder Zahl.`, q: TRIG },
        { denk: r`Kettenregel zusammensetzen: äußere Ableitung mit dem Inneren darin, mal innere Ableitung.`, t: r`$f'(x) = -\sin(2x + \pi) \cdot 2 = -2\sin(2x + \pi)$`, q: KETTE },
        { denk: r`Jetzt wird $f'$ abgeleitet. Was ist innen, was außen? Was passiert mit dem Faktor $-2$?`, t: r`Für $f''$: $f'(x) = -2 \cdot \sin(2x + \pi)$ mit derselben inneren Funktion $v(x) = 2x + \pi$ und $u(z) = -2\sin(z)$, $u'(z) = -2\cos(z)$`, q: ZWEITE + ' ' + r`VL 12, Folie 13 (Faktorregel): Die $-2$ bleibt stehen.` },
        { denk: r`Kettenregel wie eben, diesmal mit $(\sin z)' = \cos z$. Die innere Ableitung nicht vergessen.`, t: r`$f''(x) = -2\cos(2x + \pi) \cdot 2 = -4\cos(2x + \pi)$`, q: KETTE },
        { denk: r`Geht es kürzer? Was passiert mit $\cos$ und $\sin$, wenn man zum Winkel $\pi$ addiert (halbe Drehung am Einheitskreis)?`, t: r`Kürzer (freiwillig): $\cos(z + \pi) = -\cos(z)$ und $\sin(z + \pi) = -\sin(z)$, also $f(x) = -\cos(2x)$, $\ f'(x) = 2\sin(2x)$, $\ f''(x) = 4\cos(2x)$`, w: r`Eine halbe Drehung ($+\pi$) am Einheitskreis führt zum gegenüberliegenden Punkt: Sinus und Cosinus wechseln das Vorzeichen. Beide Schreibweisen sind richtig.`, q: r`Nicht auf den Folien von VL 14. Folgt aus dem Einheitskreis (VL 9): Der Punkt zum Winkel $z + \pi$ liegt dem Punkt zu $z$ genau gegenüber.` },
      ],
      ergebnis: r`$f'(x) = -2\sin(2x + \pi) = 2\sin(2x)$; $\ f''(x) = -4\cos(2x + \pi) = 4\cos(2x)$`,
      fehler: [
        r`Die innere Ableitung 2 vergessen, besonders beim zweiten Ableiten. In $f''$ steckt sie zweimal: $2 \cdot 2 = 4$.`,
        r`$(\cos z)' = \sin z$ ohne Minus.`,
      ],
    },
    {
      id: 'ue07-a4b',
      typ: 'aufgabe',
      teil: 'besprechung',
      nr: '4 b)',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 4 b',
      herkunft: 'claude',
      rezept: 'vl14-zweite-ableitung',
      frage: r`Bestimme die erste und zweite Ableitungsfunktion von $f(x) = \ln\left(x^2\right) \cdot e^{3x + 1}$ für $x > 0$.`,
      tipps: [
        r`Erst umformen: $\ln\left(x^2\right) = 2\ln(x)$ (Logarithmengesetz).`,
        r`Produktregel mit $g(x) = 2\ln(x)$ und $h(x) = e^{3x + 1}$; für $h'$ die Kettenregel.`,
        r`$e^{3x + 1}$ ausklammern, bevor du $f''$ bildest. Dann wieder Produktregel.`,
      ],
      schritte: [
        { denk: r`Erst umformen: Lässt sich $\ln\left(x^2\right)$ einfacher schreiben? Denk an die Logarithmengesetze.`, t: r`$f(x) = 2\ln(x) \cdot e^{3x + 1}$`, w: r`Mit dem Logarithmengesetz wird aus $\ln(x^2)$ ein einfaches $2\ln(x)$. Das spart eine Kettenregel. Weil $x > 0$, ist das erlaubt.`, q: LOGGESETZ },
        { denk: r`Insgesamt ein Produkt: $g$, $h$ und beide Ableitungen hinschreiben. Achtung bei $h'$: Was ist die innere Ableitung?`, t: r`$g(x) = 2\ln(x)$, $g'(x) = \dfrac{2}{x}$; $\ h(x) = e^{3x + 1}$, $h'(x) = 3e^{3x + 1}$`, w: r`$h'$ mit der Kettenregel: innen $3x + 1$, innere Ableitung 3.`, q: LN + '. ' + KETTE },
        { denk: r`Produktregel $g'h + gh'$ einsetzen. Welcher Faktor steckt in beiden Summanden?`, t: r`$f'(x) = \dfrac{2}{x} \cdot e^{3x + 1} + 2\ln(x) \cdot 3e^{3x + 1} = e^{3x + 1}\left(\dfrac{2}{x} + 6\ln(x)\right)$`, w: r`$e^{3x + 1}$ ausklammern, so wie die Tipps auf dem Blatt es empfehlen.`, q: PRODUKT },
        { denk: r`$f'$ ist wieder ein Produkt. Welche zwei Faktoren? Leite beide ab.`, t: r`Für $f''$ wieder ein Produkt: $\tilde{g}(x) = e^{3x + 1}$, $\tilde{g}'(x) = 3e^{3x + 1}$; $\ \tilde{h}(x) = \dfrac{2}{x} + 6\ln(x) = 2x^{-1} + 6\ln(x)$, $\tilde{h}'(x) = -\dfrac{2}{x^2} + \dfrac{6}{x}$`, w: r`Neue Namen mit Schlange, wie in VL 14 auf der Notizseite zu Folie 15.`, q: ZWEITE + ' ' + POTENZ },
        { denk: r`Produktregel einsetzen: $\tilde{g}'\tilde{h} + \tilde{g}\tilde{h}'$.`, t: r`$f''(x) = 3e^{3x + 1}\left(\dfrac{2}{x} + 6\ln(x)\right) + e^{3x + 1}\left(-\dfrac{2}{x^2} + \dfrac{6}{x}\right)$`, q: PRODUKT },
        { denk: r`Gemeinsamen Faktor ausklammern, dann gleichartige Terme zusammenfassen.`, t: r`$= e^{3x + 1}\left(\dfrac{6}{x} + 18\ln(x) - \dfrac{2}{x^2} + \dfrac{6}{x}\right) = e^{3x + 1}\left(18\ln(x) + \dfrac{12}{x} - \dfrac{2}{x^2}\right)$`, w: r`$e^{3x + 1}$ ausklammern und $\frac{6}{x} + \frac{6}{x} = \frac{12}{x}$ zusammenfassen.` },
      ],
      ergebnis: r`$f'(x) = e^{3x + 1}\left(\dfrac{2}{x} + 6\ln(x)\right)$; $\ f''(x) = e^{3x + 1}\left(18\ln(x) + \dfrac{12}{x} - \dfrac{2}{x^2}\right)$`,
      fehler: [
        r`$(e^{3x + 1})' = e^{3x + 1}$: Die innere Ableitung 3 fehlt.`,
        r`$\ln(x^2) = (\ln x)^2$ setzen: Das Quadrat steht **im** Logarithmus, also $2\ln(x)$.`,
      ],
    },
    {
      id: 'ue07-a4c',
      typ: 'aufgabe',
      teil: 'besprechung',
      nr: '4 c)',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 4 c',
      herkunft: 'claude',
      rezept: 'vl14-zweite-ableitung',
      frage: r`Bestimme die erste und zweite Ableitungsfunktion von $f(x) = -e^{x \cdot \sin(x)}$.`,
      tipps: [
        r`Insgesamt eine Verkettung: innen $v(x) = x\sin(x)$, außen $u(z) = -e^z$.`,
        r`$v'(x)$ mit der Produktregel: $\sin(x) + x\cos(x)$.`,
        r`$f'$ ist ein Produkt aus $-(\sin x + x\cos x)$ und $e^{x\sin x}$. Für $f''$ Produktregel, darin $(x\cos x)'$ wieder mit Produktregel.`,
      ],
      schritte: [
        { denk: r`Was ist $f$ insgesamt? Was passiert beim Ausrechnen mit einer Zahl zuletzt?`, t: r`Verkettung: $v(x) = x \cdot \sin(x)$; $\ u(z) = -e^z$, $u'(z) = -e^z$`, w: r`Das Minus vor $e$ ist ein Faktor $-1$. Er bleibt einfach stehen.`, q: EXP },
        { denk: r`Die innere Funktion $x \cdot \sin(x)$ ableiten. Welche Regel brauchst du dafür?`, t: r`Nebenrechnung (Produkt): $g = x$, $g' = 1$; $h = \sin(x)$, $h' = \cos(x)$ $\Rightarrow v'(x) = \sin(x) + x\cos(x)$`, q: PRODUKT + '. ' + TRIG },
        { denk: r`Kettenregel zusammensetzen: äußere Ableitung mit dem Inneren darin, mal innere Ableitung.`, t: r`$f'(x) = -e^{x\sin(x)} \cdot (\sin(x) + x\cos(x)) = -(\sin(x) + x\cos(x))\,e^{x\sin(x)}$`, q: KETTE },
        { denk: r`$f'$ ist ein Produkt. Welche zwei Faktoren? Die Ableitung des $e$-Faktors kennst du schon.`, t: r`Für $f''$ ein Produkt: $\tilde{g}(x) = -(\sin(x) + x\cos(x))$, $\ \tilde{h}(x) = e^{x\sin(x)}$, $\tilde{h}'(x) = (\sin(x) + x\cos(x))\,e^{x\sin(x)}$`, w: r`$\tilde{h}'$ hast du schon: Es ist dieselbe Kettenregel wie eben, nur ohne das Minus.`, q: ZWEITE },
        { denk: r`Den ersten Faktor ableiten. Achtung: $x\cos(x)$ ist wieder ein Produkt, und vor der Klammer steht ein Minus.`, t: r`Nebenrechnung: $(x\cos(x))' = 1 \cdot \cos(x) + x \cdot (-\sin(x)) = \cos(x) - x\sin(x)$, also $\tilde{g}'(x) = -(\cos(x) + \cos(x) - x\sin(x)) = x\sin(x) - 2\cos(x)$`, w: r`Minus vor der Klammer: alle Vorzeichen drehen.`, q: PRODUKT },
        { denk: r`Produktregel einsetzen: $\tilde{g}'\tilde{h} + \tilde{g}\tilde{h}'$.`, t: r`$f''(x) = (x\sin(x) - 2\cos(x))\,e^{x\sin(x)} - (\sin(x) + x\cos(x))^2\,e^{x\sin(x)}$`, q: PRODUKT },
        { denk: r`Welcher Faktor steckt in beiden Summanden? Ausklammern.`, t: r`$= e^{x\sin(x)}\left(x\sin(x) - 2\cos(x) - (\sin(x) + x\cos(x))^2\right)$`, w: r`$e^{x\sin(x)}$ ausklammern. Ausmultipliziert wäre $(\sin x + x\cos x)^2 = \sin^2 x + 2x\sin x\cos x + x^2\cos^2 x$, kürzer wird es dadurch nicht.` },
      ],
      ergebnis: r`$f'(x) = -(\sin(x) + x\cos(x))\,e^{x\sin(x)}$; $\ f''(x) = e^{x\sin(x)}\left(x\sin(x) - 2\cos(x) - (\sin(x) + x\cos(x))^2\right)$`,
      fehler: [
        r`$e^{x\sin x}$ mit der Potenzregel ableiten: $x$ steht im Exponenten, also Kettenregel.`,
        r`Bei $\tilde{h}'$ die innere Ableitung $(\sin x + x\cos x)$ vergessen, dann fehlt das Quadrat in $f''$.`,
      ],
    },
    {
      id: 'ue07-a4d',
      typ: 'aufgabe',
      teil: 'besprechung',
      nr: '4 d)',
      thema: 'Ableitungsregeln',
      quelle: 'Übung 7, Aufgabe 4 d',
      herkunft: 'claude',
      rezept: 'vl14-quotientenregel',
      frage: r`Bestimme die erste Ableitungsfunktion von $f(x) = \dfrac{\sqrt{e^{-2x}}}{x^2 + 1}$.`,
      tipps: [
        r`Erst umformen: $\sqrt{e^{-2x}} = \left(e^{-2x}\right)^{\frac{1}{2}} = e^{-x}$.`,
        r`Quotientenregel mit $g(x) = e^{-x}$, $g'(x) = -e^{-x}$ und $h(x) = x^2 + 1$.`,
        r`Im Zähler $-e^{-x}$ ausklammern: Es bleibt $x^2 + 2x + 1 = (x + 1)^2$.`,
      ],
      schritte: [
        { denk: r`Erst umformen: Wie kann man $\sqrt{e^{-2x}}$ einfacher schreiben? Wurzel als Hochzahl $\frac{1}{2}$.`, t: r`$\sqrt{e^{-2x}} = \left(e^{-2x}\right)^{\frac{1}{2}} = e^{-2x \cdot \frac{1}{2}} = e^{-x}$, also $f(x) = \dfrac{e^{-x}}{x^2 + 1}$`, w: r`Diese Umformung meint der Tipp auf dem Blatt. Ohne sie bräuchte man eine doppelte Kettenregel.`, q: POTGESETZ },
        { denk: r`Insgesamt ein Quotient: $g$, $h$ und beide Ableitungen. Achtung bei $g'$: innere Ableitung von $-x$.`, t: r`$g(x) = e^{-x}$, $g'(x) = -e^{-x}$; $\ h(x) = x^2 + 1$, $h'(x) = 2x$`, w: r`$g'$ mit der Kettenregel, innere Ableitung $-1$ (wie Aufgabe 1 a).`, q: KETTE },
        { denk: r`Quotientenregel einsetzen: $g'h$ minus $gh'$, alles durch $h^2$.`, t: r`$f'(x) = \dfrac{-e^{-x}\left(x^2 + 1\right) - e^{-x} \cdot 2x}{\left(x^2 + 1\right)^2}$`, q: QUOTIENT },
        { denk: r`Im Zähler den gemeinsamen Faktor ausklammern. Erkennst du eine binomische Formel?`, t: r`$= \dfrac{-e^{-x}\left(x^2 + 2x + 1\right)}{\left(x^2 + 1\right)^2} = -\dfrac{e^{-x}(x + 1)^2}{\left(x^2 + 1\right)^2}$`, w: r`$-e^{-x}$ ausklammern, dann erste binomische Formel. Den Nenner nicht ausmultiplizieren.` },
      ],
      ergebnis: r`$f'(x) = -\dfrac{e^{-x}(x + 1)^2}{\left(x^2 + 1\right)^2}$`,
      fehler: [
        r`$\sqrt{e^{-2x}} = e^{-2x/2}$ zwar richtig, aber dann $e^{-x}$ als $e^x$ ableiten: Die innere Ableitung $-1$ fehlt.`,
        r`Im Zähler die Reihenfolge vertauschen ($g h' - g' h$): Dann stimmt das Vorzeichen nicht.`,
      ],
    },
  ],

  formelblatt: [
    {
      id: 'fb-hoehere-ableitung',
      titel: 'Zweite Ableitung',
      standard: false,
      inhalt: r`$f''$ = Ableitung von $f'$. Vorher $f'$ zusammenfassen (ausklammern). Weg $s(t)$: $s'$ Geschwindigkeit, $s''$ Beschleunigung.`,
    },
  ],
};
