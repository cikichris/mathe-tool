// Übungsblatt 9 (Besprechung 15.12.2026): Substitution, partielle Integration, Verfahrenswahl; Präsenzübung 09. Aufgabe 1–4 am 22.12. mit den offiziellen Lösungen abgeglichen
const r = String.raw;

const SUBST = r`VL 17, Folie 8 (Vorgehen bei der Substitution)`;
const LEIBNIZ = r`VL 17, Folie 7 (Leibniz-Notation): $\frac{dz}{dx} = z'(x) \Leftrightarrow dx = \frac{dz}{z'(x)}$`;
const PARTIELL = r`VL 18, Folie 5 (partielle Integration): $\int u \cdot v'\,dx = u \cdot v - \int u' \cdot v\,dx$`;
const WAHL = r`VL 18, Folie 6: $u$ soll beim Ableiten einfacher werden, $v'$ muss man integrieren können`;
const VERFAHREN = r`VL 18, Folie 10 (Wahl des Verfahrens): Verkettung mit Ableitung der inneren Funktion als Faktor → Substitution, sonst partiell`;
const TRICKS = r`VL 18, Folie 8 (Tricks bei der partiellen Integration)`;
const POTENZ_INT = r`VL 16, Folie 8: $\int x^r\,dx = \frac{1}{r + 1}x^{r+1} + c$`;
const GRUND = r`VL 16, Folie 10 und VL 19, Folie 4 (Grundintegrale)`;
const HAUPT = r`VL 16, Folie 17 (Hauptsatz): $\int_a^b f(x)\,dx = F(b) - F(a)$`;
const KETTE = r`VL 13, Folie 8 (Kettenregel): $f'(x) = u'(v(x)) \cdot v'(x)$`;
const PRODUKT = r`VL 13, Folie 12 (Produktregel): $(g \cdot h)' = g'h + gh'$`;

