// Ansatz finden: Welcher Lösungsansatz passt zu einer Klausuraufgabe?
//
// Jede Rechenaufgabe (Karte mit typ 'aufgabe') bekommt über ihr `rezept`
// (oder über ANSATZ_KARTE) einen Ansatz. Im Training sieht man nur die
// Aufgabe und wählt, womit man anfängt. Falsche Antworten kommen aus
// demselben Klausurthema (und aus `nah`), damit man wirklich unterscheiden
// muss. `erkennen` sagt, woran man den Ansatz in der Klausur erkennt.
const r = String.raw;

export const ANSAETZE = [
  // Funktionen und Geraden
  { id: 'gerade-ablesen', thema: 'funktionen', name: 'Gerade aus dem Graphen ablesen', erkennen: r`Ein Geradengraph ist gegeben: $b$ am $y$-Achsenabschnitt ablesen, $m$ mit einem Steigungsdreieck.` },
  { id: 'gerade-text', thema: 'funktionen', name: 'Textaufgabe als lineare Funktion aufstellen', erkennen: r`„Fester Betrag plus Betrag pro Stück, Kilometer, Minute“: Grundbetrag $= b$, Betrag pro Einheit $= m$.` },
  { id: 'schnittpunkt', thema: 'funktionen', name: 'Gleichsetzen: $f(x) = g(x)$', erkennen: r`Gesucht ist ein gemeinsamer Punkt zweier Funktionen: gleichsetzen, $x$ ausrechnen, in eine Funktion einsetzen.` },
  { id: 'gerade-zeichnen', thema: 'funktionen', name: 'Gerade zeichnen mit Achsenabschnitt und Steigungsdreieck', erkennen: r`Eine Gerade soll gezeichnet werden: bei $(0; b)$ starten, dann $m$ als „1 nach rechts, $m$ nach oben“.` },
  { id: 'zwei-punkte', thema: 'funktionen', name: r`Steigung $m = \frac{y_2 - y_1}{x_2 - x_1}$, dann $b$ durch Einsetzen`, erkennen: r`Zwei Punkte sind gegeben, die Gerade ist gesucht.` },
  { id: 'gedaempft', thema: 'funktionen', name: 'Gedämpfte Schwingung: Hüllkurve mal Schwingung', erkennen: r`Ein Produkt aus $e^{-kt}$ und $\sin$ oder $\cos$: Die $e$-Funktion gibt die Hüllkurve, $\sin$/$\cos$ die Schwingung.` },

  // Polynome und Nullstellen
  { id: 'ausklammern', thema: 'polynome', name: r`$x$ ausklammern, dann Satz vom Nullprodukt`, erkennen: r`Das Polynom hat kein Absolutglied: In jedem Summanden steckt ein $x$.` },
  { id: 'nullprodukt', thema: 'polynome', name: 'Satz vom Nullprodukt: jeden Faktor null setzen', erkennen: r`Ein Produkt ist schon da und soll $= 0$ sein.` },
  { id: 'pq', thema: 'polynome', name: 'Normieren und $p$-$q$-Formel', erkennen: r`Eine quadratische Gleichung $ax^2 + bx + c = 0$ mit Absolutglied.` },
  { id: 'symmetrie', thema: 'polynome', name: r`$f(-x)$ berechnen und mit $f(x)$ und $-f(x)$ vergleichen`, erkennen: r`Gefragt ist nach Symmetrie: gerade, ungerade oder keins von beiden.` },
  { id: 'linearfaktoren', thema: 'polynome', name: r`Nullstellen bestimmen, als $a(x - x_1)(x - x_2)\cdots$ schreiben`, erkennen: r`Die Linearfaktorzerlegung (faktorisierte Form) ist gesucht.` },
  { id: 'polynomdivision', thema: 'polynome', name: 'Nullstelle raten, Polynomdivision, Rest mit $p$-$q$', erkennen: r`Grad 3 oder höher, mit Absolutglied und ohne Muster für eine Substitution. Raten: Teiler des Absolutglieds.` },
  { id: 'subst-nullstellen', thema: 'polynome', name: r`Substitution $z = x^2$, $p$-$q$-Formel, rücksubstituieren`, erkennen: r`Nur gerade Hochzahlen wie $x^4$, $x^2$ und eine Zahl (biquadratisch), oder allgemein $x^{2n}$ und $x^n$.` },

  // Exponential- und Logarithmusfunktionen
  { id: 'log-def', thema: 'explog', name: r`Definition: $\log_a(b) = c \Leftrightarrow a^c = b$`, erkennen: r`Einzelne Logarithmen sollen ohne Taschenrechner ausgerechnet werden: „$a$ hoch wie viel gibt $b$?“` },
  { id: 'loggesetze', thema: 'explog', name: 'Logarithmengesetze anwenden', erkennen: r`Mehrere Logarithmen sollen zusammengefasst oder zerlegt werden: Produkt $\to$ Summe, Quotient $\to$ Differenz, Hochzahl nach vorn.` },
  { id: 'wachstum', thema: 'explog', name: r`Wachstumsformel $K_n = K_0 \cdot \left(1 + \frac{p}{100}\right)^n$`, erkennen: r`Zinsen oder gleichbleibendes prozentuales Wachstum pro Zeitschritt.` },
  { id: 'log-db', thema: 'explog', name: 'Argument des Logarithmus $> 0$ setzen', erkennen: r`Gesucht ist der Definitionsbereich einer Funktion mit $\ln$ oder $\log$.` },

  // Exponential- und Logarithmengleichungen
  { id: 'exp-gleichung', thema: 'gleichungen', name: 'Isolieren, dann gleiche Basis oder logarithmieren', erkennen: r`$x$ steht im Exponenten. Kommen $e^{2x}$ und $e^x$ vor: Substitution $z = e^x$.` },
  { id: 'log-gleichung', thema: 'gleichungen', name: 'Zusammenfassen, isolieren, „Basis hoch“, Probe', erkennen: r`$x$ steht im Argument eines Logarithmus. Am Ende den Definitionsbereich prüfen.` },

  // Dreiecke und Winkel
  { id: 'bogenmass', thema: 'dreiecke', name: r`Umrechnen: $x = \alpha \cdot \frac{\pi}{180°}$`, erkennen: r`Ein Winkel soll von Grad in Bogenmaß (oder zurück) umgerechnet werden.` },
  { id: 'dreieck', thema: 'dreiecke', name: 'Rechtwinkliges Dreieck: $\sin$, $\cos$, $\tan$, Pythagoras, Winkelsumme', erkennen: r`Ein rechtwinkliges Dreieck mit fehlenden Seiten oder Winkeln.` },

  // Winkelfunktionen
  { id: 'sin-eig', thema: 'winkelfunktionen', name: r`Eigenschaften der Grundfunktion: Periode $2\pi$, Nullstellen, Wertebereich`, erkennen: r`Gefragt ist nach Periode, Nullstellen, Wertebereich oder Symmetrie von $\sin$ oder $\cos$ selbst.` },
  { id: 'parameter', thema: 'winkelfunktionen', name: r`Parameter deuten: $A$, Periode $\frac{2\pi}{\omega}$, Verschiebung $-\frac{\varphi}{\omega}$, $b$`, erkennen: r`$y = A\sin(\omega x + \varphi) + b$ soll gedeutet oder aus Angaben aufgestellt werden.` },
  { id: 'skizze', thema: 'winkelfunktionen', name: 'Skizze: Mittellinie, Amplitude, Periode, Startpunkt', erkennen: r`Der Graph von $A\sin(\omega x + \varphi) + b$ soll skizziert werden.` },

  // Trigonometrische Gleichungen
  { id: 'trig-gleichung', thema: 'triggleichungen', name: r`Nach $\sin$/$\cos$/$\tan$ auflösen, Lösungsformel mit $+ k \cdot 2\pi$, nach $x$ auflösen`, erkennen: r`Eine Gleichung mit $\sin$, $\cos$ oder $\tan$, oder Nullstellen von $A\sin(\omega x + \varphi) + b$. Beim $\sin$ die zweite Lösung $\pi - z$ nicht vergessen.`, nah: ['parameter', 'skizze', 'sin-eig'] },

  // Ableitungen
  { id: 'sekante', thema: 'ableitungen', name: r`Sekantensteigung $\frac{f(x_2) - f(x_1)}{x_2 - x_1}$`, erkennen: r`Gesucht ist die mittlere Steigung oder durchschnittliche Änderung zwischen zwei Stellen.` },
  { id: 'aenderungsrate', thema: 'ableitungen', name: r`Änderungsraten deuten: $\Delta f$, $\frac{\Delta f}{\Delta x}$, $f'(x_0)$ mit Einheiten`, erkennen: r`Textaufgabe: Was bedeutet eine Differenz, eine durchschnittliche oder eine momentane Änderungsrate? Einheit = Einheit von $f$ pro Einheit von $x$.` },
  { id: 'grundregeln', thema: 'ableitungen', name: 'Potenz-, Faktor- und Summenregel', erkennen: r`Eine Summe aus Potenzen (auch Wurzeln und Brüche wie $\frac{1}{x^2}$, erst als Potenz schreiben) mit Faktoren. Kein Produkt, keine Verkettung.` },
  { id: 'tangente', thema: 'ableitungen', name: r`Tangente $t(x) = f'(x_0)(x - x_0) + f(x_0)$`, erkennen: r`Gesucht ist die Tangente an den Graphen an einer Stelle $x_0$.` },
  { id: 'kettenregel', thema: 'ableitungen', name: 'Kettenregel: äußere mal innere Ableitung', erkennen: r`Insgesamt ist es eine Funktion in einer Funktion: $(\ldots)^n$, $e^{(\ldots)}$, $\sin(\ldots)$, $\sqrt{\ldots}$, $\ln(\ldots)$.` },
  { id: 'produktregel', thema: 'ableitungen', name: r`Produktregel $(gh)' = g'h + gh'$`, erkennen: r`Insgesamt ist es ein Produkt aus zwei Teilen, die beide $x$ enthalten.` },
  { id: 'quotientenregel', thema: 'ableitungen', name: r`Quotientenregel $\left(\frac{g}{h}\right)' = \frac{g'h - gh'}{h^2}$`, erkennen: r`Insgesamt ist es ein Bruch mit $x$ im Nenner (und im Zähler). Nur eine Zahl im Zähler: lieber als Potenz schreiben.` },

  // Monotonie und Extrema
  { id: 'extrema', thema: 'kurvendiskussion', name: r`$f'(x) = 0$, dann $f''(x_0)$ prüfen`, erkennen: r`Lokale Hoch- und Tiefpunkte sind gesucht. $f''(x_0) > 0$: Tiefpunkt, $< 0$: Hochpunkt.` },
  { id: 'vzw', thema: 'kurvendiskussion', name: r`Vorzeichenwechsel von $f'$ prüfen`, erkennen: r`Extrema, wenn $f''(x_0) = 0$ ist oder $f''$ zu unhandlich wird.` },
  { id: 'global', thema: 'kurvendiskussion', name: 'Kritische Stellen und Randwerte vergleichen', erkennen: r`Globale Extrema auf einem Intervall $[a; b]$: $f$ an den Stellen mit $f' = 0$ und an den Rändern ausrechnen.` },
  { id: 'monotonie', thema: 'kurvendiskussion', name: r`Vorzeichen von $f'$ zwischen den Nullstellen von $f'$`, erkennen: r`Gefragt ist, wo $f$ steigt oder fällt.` },

  // Integralrechnung
  { id: 'flaeche', thema: 'integrale', name: 'Integral als Flächenbilanz deuten', erkennen: r`Ein Integral soll am Graphen gedeutet werden: Fläche oberhalb zählt positiv, unterhalb negativ.` },
  { id: 'stammfunktion', thema: 'integrale', name: 'Summandenweise mit Grundintegralen und Potenzregel', erkennen: r`Eine Summe aus Potenzen und Grundfunktionen, kein Produkt, keine Verkettung.` },
  { id: 'hauptsatz', thema: 'integrale', name: r`Stammfunktion bilden, dann $F(b) - F(a)$`, erkennen: r`Ein bestimmtes Integral (mit Grenzen) aus Grundintegralen, oder ein Bestand aus einer Änderungsrate.` },
  { id: 'substitution', thema: 'integrale', name: r`Substitution: $z$ = innere Funktion, $dx = \frac{dz}{z'}$`, erkennen: r`Eine Verkettung, deren innere Ableitung (bis auf einen Faktor) als Faktor danebensteht, z. B. $2x \cdot e^{x^2}$ oder $\frac{f'(x)}{f(x)}$.` },
  { id: 'partiell', thema: 'integrale', name: r`Partielle Integration: $\int u v' = uv - \int u'v$`, erkennen: r`Ein Produkt aus einer $x$-Potenz und $e^x$, $\sin$, $\cos$ (dann $u = x^n$) oder mit $\ln$ (dann $u = \ln$).` },
  { id: 'partiell-trick', thema: 'integrale', name: 'Partiell mit Trick: Faktor 1, mehrfach oder „Phönix“', erkennen: r`$\ln$ oder $\arctan$ allein (Faktor 1 ergänzen), $e^x \cdot \sin$ oder $\cos^2$ (das Integral taucht wieder auf).` },

  // Komplexe Zahlen
  { id: 'diskriminante', thema: 'komplex', name: r`Diskriminante $D = \left(\frac{p}{2}\right)^2 - q$, bei $D < 0$: $-\frac{p}{2} \pm i\sqrt{-D}$`, erkennen: r`Eine quadratische Gleichung, bei der auch komplexe Lösungen erlaubt sind oder nach der Art der Lösungen gefragt ist.`, nah: ['pq', 'subst-nullstellen', 'polynomdivision'] },

  // Differentialgleichungen
  { id: 'dgl-probe', thema: 'dgl', name: 'Probe: ableiten und in die DGL einsetzen', erkennen: r`Eine Funktion ist gegeben, man soll prüfen, ob sie die DGL löst. Nichts lösen, nur einsetzen.`, nah: ['dgl-trennung', 'dgl-exp', 'dgl-integrieren'] },
  { id: 'dgl-integrieren', thema: 'dgl', name: 'Direkt integrieren, Konstante mit dem Anfangswert', erkennen: r`Die Ableitung ist als reine Funktion von $t$ oder $x$ gegeben (z. B. $v'(t) = g$), dazu ein Startwert.`, nah: ['hauptsatz', 'stammfunktion'] },
  { id: 'dgl-exp', thema: 'dgl', name: r`Exponentialansatz: $y = c \cdot e^{-\int p(x)\,dx}$`, erkennen: r`Linear und homogen: $y' + p(x) \cdot y = 0$ ($y$ nur einfach, ohne Hochzahl). Bei konstantem $p = \alpha$: $y = ce^{-\alpha x}$.`, nah: ['substitution'] },
  { id: 'dgl-trennung', thema: 'dgl', name: 'Trennung der Variablen ($y = 0$ extra prüfen)', erkennen: r`$y' = g(x) \cdot h(y)$ als Produkt, z. B. mit $y^2$, $\sqrt{y}$ oder $y \cdot y'$: alles mit $y$ zu $dy$, alles mit $x$ zu $dx$.`, nah: ['partiell'] },
];

