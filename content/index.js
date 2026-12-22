// =====================================================================
//  Inhaltsverzeichnis: Welche Einheiten gehören zu welcher Woche?
//
//  Neue Woche einpflegen:
//    1. Datei content/vlXX.js bzw. content/ueXX.js anlegen
//       Übungen: besprechung: ['JJJJ-MM-TT', ...] am Blatt; Aufgaben, die in der
//       Übung besprochen werden, bekommen teil: 'besprechung', Präsenzaufgaben
//       teil: 'praesenz', und beide eine Nummer nr: '3 a)'. Sie erscheinen
//       dann im Menüpunkt „Übung“.
//       Lösungsschritte, die eine Formel oder Regel benutzen, bekommen
//       q: Herkunft (Vorlesung und Folie bzw. „nicht auf den Folien“ mit Herleitung).
//       Besprechungsaufgaben: jeder Schritt bekommt denk: kurzer Denkanstoß
//       („Was kommt jetzt?“, ohne das Ergebnis zu verraten). Der Live-Modus
//       zeigt ihn vor dem Aufdecken (Mitdenken); ohne denk wird q gezeigt.
//       Nach der Übung: abgleich: { datum, status: 'bestaetigt' | 'abweichung' |
//       'ergaenzt', text } an der Aufgabe eintragen (aus Fotos von Musterlösung
//       und eigener Lösung, die im Chat geschickt werden).
//       Rückmeldung zu einer eigenen Lösung (Foto im Chat geschickt):
//       rueckmeldung: [{ datum: 'JJJJ-MM-TT', text }] an der Aufgabe.
//    Neue Themen (Feld thema) einem Klausurthema zuordnen: content/themen.js
//    Vorlesung durchgehen (Folien + handschriftliche Notizen): content/durchgang/
//    Neue Aufgabentypen auch im Schnelltraining ergänzen: content/methoden.js
//    2. hier importieren und in die passende Woche eintragen
//    3. node tools/check-content.mjs ausführen
//
//  Wichtig: Die id einer Karte nie nachträglich ändern. An ihr hängt
//  der gespeicherte Lernstand.
// =====================================================================
import vl01 from './vl01.js';
import vl02 from './vl02.js';
import vl03 from './vl03.js';
import vl04 from './vl04.js';
import vl05 from './vl05.js';
import vl06 from './vl06.js';
import vl07 from './vl07.js';
import vl08 from './vl08.js';
import vl09 from './vl09.js';
import vl10 from './vl10.js';
import vl11 from './vl11.js';
import vl12 from './vl12.js';
import vl13 from './vl13.js';
import vl14 from './vl14.js';
import vl15 from './vl15.js';
import vl16 from './vl16.js';
import vl17 from './vl17.js';
import vl18 from './vl18.js';
import vl19 from './vl19.js';
import vl20 from './vl20.js';
import ue01 from './ue01.js';
import ue02 from './ue02.js';
import ue03 from './ue03.js';
import ue04 from './ue04.js';
import ue05 from './ue05.js';
import ue06 from './ue06.js';
import ue07 from './ue07.js';
import ue08 from './ue08.js';
import ue09 from './ue09.js';
import ue10 from './ue10.js';

// Vorlesungszeiten für den Lernplan (Schätzung neuer Karten pro Woche).
// Annahme: Weihnachtspause 19.12. bis 3.1., letzte Vorlesungswoche Ende Januar.
// Bei Bedarf anpassen.
export const VORLESUNGSZEIT = [['2026-10-05', '2026-12-18'], ['2027-01-04', '2027-01-29']];

export const WOCHEN = [
  { nr: 1, titel: 'Grundbegriffe, Funktionen und Geraden', einheiten: [vl01, vl02, ue01] },
  { nr: 2, titel: 'Polynomfunktionen', einheiten: [vl03, vl04, ue02] },
  { nr: 3, titel: 'Exponential- und Logarithmusfunktionen', einheiten: [vl05, vl06, ue03] },
  { nr: 4, titel: 'Logarithmengleichungen, Winkel und Dreiecke', einheiten: [vl07, vl08, ue04] },
  { nr: 5, titel: 'Winkelfunktionen', einheiten: [vl09, vl10, ue05] },
  { nr: 6, titel: 'Cosinus-/Tangensgleichungen und Ableitungen', einheiten: [vl11, vl12, ue06] },
  { nr: 7, titel: 'Ketten-, Produkt- und Quotientenregel', einheiten: [vl13, vl14, ue07] },
  { nr: 8, titel: 'Extrema und Integrale', einheiten: [vl15, vl16, ue08] },
  { nr: 9, titel: 'Substitution und partielle Integration', einheiten: [vl17, vl18, ue09] },
  { nr: 10, titel: 'Komplexe Zahlen und Differentialgleichungen', einheiten: [vl19, vl20, ue10] },
];