export default {
  id: 'ue09',
  art: 'uebung',
  nummer: 9,
  datum: '2026-12-15',
  besprechung: ['2026-12-15'],
  titel: 'Substitution und partielle Integration',
  ueberblick: r`Aufgabe 1 bis 4 sind mit den offiziellen Lösungen aus campUAS abgeglichen (alle Ergebnisse stimmen, abweichende Wege stehen als Hinweis im Schritt). Aufgabe 5 und 6 sowie die Präsenzübung 09 sind von Claude gelöst und mit dem Computer nachgerechnet.`,

  karten: [
    // ---------------- Aufgabe 1 ----------------
    {
      id: 'ue09-a1',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'Übung 9, Aufgabe 1',
      herkunft: 'offiziell',
      rezept: 'vl16-stammfunktion',
      frage: r`Weise nach: $\displaystyle\int \sin(\sqrt{x})\,dx = -2\sqrt{x}\cos(\sqrt{x}) + 2\sin(\sqrt{x}) + c$, $c \in \mathbb{R}$.`,
      tipps: [r`Nachweisen heißt: Die rechte Seite ableiten, dann muss $\sin(\sqrt{x})$ herauskommen.`, r`$(\sqrt{x})' = \frac{1}{2\sqrt{x}}$; für $-2\sqrt{x}\cos(\sqrt{x})$ Produkt- und Kettenregel.`],
      schritte: [
        { t: r`Idee: $F$ ist Stammfunktion von $f$, wenn $F' = f$. Also $F(x) = -2\sqrt{x}\cos(\sqrt{x}) + 2\sin(\sqrt{x})$ ableiten.`, q: r`VL 16, Folie 4: $F'(x) = f(x)$` },
        { t: r`$\left(-2\sqrt{x}\cos(\sqrt{x})\right)' = -2 \cdot \frac{1}{2\sqrt{x}} \cdot \cos(\sqrt{x}) - 2\sqrt{x} \cdot \left(-\sin(\sqrt{x})\right) \cdot \frac{1}{2\sqrt{x}} = -\frac{\cos(\sqrt{x})}{\sqrt{x}} + \sin(\sqrt{x})$`, q: PRODUKT + '. ' + KETTE },
        { t: r`$\left(2\sin(\sqrt{x})\right)' = 2\cos(\sqrt{x}) \cdot \frac{1}{2\sqrt{x}} = \frac{\cos(\sqrt{x})}{\sqrt{x}}$`, q: KETTE },
        { t: r`Summe: $-\frac{\cos(\sqrt{x})}{\sqrt{x}} + \sin(\sqrt{x}) + \frac{\cos(\sqrt{x})}{\sqrt{x}} = \sin(\sqrt{x})$ ✓`, w: r`So macht es auch die offizielle Lösung (Produkt- und Kettenregel, $(c)' = 0$). Alternativ direkt ausrechnen wie in VL 19, Folie 3: Substitution $z = \sqrt{x}$, dann partielle Integration.` },
      ],
      ergebnis: r`$F'(x) = \sin(\sqrt{x})$, die Gleichung stimmt.`,
    },

    // ---------------- Aufgabe 2 ----------------
    {
      id: 'ue09-a2ab',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'Übung 9, Aufgabe 2 a, b',
      herkunft: 'offiziell',
      rezept: 'vl17-vorgehen',
      frage: r`Löse mit einer geeigneten Substitution: a) $\int (3x + 2)^4\,dx$ $\quad$ b) $\int 9x^2\sqrt{x^3 + 2}\,dx$`,
      tipps: [r`a) $z = 3x + 2$, $dx = \frac{dz}{3}$.`, r`b) $z = x^3 + 2$, $dx = \frac{dz}{3x^2}$.`],
      schritte: [
        { t: r`a) $z = 3x + 2$, $\frac{dz}{dx} = 3 \Leftrightarrow dx = \frac{dz}{3}$: $\ \int z^4\,\frac{dz}{3} = \frac{1}{3} \cdot \frac{1}{5}z^5 + c = \frac{1}{15}(3x + 2)^5 + c$`, q: LEIBNIZ + '. ' + POTENZ_INT },
        { t: r`b) $z = x^3 + 2$, $\frac{dz}{dx} = 3x^2 \Leftrightarrow dx = \frac{dz}{3x^2}$: $\ \int 9x^2\sqrt{z}\,\frac{dz}{3x^2} = \int 3z^{\frac{1}{2}}\,dz = 3 \cdot \frac{2}{3}z^{\frac{3}{2}} + c = 2\sqrt{(x^3 + 2)^3} + c$`, w: r`$\frac{9x^2}{3x^2} = 3$.` },
      ],
      ergebnis: r`a) $\frac{1}{15}(3x + 2)^5 + c$ $\quad$ b) $2\sqrt{(x^3 + 2)^3} + c$`,
    },
    {
      id: 'ue09-a2cd',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'Übung 9, Aufgabe 2 c, d',
      herkunft: 'offiziell',
      rezept: 'vl17-vorgehen',
      frage: r`Löse mit einer geeigneten Substitution: c) $\int \dfrac{-2x}{3 - x^2}\,dx$ $\quad$ d) $\displaystyle\int_{-\frac{3}{2}}^{\frac{\pi}{2} - \frac{3}{2}} \sin(2x + 3)\,dx$`,
      tipps: [r`c) $z = 3 - x^2$, $z' = -2x$ steht genau im Zähler.`, r`d) $z = 2x + 3$. Grenzen gleich mit substituieren: $x = -\frac{3}{2} \Rightarrow z = 0$, $x = \frac{\pi}{2} - \frac{3}{2} \Rightarrow z = \pi$.`],
      schritte: [
        { t: r`c) $z = 3 - x^2$, $\frac{dz}{dx} = -2x \Leftrightarrow dx = \frac{dz}{-2x}$: $\ \int \frac{-2x}{z} \cdot \frac{dz}{-2x} = \int \frac{1}{z}\,dz = \ln|z| + c = \ln|3 - x^2| + c$`, q: LEIBNIZ + '. ' + GRUND },
        { t: r`d) $z = 2x + 3$, $dx = \frac{dz}{2}$. Grenzen: $z\left(-\frac{3}{2}\right) = 0$, $\ z\left(\frac{\pi}{2} - \frac{3}{2}\right) = \pi - 3 + 3 = \pi$`, w: r`Zweiter Weg aus VL 17, Folie 10: Grenzen mit substituieren, dann keine Rücksubstitution nötig. Die offizielle Lösung macht es andersherum: erst die Stammfunktion $-\frac{1}{2}\cos(2x + 3)$, dann die alten Grenzen einsetzen: $-\frac{1}{2}\cos(\pi) + \frac{1}{2}\cos(0) = 1$. Beides geht.`, q: r`VL 17, Folie 10` },
        { t: r`$\frac{1}{2}\int_0^{\pi} \sin(z)\,dz = \frac{1}{2}\big[-\cos(z)\big]_0^{\pi} = \frac{1}{2}\big(-\cos(\pi) + \cos(0)\big) = \frac{1}{2}(1 + 1) = 1$`, q: HAUPT },
      ],
      ergebnis: r`c) $\ln|3 - x^2| + c$ $\quad$ d) $1$`,
    },

    // ---------------- Aufgabe 3 ----------------
    {
      id: 'ue09-a3ab',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'Übung 9, Aufgabe 3 a, b',
      herkunft: 'offiziell',
      rezept: 'vl18-partiell',
      frage: r`Löse mit partieller Integration: a) $\int x\cos(2x)\,dx$ $\quad$ b) $\int \dfrac{x}{\cos^2(x)}\,dx$`,
      tipps: [r`a) $u = x$, $v' = \cos(2x)$, $v = \frac{1}{2}\sin(2x)$.`, r`b) $u = x$, $v' = \frac{1}{\cos^2(x)}$, $v = \tan(x)$. Dann $\int \tan(x)\,dx = -\ln|\cos(x)|$ (Präsenzübung 8).`],
      schritte: [
        { t: r`a) $u = x$, $u' = 1$; $v' = \cos(2x)$, $v = \frac{1}{2}\sin(2x)$`, w: r`$v$ mit Substitution bzw. Faktor $\frac{1}{2}$ wegen der inneren Ableitung 2.`, q: WAHL },
        { t: r`$\int x\cos(2x)\,dx = \frac{1}{2}x\sin(2x) - \int \frac{1}{2}\sin(2x)\,dx = \frac{1}{2}x\sin(2x) + \frac{1}{4}\cos(2x) + c$`, q: PARTIELL },
        { t: r`b) $u = x$, $u' = 1$; $v' = \frac{1}{\cos^2(x)}$, $v = \tan(x)$`, q: GRUND },
        { t: r`$\int \frac{x}{\cos^2(x)}\,dx = x\tan(x) - \int \tan(x)\,dx = x\tan(x) + \ln|\cos(x)| + c$`, w: r`$-\int \tan(x)\,dx = -(-\ln|\cos(x)|) = +\ln|\cos(x)|$.`, q: PARTIELL },
      ],
      ergebnis: r`a) $\frac{1}{2}x\sin(2x) + \frac{1}{4}\cos(2x) + c$ $\quad$ b) $x\tan(x) + \ln|\cos(x)| + c$`,
    },
    {
      id: 'ue09-a3c',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'Übung 9, Aufgabe 3 c',
      herkunft: 'offiziell',
      rezept: 'vl18-tricks',
      frage: r`Berechne mit partieller Integration: $\displaystyle\int_0^1 (1 + t + t^2)e^{-t}\,dt$`,
      tipps: [r`$u = 1 + t + t^2$, $v' = e^{-t}$, $v = -e^{-t}$.`, r`Zweimal partiell integrieren, bis kein $t$ mehr vor der $e$-Funktion steht.`],
      schritte: [
        { t: r`$u = 1 + t + t^2$, $u' = 1 + 2t$; $\ v' = e^{-t}$, $v = -e^{-t}$: $\ \int (1 + t + t^2)e^{-t}\,dt = -(1 + t + t^2)e^{-t} + \int (1 + 2t)e^{-t}\,dt$`, q: PARTIELL },
        { t: r`Nochmal: $\tilde{u} = 1 + 2t$, $\tilde{u}' = 2$: $\ \int (1 + 2t)e^{-t}\,dt = -(1 + 2t)e^{-t} + \int 2e^{-t}\,dt = -(1 + 2t)e^{-t} - 2e^{-t}$`, q: TRICKS + r`: mehrfach anwenden.` },
        { t: r`Zusammen: $F(t) = -e^{-t}(1 + t + t^2 + 1 + 2t + 2) = -e^{-t}(t^2 + 3t + 4)$` },
        { t: r`$\big[F(t)\big]_0^1 = -e^{-1} \cdot 8 - (-1 \cdot 4) = 4 - \frac{8}{e} \approx 1{,}06$`, q: HAUPT },
      ],
      ergebnis: r`$4 - \dfrac{8}{e} \approx 1{,}06$`,
    },

    // ---------------- Aufgabe 4 ----------------
    {
      id: 'ue09-a4abc',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'Übung 9, Aufgabe 4 a bis c (Verfahren aus VL 18, Folie 11)',
      herkunft: 'offiziell',
      rezept: 'vl18-verfahrenswahl',
      frage: r`Löse mit einer geeigneten Methode: a) $\int xe^{2x}\,dx$ $\quad$ b) $\int \dfrac{\cos(x)}{\sqrt{1 - \sin(x)}}\,dx$ $\quad$ c) $\int \dfrac{x^8}{x^9 - 1}\,dx$`,
      tipps: [r`a) partiell, b) $z = 1 - \sin(x)$, c) $z = x^9 - 1$ (so in VL 18 entschieden).`],
      schritte: [
        { t: r`a) $u = x$, $v' = e^{2x}$, $v = \frac{1}{2}e^{2x}$: $\ \frac{1}{2}xe^{2x} - \int \frac{1}{2}e^{2x}\,dx = \frac{1}{2}xe^{2x} - \frac{1}{4}e^{2x} + c$`, w: r`Offiziell ausgeklammert: $\frac{1}{2}e^{2x}\left(x - \frac{1}{2}\right) + c$, das ist dasselbe.`, q: PARTIELL },
        { t: r`b) $z = 1 - \sin(x)$, $dx = \frac{dz}{-\cos(x)}$: $\ \int \frac{\cos(x)}{\sqrt{z}} \cdot \frac{dz}{-\cos(x)} = -\int z^{-\frac{1}{2}}\,dz = -2\sqrt{z} + c = -2\sqrt{1 - \sin(x)} + c$`, q: LEIBNIZ },
        { t: r`c) $z = x^9 - 1$, $dx = \frac{dz}{9x^8}$: $\ \int \frac{x^8}{z} \cdot \frac{dz}{9x^8} = \frac{1}{9}\int \frac{1}{z}\,dz = \frac{1}{9}\ln|x^9 - 1| + c$`, q: GRUND },
      ],
      ergebnis: r`a) $\frac{1}{2}xe^{2x} - \frac{1}{4}e^{2x} + c$ $\quad$ b) $-2\sqrt{1 - \sin(x)} + c$ $\quad$ c) $\frac{1}{9}\ln|x^9 - 1| + c$`,
    },
    {
      id: 'ue09-a4de',
      typ: 'aufgabe',
      thema: 'Integrale',
      quelle: 'Übung 9, Aufgabe 4 d, e (Verfahren aus VL 18, Folie 12)',
      herkunft: 'offiziell',
      rezept: 'vl18-verfahrenswahl',
      frage: r`Löse mit einer geeigneten Methode: d) $\int \dfrac{e^{\tan(x)}}{\cos^2(x)}\,dx$ $\quad$ e) $\int \dfrac{x - 1}{e^x}\,dx$`,
      tipps: [r`d) $z = \tan(x)$, $dz = \frac{dx}{\cos^2(x)}$.`, r`e) $\int (x - 1)e^{-x}\,dx$ partiell mit $u = x - 1$.`],
      schritte: [
        { t: r`d) $z = \tan(x)$, $dx = \cos^2(x)\,dz$: $\ \int \frac{e^z}{\cos^2(x)} \cdot \cos^2(x)\,dz = \int e^z\,dz = e^{\tan(x)} + c$`, q: LEIBNIZ },
        { t: r`e) $u = x - 1$, $u' = 1$; $v' = e^{-x}$, $v = -e^{-x}$: $\ -(x - 1)e^{-x} + \int e^{-x}\,dx = -(x - 1)e^{-x} - e^{-x} + c = -xe^{-x} + c$`, w: r`Die offizielle Lösung hört bei $-(x - 1)e^{-x} - e^{-x} + c$ auf. Ausklammern gibt $e^{-x}(-x + 1 - 1) = -xe^{-x}$, also dasselbe.`, q: PARTIELL },
      ],
      ergebnis: r`d) $e^{\tan(x)} + c$ $\quad$ e) $-xe^{-x} + c$`,
    },

    // ---------------- Aufgabe 5 (Besprechung) ----------------
    {
      id: 'ue09-a5',
      typ: 'aufgabe',
      teil: 'besprechung',
      nr: '5',
      thema: 'Integrale',
      quelle: 'Übung 9, Aufgabe 5',
      herkunft: 'claude',
      rezept: 'vl18-partiell',
      frage: r`Gegeben ist $f: \mathbb{R} \to \mathbb{R},\ f(x) = \dfrac{x + 1}{e^x}$. Bestimme diejenige Stammfunktion $F$ von $f$, für die $F(0) = 1$ gilt.`,
      tipps: [
        r`$\frac{x + 1}{e^x} = (x + 1) \cdot e^{-x}$: ein Produkt.`,
        r`Partielle Integration mit $u = x + 1$ und $v' = e^{-x}$.`,
        r`Am Ende $F(0) = 1$ einsetzen und nach $c$ auflösen.`,
      ],
      schritte: [
        { denk: r`Wie wird aus dem Bruch ein Produkt? Was ist $\frac{1}{e^x}$?`, t: r`$\int \dfrac{x + 1}{e^x}\,dx = \int (x + 1) \cdot e^{-x}\,dx$`, w: r`$\frac{1}{e^x} = e^{-x}$ (Potenzgesetz).` },
        { denk: r`Substitution oder partielle Integration? Welcher Faktor wird beim Ableiten einfacher?`, t: r`Partielle Integration: $u(x) = x + 1$, $u'(x) = 1$; $\ v'(x) = e^{-x}$, $v(x) = -e^{-x}$`, w: r`Wie in VL 18, Folie 12, Beispiel 5 ($\int (x - 1)e^{-x}\,dx$).`, q: VERFAHREN + '. ' + WAHL },
        { denk: r`Formel $u \cdot v - \int u' \cdot v$ einsetzen.`, t: r`$\int (x + 1)e^{-x}\,dx = (x + 1) \cdot (-e^{-x}) - \int 1 \cdot (-e^{-x})\,dx = -(x + 1)e^{-x} + \int e^{-x}\,dx$`, q: PARTIELL },
        { denk: r`Das restliche Integral ist ein Grundintegral. Dann zusammenfassen.`, t: r`$= -(x + 1)e^{-x} - e^{-x} + c = -(x + 2)e^{-x} + c$`, w: r`$e^{-x}$ ausklammern: $-(x + 1) - 1 = -(x + 2)$.`, q: GRUND },
        { denk: r`Welche Stammfunktion ist gesucht? Setze $x = 0$ ein.`, t: r`$F(0) = -(0 + 2)e^{0} + c = -2 + c \overset{!}{=} 1 \Leftrightarrow c = 3$`, w: r`Aus allen Stammfunktionen (verschiedene $c$) wird die eine ausgesucht, deren Graph durch $(0; 1)$ geht.` },
        { denk: r`Gesuchte Stammfunktion hinschreiben und kurz prüfen.`, t: r`$F(x) = -(x + 2)e^{-x} + 3$`, w: r`Probe: $F'(x) = -e^{-x} + (x + 2)e^{-x} = (x + 1)e^{-x}$ ✓ und $F(0) = -2 + 3 = 1$ ✓`, q: PRODUKT },
      ],
      ergebnis: r`$F(x) = -(x + 2)e^{-x} + 3$`,
      fehler: [r`Das $c$ weglassen: Dann kann man $F(0) = 1$ nicht erfüllen.`, r`$\int e^{-x}\,dx = e^{-x}$ ohne Minus.`],
    },

    // ---------------- Aufgabe 6 (Besprechung) ----------------
    {
      id: 'ue09-a6a',
      typ: 'aufgabe',
      teil: 'besprechung',
      nr: '6 a)',
      thema: 'Integrale',
      quelle: 'Übung 9, Aufgabe 6 a',
      herkunft: 'claude',
      rezept: 'vl18-partiell',
      frage: r`Berechne $\displaystyle\int_{-\sqrt[5]{e}}^{-1} x^4 \cdot \ln|x|\,dx$.`,
      tipps: [
        r`Partielle Integration mit $u = \ln|x|$ (wird zu $\frac{1}{x}$) und $v' = x^4$.`,
        r`Stammfunktion: $\frac{x^5}{5}\ln|x| - \frac{x^5}{25}$.`,
        r`$(-\sqrt[5]{e})^5 = -e$ und $\ln|-\sqrt[5]{e}| = \frac{1}{5}$.`,
      ],
      schritte: [
        { denk: r`Welcher Faktor wird beim Ableiten einfacher, welchen kannst du integrieren?`, t: r`$u(x) = \ln|x|$, $u'(x) = \dfrac{1}{x}$; $\ v'(x) = x^4$, $v(x) = \dfrac{x^5}{5}$`, w: r`Für negative $x$ ist $\ln|x| = \ln(-x)$, und mit der Kettenregel gilt $(\ln(-x))' = \frac{1}{-x} \cdot (-1) = \frac{1}{x}$. Also ist $(\ln|x|)' = \frac{1}{x}$ für alle $x \ne 0$. $x^4$ integrieren ist leicht; andersherum müsste man $\ln$ integrieren.`, q: WAHL + '. ' + r`VL 13, Folie 3: $(\ln x)' = \frac{1}{x}$; ` + KETTE },
        { denk: r`Formel einsetzen. Was ergibt $\frac{1}{x} \cdot \frac{x^5}{5}$?`, t: r`$\int x^4\ln|x|\,dx = \dfrac{x^5}{5}\ln|x| - \int \dfrac{1}{x} \cdot \dfrac{x^5}{5}\,dx = \dfrac{x^5}{5}\ln|x| - \int \dfrac{x^4}{5}\,dx$`, q: PARTIELL },
        { denk: r`Das Restintegral mit der Potenzregel.`, t: r`$= \dfrac{x^5}{5}\ln|x| - \dfrac{x^5}{25} + c$`, q: POTENZ_INT },
        { denk: r`Obere Grenze $-1$ einsetzen. Was ist $\ln(1)$?`, t: r`$F(-1) = \dfrac{-1}{5} \cdot \ln(1) - \dfrac{-1}{25} = 0 + \dfrac{1}{25} = \dfrac{1}{25}$` },
        { denk: r`Untere Grenze $-\sqrt[5]{e}$ einsetzen. Was ist $(-\sqrt[5]{e})^5$ und $\ln\left(\sqrt[5]{e}\right)$?`, t: r`$F(-\sqrt[5]{e}) = \dfrac{-e}{5} \cdot \ln\left(e^{\frac{1}{5}}\right) - \dfrac{-e}{25} = -\dfrac{e}{5} \cdot \dfrac{1}{5} + \dfrac{e}{25} = 0$`, w: r`$(-\sqrt[5]{e})^5 = -e$ (ungerade Hochzahl behält das Minus). $|-\sqrt[5]{e}| = e^{\frac{1}{5}}$, also $\ln = \frac{1}{5}$.` },
        { denk: r`Hauptsatz: obere minus untere.`, t: r`$\displaystyle\int_{-\sqrt[5]{e}}^{-1} x^4\ln|x|\,dx = \frac{1}{25} - 0 = \frac{1}{25}$`, q: HAUPT },
      ],
      ergebnis: r`$\dfrac{1}{25}$`,
      fehler: [r`$u = x^4$ wählen: Dann müsste man $\ln|x|$ integrieren und das Integral wird schwerer.`, r`Bei $(-\sqrt[5]{e})^5$ das Minus verlieren.`],
    },
    {
      id: 'ue09-a6b',
      typ: 'aufgabe',
      teil: 'besprechung',
      nr: '6 b)',
      thema: 'Integrale',
      quelle: 'Übung 9, Aufgabe 6 b',
      herkunft: 'claude',
      rezept: 'vl17-vorgehen',
      frage: r`Bestimme $\displaystyle\int \frac{(\arctan(x))^5}{x^2 + 1}\,dx$.`,
      tipps: [r`$(\arctan x)' = \frac{1}{1 + x^2}$ (VL 13).`, r`$z = \arctan(x)$, dann bleibt $\int z^5\,dz$.`],
      schritte: [
        { denk: r`Wo ist eine Verkettung? Steht die Ableitung der inneren Funktion daneben?`, t: r`Verkettung $(\arctan(x))^5$ mit innerer Funktion $z = \arctan(x)$; ihre Ableitung $\frac{1}{1 + x^2}$ steht als Faktor da: Substitution`, q: VERFAHREN + r`. VL 13, Folie 4: $(\arctan x)' = \frac{1}{1 + x^2}$` },
        { denk: r`Nach $dx$ auflösen.`, t: r`$\dfrac{dz}{dx} = \dfrac{1}{1 + x^2} \Leftrightarrow dx = (1 + x^2)\,dz$`, q: LEIBNIZ },
        { denk: r`Einsetzen. Was kürzt sich?`, t: r`$\int \dfrac{z^5}{x^2 + 1} \cdot (1 + x^2)\,dz = \int z^5\,dz$` },
        { denk: r`Potenzregel, dann zurück-substituieren.`, t: r`$= \dfrac{1}{6}z^6 + c = \dfrac{1}{6}(\arctan(x))^6 + c$, $c \in \mathbb{R}$`, q: POTENZ_INT },
      ],
      ergebnis: r`$\dfrac{1}{6}(\arctan(x))^6 + c$`,
    },
    {
      id: 'ue09-a6c',
      typ: 'aufgabe',
      teil: 'besprechung',
      nr: '6 c)',
      thema: 'Integrale',
      quelle: 'Übung 9, Aufgabe 6 c',
      herkunft: 'claude',
      rezept: 'vl18-tricks',
      frage: r`Berechne $\displaystyle\int_0^{\pi} \cos^2(x)\,dx$.`,
      tipps: [
        r`$\cos^2(x) = \cos(x) \cdot \cos(x)$: partiell mit $u = v' = \cos(x)$.`,
        r`Es entsteht $\int \sin^2(x)\,dx$. Mit $\sin^2 = 1 - \cos^2$ taucht das gesuchte Integral wieder auf („Phönix aus der Asche“).`,
      ],
      schritte: [
        { denk: r`Kein Grundintegral. Als Produkt schreiben: Welche Methode und welche Wahl von $u$ und $v'$?`, t: r`$\cos^2(x) = \cos(x) \cdot \cos(x)$; $\ u = \cos(x)$, $u' = -\sin(x)$; $\ v' = \cos(x)$, $v = \sin(x)$`, w: r`Ähnlich wie Beispiel 4 aus VL 18 ($\sin \cdot \cos$).` },
        { denk: r`Formel für bestimmte Integrale einsetzen. Was ergibt die eckige Klammer?`, t: r`$\int_0^{\pi} \cos^2(x)\,dx = \big[\cos(x)\sin(x)\big]_0^{\pi} - \int_0^{\pi} (-\sin(x))\sin(x)\,dx = 0 + \int_0^{\pi} \sin^2(x)\,dx$`, w: r`$\sin(\pi) = \sin(0) = 0$, also ist die Klammer 0.`, q: PARTIELL },
        { denk: r`Wie kannst du $\sin^2(x)$ durch $\cos^2(x)$ ausdrücken?`, t: r`$= \int_0^{\pi} (1 - \cos^2(x))\,dx = \pi - \int_0^{\pi} \cos^2(x)\,dx$`, w: r`Trigonometrischer Pythagoras $\sin^2 + \cos^2 = 1$ (VL 14). $\int_0^{\pi} 1\,dx = \pi$.` },
        { denk: r`Das gesuchte Integral steht auf beiden Seiten. Was tust du?`, t: r`$2\int_0^{\pi} \cos^2(x)\,dx = \pi \Leftrightarrow \int_0^{\pi} \cos^2(x)\,dx = \dfrac{\pi}{2}$`, w: r`Auf beiden Seiten $+\int \cos^2$, dann durch 2.`, q: TRICKS + r`: „Phönix aus der Asche“.` },
      ],
      ergebnis: r`$\dfrac{\pi}{2}$`,
      fehler: [r`$\int \cos^2(x)\,dx = \frac{1}{3}\cos^3(x)$ rechnen: Die Potenzregel gilt nur für $x^r$, nicht für $(\cos x)^r$.`],
    },
    {
      id: 'ue09-a6d',
      typ: 'aufgabe',
      teil: 'besprechung',
      nr: '6 d)',
      thema: 'Integrale',
      quelle: 'Übung 9, Aufgabe 6 d',
      herkunft: 'claude',
      rezept: 'vl18-tricks',
      frage: r`Bestimme $\int \arctan(x)\,dx$.`,
      tipps: [r`Wie bei $\int \ln(x)\,dx$: Faktor 1 ergänzen, $u = \arctan(x)$, $v' = 1$.`, r`Das Restintegral $\int \frac{x}{1 + x^2}\,dx$ mit Substitution $z = 1 + x^2$.`],
      schritte: [
        { denk: r`Kein Produkt da. Welcher Trick aus VL 18 hilft?`, t: r`$\int \arctan(x)\,dx = \int \arctan(x) \cdot 1\,dx$; $\ u = \arctan(x)$, $u' = \frac{1}{1 + x^2}$; $\ v' = 1$, $v = x$`, q: TRICKS + r`: 1 als Faktor ergänzen.` },
        { denk: r`Formel einsetzen.`, t: r`$= x\arctan(x) - \int \dfrac{x}{1 + x^2}\,dx$`, q: PARTIELL },
        { denk: r`Restintegral: Welche Methode? Steht die Ableitung des Nenners (bis auf einen Faktor) im Zähler?`, t: r`$z = 1 + x^2$, $dx = \dfrac{dz}{2x}$: $\ \int \dfrac{x}{z} \cdot \dfrac{dz}{2x} = \dfrac{1}{2}\ln|z| = \dfrac{1}{2}\ln(1 + x^2)$`, w: r`$1 + x^2 > 0$, die Betragsstriche kann man weglassen.`, q: LEIBNIZ },
        { denk: r`Zusammensetzen.`, t: r`$\int \arctan(x)\,dx = x\arctan(x) - \dfrac{1}{2}\ln(1 + x^2) + c$, $c \in \mathbb{R}$`, w: r`Probe: $\arctan x + \frac{x}{1 + x^2} - \frac{1}{2} \cdot \frac{2x}{1 + x^2} = \arctan x$ ✓` },
      ],
      ergebnis: r`$x\arctan(x) - \dfrac{1}{2}\ln(1 + x^2) + c$`,
    },
    // ---------------- Präsenzübung 09 (15.12.2026) ----------------
    {
      id: 'ue09-p1a',
      typ: 'aufgabe',
      teil: 'praesenz',
      nr: 'P1 a)',
      thema: 'Integrale',
      quelle: 'Präsenzübung 09, Aufgabe 1 a',
      herkunft: 'claude',
      rezept: 'vl18-partiell',
      frage: r`Bilde mit einer geeigneten Methode: $\displaystyle\int 2x \cdot e^{3x}\,dx$`,
      tipps: [r`Produkt aus $x$ und $e$-Funktion, keine passende Verkettung: partielle Integration mit $u = 2x$.`, r`$v' = e^{3x}$, $v = \frac{1}{3}e^{3x}$.`],
      schritte: [
        { denk: r`Substitution oder partielle Integration? Welcher Faktor wird beim Ableiten einfacher?`, t: r`Partielle Integration: $u = 2x$, $u' = 2$; $\ v' = e^{3x}$, $v = \frac{1}{3}e^{3x}$`, w: r`$v$ mit dem Faktor $\frac{1}{3}$ wegen der inneren Ableitung 3.`, q: WAHL },
        { denk: r`Formel $u \cdot v - \int u' \cdot v$ einsetzen.`, t: r`$\int 2xe^{3x}\,dx = 2x \cdot \frac{1}{3}e^{3x} - \int 2 \cdot \frac{1}{3}e^{3x}\,dx = \frac{2}{3}xe^{3x} - \frac{2}{3}\int e^{3x}\,dx$`, q: PARTIELL },
        { denk: r`Das restliche Integral, dann $e^{3x}$ ausklammern.`, t: r`$= \frac{2}{3}xe^{3x} - \frac{2}{9}e^{3x} + c = \frac{2}{9}e^{3x}(3x - 1) + c$`, w: r`Probe: $\left(\frac{2}{9}e^{3x}(3x - 1)\right)' = \frac{2}{3}e^{3x}(3x - 1) + \frac{2}{3}e^{3x} = 2xe^{3x}$ ✓` },
      ],
      ergebnis: r`$\frac{2}{3}xe^{3x} - \frac{2}{9}e^{3x} + c = \frac{2}{9}e^{3x}(3x - 1) + c$`,
    },
    {
      id: 'ue09-p1b',
      typ: 'aufgabe',
      teil: 'praesenz',
      nr: 'P1 b)',
      thema: 'Integrale',
      quelle: 'Präsenzübung 09, Aufgabe 1 b',
      herkunft: 'claude',
      rezept: 'vl17-vorgehen',
      frage: r`Berechne mit einer geeigneten Methode: $\displaystyle\int_{0{,}5}^{3{,}5} \ln\left(\sqrt{4x + 2}\right)dx$`,
      tipps: [r`Erst umformen: $\ln\left(\sqrt{4x + 2}\right) = \frac{1}{2}\ln(4x + 2)$.`, r`Substitution $z = 4x + 2$, Grenzen mitsubstituieren: $z$ läuft von 4 bis 16.`, r`$\int \ln(z)\,dz = z\ln(z) - z$ (VL 19, Folie 4).`],
      schritte: [
        { denk: r`Kann man $\ln$ einer Wurzel einfacher schreiben?`, t: r`$\ln\left(\sqrt{4x + 2}\right) = \ln\left((4x + 2)^{\frac{1}{2}}\right) = \frac{1}{2}\ln(4x + 2)$`, q: r`VL 5, Folie 14 (Logarithmengesetz): $\log_a(x^b) = b\log_a(x)$` },
        { denk: r`Welche Substitution? Und was werden die Grenzen?`, t: r`$z = 4x + 2$, $dx = \frac{dz}{4}$; Grenzen: $z(0{,}5) = 4$, $z(3{,}5) = 16$`, w: r`Grenzen gleich mitsubstituieren (VL 17, Folie 10).`, q: LEIBNIZ },
        { denk: r`Einsetzen. Welche Stammfunktion hat $\ln(z)$?`, t: r`$\frac{1}{2} \cdot \frac{1}{4}\int_4^{16} \ln(z)\,dz = \frac{1}{8}\big[z\ln(z) - z\big]_4^{16}$`, q: r`VL 19, Folie 4: $\int \ln(x)\,dx = x\ln(x) - x + c$` },
        { denk: r`Grenzen einsetzen. Tipp: $\ln(16) = 4\ln(2)$ und $\ln(4) = 2\ln(2)$.`, t: r`$= \frac{1}{8}\big((16\ln 16 - 16) - (4\ln 4 - 4)\big) = \frac{1}{8}(64\ln 2 - 8\ln 2 - 12) = \frac{1}{8}(56\ln 2 - 12) = 7\ln(2) - \frac{3}{2}$`, q: HAUPT },
      ],
      ergebnis: r`$7\ln(2) - \frac{3}{2} \approx 3{,}35$`,
    },
    {
      id: 'ue09-p1c',
      typ: 'aufgabe',
      teil: 'praesenz',
      nr: 'P1 c)',
      thema: 'Integrale',
      quelle: 'Präsenzübung 09, Aufgabe 1 c',
      herkunft: 'claude',
      rezept: 'vl18-tricks',
      frage: r`Berechne mit einer geeigneten Methode: $\displaystyle\int_0^{\pi} \sin(x) \cdot e^{3x}\,dx$`,
      tipps: [r`Zweimal partiell integrieren, jeweils mit $v' = e^{3x}$.`, r`Nach dem zweiten Mal steht das gesuchte Integral $I$ wieder da: nach $I$ auflösen („Phönix aus der Asche“).`],
      schritte: [
        { denk: r`Weder Faktor wird beim Ableiten einfacher. Welcher Trick aus VL 18 hilft?`, t: r`Nenne das gesuchte Integral $I$. Partiell mit $u = \sin(x)$, $v' = e^{3x}$, $v = \frac{1}{3}e^{3x}$: $\ I = \big[\frac{1}{3}\sin(x)e^{3x}\big]_0^{\pi} - \frac{1}{3}\int_0^{\pi} \cos(x)e^{3x}\,dx = 0 - \frac{1}{3}J$`, w: r`$\sin(\pi) = \sin(0) = 0$, die Klammer ist 0.`, q: PARTIELL },
        { denk: r`Das neue Integral $J$ nochmal partiell, wieder mit $v' = e^{3x}$.`, t: r`$J = \big[\frac{1}{3}\cos(x)e^{3x}\big]_0^{\pi} + \frac{1}{3}\int_0^{\pi} \sin(x)e^{3x}\,dx = \frac{1}{3}(-e^{3\pi} - 1) + \frac{1}{3}I$`, w: r`$\cos(\pi) = -1$, $\cos(0) = 1$; $u' = -\sin(x)$ macht aus dem Minus ein Plus.` },
        { denk: r`$J$ in die erste Gleichung einsetzen. Wo taucht $I$ auf?`, t: r`$I = -\frac{1}{3}\left(-\frac{1}{3}(e^{3\pi} + 1) + \frac{1}{3}I\right) = \frac{1}{9}(e^{3\pi} + 1) - \frac{1}{9}I$`, q: TRICKS + r`: „Phönix aus der Asche“.` },
        { denk: r`Nach $I$ auflösen.`, t: r`$\frac{10}{9}I = \frac{1}{9}(e^{3\pi} + 1) \Leftrightarrow I = \frac{e^{3\pi} + 1}{10} \approx 1239{,}3$`, w: r`$+\frac{1}{9}I$ auf beiden Seiten, dann mal $\frac{9}{10}$.` },
      ],
      ergebnis: r`$\dfrac{e^{3\pi} + 1}{10} \approx 1239{,}3$`,
      fehler: [r`Beim zweiten Mal $v' = \cos(x)$ wählen: Dann dreht man sich im Kreis und kommt zum Ausgangsintegral ohne Faktor zurück.`],
    },
  ],

  formelblatt: [],
};
