---
locale: "de"
title: "Walzen: das Herz der Enigma"
subtitle: "Was sich bewegte, was unverändert blieb und warum ein Fensterbuchstabe nicht die ganze Einstellung beschrieb."
description: "Enigma-Walzen verstehen: Verdrahtung, Stellung, Ringstellung und Kerbe. Mit dem Unterschied zwischen beweglichen Walzen und der Zusatzwalze der M4."
series: "Reihe B · Wie Enigma funktionierte · Walzen"
contents: "In diesem Artikel"
keywords: [Enigma-Walzen, Ringstellung, Walzenstellung, Enigma M3, Enigma M4]
---

Bei einem Tastendruck ändert sich mindestens ein Buchstabe in den Enigma-Fenstern. Die sichtbaren Zeichen beschreiben aber nur die Lage der beschrifteten Ringe im Gehäuse. Innen liegen verdrahtete Walzenkörper, deren Beziehung zu den Ringen sich gesondert einstellen lässt. [S1, S. 3–5](#s1)

Der [vorige Artikel](/de/learn/how-did-enigma-work-step-by-step/) folgte dem gesamten Stromweg. Hier unterscheiden wir Walzentyp, Reihenfolge, Fensterstellung und Ringstellung. Gemeint sind militärische Maschinen mit drei fortgeschalteten Walzen sowie M4, nicht sämtliche Enigma-Varianten.

## Mechanik und Elektrik in einer Walze

Die hier betrachteten beweglichen Walzen haben rechts 26 federnde und links 26 flache Kontakte. Jeder Kontakt einer Seite ist innen mit genau einem der anderen Seite verbunden. Über diese Kontakte bilden benachbarte Teile einen Stromkreis. [S1, S. 2–3](#s1); [S2, „The Rotors“](#s2)

Die Verdrahtung ist eine **Permutation**: Jede der 26 Ausgangspositionen kommt genau einmal vor. Das beschreibt Verbindungen, keinen Computer innerhalb der Maschine. Strom fließt durch wirkliche Drähte; ein Simulator bildet dieselben Beziehungen als Daten und Programmoperationen ab. [S1, S. 2–3](#s1)

Beim normalen Drehen werden keine Drähte umgesteckt. Der ganze Walzenkörper dreht sich; dadurch liegen andere Kontakte gegenüber bestimmten Positionen der Nachbarteile. Das feste Netz verändert seine Orientierung in der Maschine, nicht seine inneren Verbindungen. [S1, S. 3–5](#s1)

<div data-review-media="rotor-photo"></div>

## Typ, Reihenfolge und Buchstabe

**I, II und III** bezeichnen unterschiedliche Walzentypen. **A** im Fenster bezeichnet eine Stellung, keinen Typ. Walze III kann auf A stehen und an verschiedenen Stellen des Satzes eingesetzt werden. Das sind getrennte Entscheidungen. [S2, „The Rotors“, „Rotor Wiring Tables“](#s2)

Eine Reihenfolge braucht eine angegebene Leserichtung. Wir sprechen von **rechts, Mitte und links**, aus Sicht des Bedieners. Eine Liste von links nach rechts sieht umgekehrt aus wie die Beschreibung desselben Satzes von rechts nach links. Unser Simulator beschriftet die Eingabereihenfolge; diese Beschriftung ist beim Vergleich zu beachten.

Die Listenrichtung ist vom Stromweg zu unterscheiden. Zum Reflektor geht das Signal rechts nach links durch die Walzen, zurück links nach rechts. Eine Namensliste beschreibt nicht bereits beide Durchgänge. [S1, S. 2–3](#s1); [S2, „Wiring Diagram“](#s2)

<div data-review-media="alphabet-rings"></div>

## Was eine Drehung verändert

Als geometrische Lernhilfe kann man sich eine feste Bezugsskala neben einem drehenden Körper vorstellen. Ein Schritt bringt andere Punkte vor dieselben Skalenpositionen. Das ist eine Analogie, kein zusätzliches Enigma-Bauteil.

Bei einer realen Walze sind beide Enden des Weges wichtig: der Eintritt in den Körper und die Lage des Austritts gegenüber dem nächsten Teil. Nur den Eingang gedanklich zu verschieben vernachlässigt die zweite Seite. Ein Draht verbindet dieselben zwei Kontakte, aber beide stehen unter einem anderen Winkel. [S1, S. 3–5](#s1); [S2, „Rotor Encryption Process“](#s2)

Eine Verdrahtungstabelle liefert deshalb nicht unmittelbar das Ergebnis einer Tastatureingabe für jeden Maschinenzustand. Sie beschreibt ein Bauteil in einer Bezugsstellung. Stellung, Ring, Nachbarteile und Rückweg gehören zur vollständigen Beschreibung. [S2, „Rotor Wiring Tables“](#s2)

<div data-review-media="rotation"></div>

## Fensterstellung und Ringstellung

Die **Fensterstellung** ist die sichtbare Markierung. Die **Ringstellung** beschreibt den beschrifteten Ring relativ zum verdrahteten Körper. Wird der Ring verstellt und die ganze Walze anschließend wieder auf denselben Fensterbuchstaben gedreht, kann die Orientierung des Körpers trotzdem eine andere sein. [S1, S. 3–5](#s1)

Das Drehen während des Betriebs verändert die aktuelle Walzenposition. Das Verstellen des Rings ist eine andere Konfigurationshandlung. Keine der beiden verändert die Drähte. Eine Ringverstellung als Neuverdrahtung zu verstehen wäre falsch. [S1, S. 3–5](#s1); [S2, „The Rotors“](#s2)

Historische Beschriftungen verwendeten Buchstaben oder Zahlen. Dieser Simulator zählt Ringe ab null: **0 entspricht A**, 1 entspricht B. Das ist eine Projektkonvention, kein allgemeines historisches Formular. Beim Quellenvergleich ist zu prüfen, ob die erste Position A, 01 oder 0 heißt. [S2, „The Rotors“](#s2)

<div data-review-media="ring"></div>

## Kerbe und Fortschaltung

Der beschriftete Ring trägt eine Kerbe für den Fortschaltmechanismus. Bei diesen militärischen Walzen sind Ringbeschriftung und Kerbe verbunden; dies gilt nicht automatisch für jede Enigma-Konstruktion. Die Ringstellung verändert ihre Beziehung zum Körper. Sie verschiebt beim selben Walzentyp nicht einfach den angezeigten Fortschaltbuchstaben. Turing unterscheidet ausdrücklich Fenster- und Körperposition. [S1, S. 3–5](#s1); [S2, „The Rotors“](#s2)

Der Klinkenmechanismus ist kein idealer Zähler, bei dem jede Walze auf einen vollständigen Umlauf ihrer rechten Nachbarin wartet. Die mittlere Walze kann bei zwei aufeinanderfolgenden Tastendrücken weiterschalten: der **Doppelschritt**. Hier dient der Hinweis dazu, die Zähleranalogie zu begrenzen. Der vollständige Ablauf verdient eine eigene Lektion. [S1, S. 3–4, Stellungsbeispiele](#s1)

## Der Rückweg des Signals

Nach dem Reflektor durchläuft das Signal dieselben Walzen in umgekehrter Richtung. Dafür werden ihre Verbindungen rückwärts verfolgt. Die Vorwärtstabelle ein zweites Mal anzuwenden würde die falsche Richtung beschreiben. Im Programm entspricht der Rückweg der inversen Zuordnung. [S1, S. 2–3](#s1); [S2, „Wiring Diagram“](#s2)

Walze und Reflektor sind verschiedene Teile. Eine Walze hat genau einen Ausgang pro Eingang, muss aber in ihrer gerichteten Tabelle nicht A mit E und E mit A paaren. Der Reflektor verbindet seine Kontakte paarweise. Die Gegenseitigkeit der gesamten Maschine ergibt sich aus dem vollständigen Stromkreis, nicht aus einer angenommenen Paarbildung jeder Einzelwalze. [S1, S. 2–3](#s1); [S2, „The Reflector“](#s2)

## Die vierte Walze der M4

M4 kombiniert drei fortgeschaltete Walzen mit einer dünnen griechischen Zusatzwalze **Beta** oder **Gamma** neben einem dünnen Reflektor. Die Zusatzwalze wird von Hand eingestellt und beim Schreiben nicht durch den Tastenmechanismus weitergedreht. Vier Walzen bedeuten hier nicht vier automatisch fortgeschaltete Räder. [S2, „The Rotors“, „The Stepping Mechanism“](#s2)

Unbeweglich bedeutet nicht elektrisch ausgeschlossen: Das Signal durchläuft dieses Teil in beiden Richtungen. „Walze“ benennt ein Bauteil, „beim Schreiben fortgeschaltet“ dessen Rolle im konkreten Modell. Zum vollständigen Vergleich von M3 und M4 gehören auch Reflektoren und Verfahren. [S2, „The Reflector“](#s2)

<div data-review-media="m4-windows"></div>

## Eine Beobachtungsübung

Verwenden Sie den Desktop-Simulator und synthetischen Text wie `AAAAA`. Notieren Sie Modell, Walzentypen und Reihenfolge, Anfangsstellungen, Ringe, Reflektor und Steckerverbindungen. Beachten Sie die beschriftete Reihenfolge. Die [Grundlagenlektion](/de/learn/enigma/) liefert Hintergrund.

Wiederholen Sie eine Operation zweimal von denselben Anfangseinstellungen. Ändern Sie danach nur einen Ring und beginnen Sie erneut. Vergleichen Sie Ausgabe und Endstellungen. Ein veränderter Parameter hilft, seine Rolle zu beobachten; das Ergebnis ersetzt keine Erklärung des Mechanismus. Nicht jeder einzelne Ausgabebuchstabe muss sich unterscheiden.

Endstellungen sind kein vollständiges Protokoll der Zwischenschritte. Die Desktop-Anwendung bietet eine eigene Schrittanzeige. Unabhängige Operationen beginnen in diesem Projekt frisch aus den gewählten Anfangseinstellungen; erneutes Verarbeiten setzt nicht automatisch die vorige Nachricht fort. Das beschreibt unsere Oberfläche, nicht sämtliche historischen Bedienverfahren.

## Das Wichtigste

- Die Verdrahtung bleibt fest, ihre Orientierung ändert sich.
- Typ, Reihenfolge, Fenster- und Ringstellung sind getrennte Angaben.
- Die Ringstellung verbindet beschrifteten Ring und Körper.
- Klinkenfortschaltung ist kein idealer Zähler.
- Auf dem Rückweg werden die Verbindungen umgekehrt durchlaufen.
- M4s vierte Walze bleibt im Stromkreis, ohne beim Schreiben fortzuschalten. [S1](#s1); [S2](#s2)

## Häufige Fragen

### Verändert Drehen die Verdrahtung?

Nein, nur deren Orientierung gegenüber den Nachbarkontakten. [S1, S. 3–5](#s1)

### Sind Fenster A und Ring A dasselbe?

Nein. Das eine beschreibt die sichtbare Stellung, das andere Ring und Körper zueinander. Beide Angaben werden gebraucht. [S1, S. 3–5](#s1)

### Schalten alle vier M4-Walzen beim Schreiben weiter?

Nein. Drei werden fortgeschaltet; die griechische Walze behält ihre manuelle Einstellung. [S2, „The Stepping Mechanism“](#s2)

### Liefert eine Walzentabelle das Ergebnis der ganzen Maschine?

Nein. Sie beschreibt nur ein Bauteil in einer Bezugsstellung, nicht den gesamten Stromkreis samt Rückweg. [S1, S. 2–3](#s1); [S2, „Rotor Wiring Tables“](#s2)

## Weiterlesen

[Die Geschichte der Enigma-Entzifferung](/de/learn/was-enigma-really-broken/) bietet den historischen Zusammenhang für die beschriebenen Bauteile.

## Quellen

<span id="s1"></span>

**S1.** Alan M. Turing, _Turing’s Treatise on Enigma_, Kapitel 1, ursprüngliche S. 2–5. Kriegsmanuskript; herausgegeben von Ralph Erskine, Philip Marks und Frode Weierud, 1999. NARA, RG 457, NSA Historical Collection, Box 201, Nr. 964. [Transkription](https://cryptocellar.org/turing/turchap1.pdf). Verwendet wurden Gerätebeschreibung und Mechanik, keine Angriffsverfahren.

<span id="s2"></span>

**S2.** Dirk Rijmenants, _Technical Details of the Enigma Machine_. Veröffentlichungsdatum nicht angegeben. Abschnitte „The Rotors“, „Rotor Wiring Tables“, „Rotor Encryption Process“, „The Reflector“, „The Stepping Mechanism“. [Darstellung des Autors](https://www.ciphermachinesandcryptology.com/en/enigmatech.htm). Moderne technische Erklärung, kein Kriegsdokument.

Onlinequellen geprüft am 28. Dezember 2026. Der Geltungsbereich umfasst die genannten militärischen Modelle. Die Übung ist eine moderne Veranschaulichung, keine Rekonstruktion militärischer Funkverfahren. Enigma dient hier historischem Lernen, nicht heutiger Datensicherheit.
