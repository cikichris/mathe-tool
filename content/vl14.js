// Vorlesung 14 (24.11.2026): Quotientenregel, Überblick Ableitungsregeln, vermischte Beispiele, höhere Ableitungen
const r = String.raw;

const QUOTIENT = r`VL 14, Folie 6 (Quotientenregel): $\left(\frac{g}{h}\right)' = \frac{g' \cdot h - g \cdot h'}{h^2}$`;
const PRODUKT = r`VL 13, Folie 12 (Produktregel): $(g \cdot h)' = g' \cdot h + g \cdot h'$`;
const KETTE = r`VL 13, Folie 8 (Kettenregel): $f(x) = u(v(x)) \Rightarrow f'(x) = u'(v(x)) \cdot v'(x)$`;
const POTENZ = r`VL 12, Folie 11 (Potenzregel): $(x^k)' = k \cdot x^{k-1}$`;
const EXP = r`VL 12, Folie 17: $(e^x)' = e^x$`;
const TRIG = r`VL 12, Folie 16: $(\sin x)' = \cos x$; $(\cos x)' = -\sin x$`;
const ZWEITE = r`VL 14, Folie 13: Die zweite Ableitung $f''$ ist die Ableitung von $f'$.`;

export default {
  id: 'vl14',
  art: 'vorlesung',
  nummer: 14,
  datum: '2026-11-24',
  titel: 'Quotientenregel und höhere Ableitungen',
  ueberblick: r`Ein weiteres Beispiel zur Produktregel, die **Quotientenregel** mit drei Beispielen (darunter die Ableitung von $\tan$), der **Überblick** über alle Ableitungen und Ableitungsregeln, eine **Strategie** für vermischte Aufgaben („Was ist es insgesamt?“) und **höhere Ableitungen** $f''$, $f'''$, $f^{(n)}$ mit der Deutung der zweiten Ableitung als Beschleunigung.`,

  karten: [
    {
      id: 'vl14-quotientenregel',
      typ: 'formel',
      thema: 'Ableitungsregeln',
      quelle: 'VL 14, Folie 6',
      frage: r`Wie lautet die Quotientenregel?`,
      antwort: r`Für $f(x) = \dfrac{g(x)}{h(x)}$ mit differenzierbaren $g$, $h$ und $h(x) \ne 0$:

$$f'(x) = \frac{g'(x) \cdot h(x) - g(x) \cdot h'(x)}{\left(h(x)\right)^2}$$

Merkbild aus der Vorlesung: $g$ und $h$ links, $g'$ und $h'$ rechts untereinander, über Kreuz multiplizieren. Der Pfeil, der bei $g$ beginnt ($g \cdot h'$), bekommt das **Minus**.`,
      merke: r`Wie die Produktregel, nur mit Minus und mit $h^2$ im Nenner. **Die Reihenfolge zählt:** Zuerst $g' \cdot h$, dann minus $g \cdot h'$. Merksatz: „NAZ minus ZAN durch N-Quadrat“ (Nenner mal Ableitung Zähler minus Zähler mal Ableitung Nenner).`,
    },
    {
      id: 'vl14-quotient-mc',
      typ: 'verstaendnis',
      thema: 'Ableitungsregeln',
      quelle: 'VL 14, Folie 6',
      herkunft: 'zusatz',
      frage: r`Was ist die Ableitung von $f(x) = \dfrac{x}{x + 1}$?`,
      optionen: [r`$\dfrac{1}{(x + 1)^2}$`, r`$1$`, r`$\dfrac{-1}{(x + 1)^2}$`, r`$\dfrac{2x + 1}{(x + 1)^2}$`],
      richtig: 0,
      erklaerung: r`$g = x$, $g' = 1$, $h = x + 1$, $h' = 1$: $\ f'(x) = \frac{1 \cdot (x + 1) - x \cdot 1}{(x + 1)^2} = \frac{1}{(x + 1)^2}$. „$g' : h' = 1$“ wäre der typische Fehler, $-1$ im Zähler kommt bei vertauschter Reihenfolge heraus.`,
    },
    {
      id: 'vl14-quotient-einfuehrung',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'VL 14, Folien 5 und 7, Beispiel 1',
      herkunft: 'vorlesung',
      rezept: 'vl14-quotientenregel',
      frage: r`Leite ab: $f(x) = \dfrac{3x}{x^2 + x + 1}$`,
      tipps: [r`Quotient mit $g(x) = 3x$ und $h(x) = x^2 + x + 1$.`, r`Im Zähler ausmultiplizieren und zusammenfassen, den Nenner so lassen.`],
      schritte: [
        { t: r`Man könnte $f(x) = 3x \cdot \left(x^2 + x + 1\right)^{-1}$ schreiben und mit Produkt- und Kettenregel ableiten. Einfacher: Quotientenregel.`, w: r`So hat die Vorlesung die neue Regel motiviert (Folie 5).` },
        { t: r`$g(x) = 3x$, $g'(x) = 3$; $\ h(x) = x^2 + x + 1$, $h'(x) = 2x + 1$`, q: POTENZ },
        { t: r`$f'(x) = \dfrac{3\left(x^2 + x + 1\right) - 3x(2x + 1)}{\left(x^2 + x + 1\right)^2}$`, w: r`Über Kreuz: $g' \cdot h$ minus $g \cdot h'$.`, q: QUOTIENT },
        { t: r`$= \dfrac{3x^2 + 3x + 3 - 6x^2 - 3x}{\left(x^2 + x + 1\right)^2} = \dfrac{-3x^2 + 3}{\left(x^2 + x + 1\right)^2}$`, w: r`Klammer hinter dem Minus auflösen: alle Vorzeichen drehen.` },
      ],
      ergebnis: r`$f'(x) = \dfrac{-3x^2 + 3}{\left(x^2 + x + 1\right)^2}$`,
      fehler: [r`$-3x(2x + 1) = -6x^2 + 3x$ rechnen: Das Minus gilt für beide Summanden.`, r`Den Nenner ausmultiplizieren: unnötig und fehleranfällig.`],
    },
    {
      id: 'vl14-quotient-tan',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'VL 14, Folie 7, Beispiel 2',
      herkunft: 'vorlesung',
      rezept: 'vl14-quotientenregel',
      frage: r`Leite $f(x) = \tan(x)$ ab. Schreibe dazu $\tan(x) = \dfrac{\sin(x)}{\cos(x)}$ und gib zwei Formen des Ergebnisses an.`,
      tipps: [r`$g = \sin(x)$, $h = \cos(x)$.`, r`Trigonometrischer Pythagoras: $\sin^2(x) + \cos^2(x) = 1$.`],
      schritte: [
        { t: r`$g(x) = \sin(x)$, $g'(x) = \cos(x)$; $\ h(x) = \cos(x)$, $h'(x) = -\sin(x)$`, q: TRIG },
        { t: r`$f'(x) = \dfrac{\cos(x)\cos(x) - \sin(x) \cdot (-\sin(x))}{(\cos(x))^2} = \dfrac{(\cos(x))^2 + (\sin(x))^2}{(\cos(x))^2}$`, w: r`Minus mal minus wird plus.`, q: QUOTIENT },
        { t: r`Form 1: $= \dfrac{1}{\cos^2(x)}$`, w: r`Trigonometrischer Pythagoras im Zähler: $\cos^2 + \sin^2 = 1$ (so in den Notizen zu Folie 7).` },
        { t: r`Form 2: $= \dfrac{\cos^2(x)}{\cos^2(x)} + \dfrac{\sin^2(x)}{\cos^2(x)} = 1 + \left(\dfrac{\sin(x)}{\cos(x)}\right)^2 = 1 + \tan^2(x)$`, w: r`Den Bruch in zwei Brüche aufteilen.` },
      ],
      ergebnis: r`$(\tan x)' = \dfrac{1}{\cos^2(x)} = 1 + \tan^2(x)$`,
      fehler: [r`$(\cos x)' = \sin x$ ohne Minus: Dann steht im Zähler $\cos^2 - \sin^2$.`],
    },
    {
      id: 'vl14-quotient-exp',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'VL 14, Folie 7, Beispiel 3',
      herkunft: 'vorlesung',
      rezept: 'vl14-quotientenregel',
      frage: r`Leite ab: $f(x) = \dfrac{x^2}{e^x}$`,
      tipps: [r`$g = x^2$, $h = e^x$.`, r`Im Zähler $e^x$ ausklammern und einmal gegen den Nenner $(e^x)^2$ kürzen.`],
      schritte: [
        { t: r`$g(x) = x^2$, $g'(x) = 2x$; $\ h(x) = e^x$, $h'(x) = e^x$`, q: EXP },
        { t: r`$f'(x) = \dfrac{2x \cdot e^x - e^x \cdot x^2}{\left(e^x\right)^2} = \dfrac{e^x\left(2x - x^2\right)}{\left(e^x\right)^2}$`, q: QUOTIENT },
        { t: r`$= \dfrac{2x - x^2}{e^x}$`, w: r`Ein $e^x$ kürzt sich weg. Das passiert bei $e^x$ im Nenner immer.` },
      ],
      ergebnis: r`$f'(x) = \dfrac{2x - x^2}{e^x}$`,
    },
    {
      id: 'vl14-ableitungen-tabelle',
      typ: 'formel',
      thema: 'Ableitungsregeln',
      quelle: 'VL 14, Folie 9',
      frage: r`Nenne die Ableitungen der wichtigen Funktionen (Überblick aus VL 14).`,
      antwort: r`$$\begin{array}{l|l}
f(x) & f'(x) \\ \hline
c & 0 \\
x & 1 \\
\frac{1}{x} & -\frac{1}{x^2} \\
\sqrt{x} & \frac{1}{2\sqrt{x}} \\
e^x & e^x \\
a^x & \ln(a) \cdot a^x \\
\ln(x) & \frac{1}{x}
\end{array}$$

$$\begin{array}{l|l}
f(x) & f'(x) \\ \hline
\log_a(x) & \frac{1}{\ln(a)} \cdot \frac{1}{x} \\
\sin(x) & \cos(x) \\
\cos(x) & -\sin(x) \\
\tan(x) & \frac{1}{\cos^2(x)} = 1 + \tan^2(x) \\
\arcsin(x) & \frac{1}{\sqrt{1 - x^2}} \\
\arccos(x) & -\frac{1}{\sqrt{1 - x^2}} \\
\arctan(x) & \frac{1}{1 + x^2}
\end{array}$$`,
      merke: r`Neu gegenüber VL 12 und 13 ist nur $(\tan x)' = \frac{1}{\cos^2(x)}$. $\frac{1}{x}$ und $\sqrt{x}$ folgen aus der Potenzregel, sind aber so häufig, dass man sie direkt kennen sollte.`,
    },
    {
      id: 'vl14-regeln-ueberblick',
      typ: 'formel',
      thema: 'Ableitungsregeln',
      quelle: 'VL 14, Folie 10',
      frage: r`Nenne alle sechs Ableitungsregeln (Überblick aus VL 14).`,
      antwort: r`- Potenzregel: $(x^k)' = k \cdot x^{k-1}$
- Faktorregel: $(c \cdot g)' = c \cdot g'$
- Summenregel: $(g + h)' = g' + h'$
- Kettenregel: $(u(v(x)))' = u'(v(x)) \cdot v'(x)$
- Produktregel: $(g \cdot h)' = g' \cdot h + g \cdot h'$
- Quotientenregel: $\left(\frac{g}{h}\right)' = \frac{g' \cdot h - g \cdot h'}{h^2}$`,
      merke: r`Die letzten drei gehören auf jeden Fall aufs Formelblatt. Bei der Quotientenregel auf Minus und Reihenfolge achten.`,
    },
    {
      id: 'vl14-strategie',
      typ: 'verfahren',
      thema: 'Ableitungsregeln',
      quelle: 'VL 14, Folie 11 (Vorgehen aus den Notizen)',
      frage: r`Wie gehst du bei einer verschachtelten Funktion wie $\dfrac{e^{x^2}}{x^2 + 1}$ oder $\tan(x \ln(x))$ vor?`,
      antwort: r`1. **Was ist es insgesamt?** Frag dich, was beim Ausrechnen mit einer Zahl **zuletzt** passiert: geteilt → Quotient, malgenommen → Produkt, eine Funktion auf alles angewendet → Verkettung.
2. Die passende Regel hinschreiben und die Teile benennen ($g$, $h$ bzw. $u$, $v$).
3. Teile, die selbst zusammengesetzt sind, in einer **Nebenrechnung** ableiten („Bilden von $g'(x)$ mit der Kettenregel“).
4. Alles einsetzen, dann zusammenfassen (gemeinsame Faktoren ausklammern, kürzen).

Beispiele aus der Vorlesung:
- $\frac{e^{x^2}}{x^2 + 1}$: insgesamt Quotient, $g'$ per Kettenregel
- $\tan(x \cdot \ln(x))$: insgesamt Verkettung, $v'$ per Produktregel
- $\tan(x) \cdot \tan(\ln(x))$: insgesamt Produkt, $h'$ per Kettenregel`,
      merke: r`Die Regeln lassen sich beliebig kombinieren. Wichtig ist nur, von außen nach innen zu arbeiten und jede Nebenrechnung sauber aufzuschreiben.`,
    },
    {
      id: 'vl14-strategie-mc',
      typ: 'verstaendnis',
      thema: 'Ableitungsregeln',
      quelle: 'VL 14, Folie 11',
      herkunft: 'zusatz',
      frage: r`Was ist $f(x) = \tan(x \cdot \ln(x))$ **insgesamt**?`,
      optionen: [r`Eine Verkettung (außen $\tan$)`, r`Ein Produkt aus $x$ und $\ln(x)$`, r`Ein Quotient`, r`Ein Produkt aus $\tan(x)$ und $\ln(x)$`],
      richtig: 0,
      erklaerung: r`Setzt man eine Zahl ein, rechnet man zuerst $x \cdot \ln(x)$ und wendet **zuletzt** $\tan$ an. Also insgesamt Verkettung mit $v(x) = x\ln(x)$; das Produkt steckt nur in der inneren Funktion (Produktregel in der Nebenrechnung für $v'$).`,
    },
    {
      id: 'vl14-zweite-ableitung',
      typ: 'definition',
      thema: 'Ableitung',
      quelle: 'VL 14, Folien 13 und 14',
      frage: r`Was ist die zweite Ableitung, was die $n$-te Ableitung?`,
      antwort: r`Ist $f$ differenzierbar und ist auch $f'$ differenzierbar, heißt $f$ **zweimal differenzierbar**. Die Ableitung von $f'$ heißt **zweite Ableitung** $f''$.

Das lässt sich fortsetzen: $f'''$, $f''''$, … Allgemein heißt $f$ **$n$-mal differenzierbar**, die $n$-te Ableitung schreibt man $f^{(n)}$.`,
      merke: r`Zweite Ableitung = einfach die erste Ableitung nochmal ableiten. Vorher $f'$ möglichst weit zusammenfassen, das spart Arbeit.`,
    },
    {
      id: 'vl14-hoehere-beispiele',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'VL 14, Folie 15, Beispiele 1 und 2',
      herkunft: 'vorlesung',
      rezept: 'vl14-zweite-ableitung',
      frage: r`Bestimme alle höheren Ableitungen:
a) $f(x) = -3x^2 + 4x - 5$ $\quad$ b) $f(x) = \sin(x)$`,
      tipps: [r`a) Polynom vom Grad 2: Nach drei Ableitungen ist nichts mehr übrig.`, r`b) Leite viermal ab und vergleiche mit $f$.`],
      schritte: [
        { t: r`a) $f'(x) = -6x + 4$, $\ f''(x) = -6$, $\ f'''(x) = 0$`, q: POTENZ },
        { t: r`$f^{(n)}(x) = 0$ für $n \ge 3$`, w: r`Die Ableitung von 0 ist wieder 0.` },
        { t: r`b) $f'(x) = \cos(x)$, $\ f''(x) = -\sin(x)$, $\ f'''(x) = -\cos(x)$, $\ f''''(x) = \sin(x)$`, q: TRIG },
        { t: r`Ab hier wiederholt es sich: $f^{(4)} = f$, $f^{(5)} = f'$, …`, w: r`Bei Sinus und Cosinus kommt man nach 4 Ableitungen wieder beim Anfang an.` },
      ],
      ergebnis: r`a) $-6x + 4$; $-6$; $0$ ab der dritten Ableitung $\quad$ b) $\cos x \to -\sin x \to -\cos x \to \sin x \to \ldots$`,
    },
    {
      id: 'vl14-hoehere-produkt',
      typ: 'aufgabe',
      thema: 'Ableitungsregeln',
      quelle: 'VL 14, Folie 15, Beispiel 3',
      herkunft: 'vorlesung',
      rezept: 'vl14-zweite-ableitung',
      frage: r`Bestimme $f'$ und $f''$ von $f(x) = \left(x^2 + 1\right) \cdot e^x$.`,
      tipps: [r`Produktregel, dann $e^x$ ausklammern.`, r`Für $f''$ wieder Produktregel mit $\tilde{g} = e^x$ und $\tilde{h} = x^2 + 2x + 1$.`],
      schritte: [
        { t: r`$g(x) = x^2 + 1$, $g'(x) = 2x$; $\ h(x) = e^x$, $h'(x) = e^x$`, q: EXP },
        { t: r`$f'(x) = 2x \cdot e^x + \left(x^2 + 1\right) e^x = e^x\left(x^2 + 2x + 1\right)$`, w: r`$e^x$ ausklammern. Das Ergebnis ist wieder ein Produkt.`, q: PRODUKT },
        { t: r`$\tilde{g}(x) = e^x$, $\tilde{g}'(x) = e^x$; $\ \tilde{h}(x) = x^2 + 2x + 1$, $\tilde{h}'(x) = 2x + 2$`, w: r`Die Schlange zeigt: neue Funktionen, nicht dieselben wie oben.`, q: ZWEITE },
        { t: r`$f''(x) = e^x\left(x^2 + 2x + 1\right) + e^x(2x + 2) = \left(x^2 + 4x + 3\right) e^x$`, q: PRODUKT },
      ],
      ergebnis: r`$f'(x) = \left(x^2 + 2x + 1\right)e^x$; $\ f''(x) = \left(x^2 + 4x + 3\right)e^x$`,
      fehler: [r`Vor $f''$ nicht ausklammern: Dann muss man zwei Produkte einzeln ableiten.`],
    },
    {
      id: 'vl14-zweite-deutung',
      typ: 'verstaendnis',
      thema: 'Ableitung',
      quelle: 'VL 14, Folie 16',
      frage: r`$s(t)$ ist der zurückgelegte Weg in km nach $t$ Stunden, $s'(t_0)$ die Momentangeschwindigkeit in km/h. Was bedeutet $s''(t_0)$ und welche Einheit hat es?`,
      optionen: [r`Beschleunigung in $\frac{\text{km}}{\text{h}^2}$`, r`Geschwindigkeit in $\frac{\text{km}}{\text{h}}$`, r`Durchschnittsgeschwindigkeit in $\frac{\text{km}}{\text{h}}$`, r`Weg in km`],
      richtig: 0,
      erklaerung: r`$s''$ ist die Änderungsrate der Geschwindigkeit, also die **Beschleunigung**. Einheit: (km/h) pro h $= \frac{\text{km/h}}{\text{h}} = \frac{\text{km}}{\text{h}^2}$.`,
    },
  ],

  formelblatt: [
    {
      id: 'fb-quotient',
      titel: 'Quotientenregel und Tangens',
      inhalt: r`$\left(\frac{g}{h}\right)' = \frac{g' h - g h'}{h^2}$ (Reihenfolge!); $\ (\tan x)' = \frac{1}{\cos^2 x} = 1 + \tan^2 x$; $\ \left(\frac{1}{x}\right)' = -\frac{1}{x^2}$; $\ (\sqrt{x})' = \frac{1}{2\sqrt{x}}$`,
    },
    {
      id: 'fb-ableiten-strategie',
      titel: 'Strategie beim Ableiten',
      standard: false,
      inhalt: r`Was ist es insgesamt (was passiert zuletzt)? Quotient / Produkt / Verkettung. Teile in Nebenrechnungen ableiten, dann ausklammern und kürzen.`,
    },
  ],
};