/** rezept-ID einer Aufgabe → Ansatz. */
export const ANSATZ_REZEPT = {
  'vl02-ablesen-rezept': 'gerade-ablesen',
  'vl02-anwendung-rezept': 'gerade-text',
  'vl02-schnittpunkt-rezept': 'schnittpunkt',
  'vl02-zeichnen': 'gerade-zeichnen',
  'vl02-zwei-punkte-rezept': 'zwei-punkte',
  'vl11-gedaempft': 'gedaempft',
  'vl03-ausklammern-rezept': 'ausklammern',
  'vl03-nullprodukt': 'nullprodukt',
  'vl03-pq-rezept': 'pq',
  'vl03-symmetrie-rezept': 'symmetrie',
  'vl04-linearfaktoren': 'linearfaktoren',
  'vl04-polynomdivision-rezept': 'polynomdivision',
  'vl04-substitution-rezept': 'subst-nullstellen',
  'vl05-log-def': 'log-def',
  'vl05-loggesetze': 'loggesetze',
  'vl05-zinseszins': 'wachstum',
  'vl06-log-defbereich': 'log-db',
  'vl06-exp-strategien': 'exp-gleichung',
  'vl06-log-strategien': 'log-gleichung',
  'vl08-bogenmass': 'bogenmass',
  'vl08-dreieck-rezept': 'dreieck',
  'vl08-sincostan': 'dreieck',
  'vl09-sin-eigenschaften': 'sin-eig',
  'vl10-allgemein': 'parameter',
  'vl10-skizze-rezept': 'skizze',
  'vl10-cos-gleichung': 'trig-gleichung',
  'vl10-gleichung-rezept': 'trig-gleichung',
  'vl10-sin-gleichung': 'trig-gleichung',
  'vl11-cos-tan-vergleich': 'trig-gleichung',
  'vl11-sekante': 'sekante',
  'vl12-aenderungsraten': 'aenderungsrate',
  'vl12-grenzkosten': 'aenderungsrate',
  'vl12-exp': 'grundregeln',
  'vl12-faktor-summe': 'grundregeln',
  'vl12-potenzregel': 'grundregeln',
  'vl12-tangentengleichung': 'tangente',
  'vl13-kettenregel': 'kettenregel',
  'vl13-verkettung': 'kettenregel',
  'vl13-produktregel': 'produktregel',
  'vl14-quotientenregel': 'quotientenregel',
  'vl15-extrema-rezept': 'extrema',
  'vl15-extrema-vzw': 'vzw',
  'vl15-global-verfahren': 'global',
  'vl15-monotonie-ableitung': 'monotonie',
  'vl16-flaechenbilanz': 'flaeche',
  'vl16-grundintegrale': 'stammfunktion',
  'vl16-potenzregel-int': 'stammfunktion',
  'vl16-stammfunktion': 'stammfunktion',
  'vl16-hauptsatz': 'hauptsatz',
  'vl17-substitutionsregel': 'substitution',
  'vl17-vorgehen': 'substitution',
  'vl18-partiell': 'partiell',
  'vl18-tricks': 'partiell-trick',
  'vl19-diskriminante': 'diskriminante',
  'vl20-exp2': 'dgl-exp',
  'vl20-trennung': 'dgl-trennung',
};

/**
 * Einzelne Aufgaben, bei denen der Ansatz nicht am Rezept hängt, z. B.
 * „erste und zweite Ableitung“: Dort zählt, mit welcher Regel man anfängt
 * („Was ist es insgesamt?“, VL 14). null = nicht im Training (gemischte
 * Aufgaben mit mehreren Teilen, die verschiedene Ansätze brauchen).
 */
export const ANSATZ_KARTE = {
  'vl14-hoehere-beispiele': 'grundregeln',
  'vl14-hoehere-produkt': 'produktregel',
  'ue07-a4a': 'kettenregel',
  'ue07-a4b': 'produktregel',
  'ue07-a4c': 'kettenregel',
  'ue07-p1a': 'kettenregel',
  'ue07-p1b': 'produktregel',
  'ue07-p1c': 'kettenregel',
  'ue07-p1e': 'kettenregel',
  'ue07-a3a': 'quotientenregel',
  'ue07-a3b': 'kettenregel',
  'ue07-a3c': 'produktregel',
  'vl19-sin-wurzel': 'substitution',
  'vl20-probe': 'dgl-probe',
  'ue10-a5': 'dgl-integrieren',
  'ue02-a1i': 'ausklammern',
  'ue02-a3': 'subst-nullstellen',
  'vl18-vermischt': null,
  'ue03-p1a': null,
  'ue09-a4abc': null,
  'ue09-a4de': null,
};
