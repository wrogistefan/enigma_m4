---
locale: de
title: Wie funktionierte Enigma Schritt für Schritt?
subtitle: Verfolgen Sie einen Tastendruck durch die Maschine — von der Tastatur bis zum aufleuchtenden Buchstaben.
description: Folgen Sie einem Enigma-Tastendruck durch Steckerbrett, Walzen und Umkehrwalze. Erfahren Sie, warum sich die Verschlüsselung mit jedem Zeichen änderte.
series: "Reihe B · Wie Enigma funktionierte · 01"
contents: Auf dieser Seite
keywords:
  [
    Enigma-Maschine,
    Enigma Funktionsweise,
    Enigma Schritt für Schritt,
    Enigma Walzen,
    Steckerbrett,
    Umkehrwalze,
    Walzenfortschaltung,
  ]
---

Man drückt einen Buchstaben auf Enigmas Tastatur, und darüber leuchtet ein anderer auf. Man notiert diesen Buchstaben, drückt die nächste Taste und fährt so fort. Aus Sicht der Bedienperson erfolgte die Verschlüsselung Zeichen für Zeichen.

Im Inneren verband jeder Tastendruck eine mechanische Bewegung mit einem elektrischen Stromkreis. Die Bewegung veränderte die Walzenstellungen. Anschließend verband der Stromkreis die gedrückte Taste über die Verdrahtung mit einer Lampe. [1](#source-1)

Enigma war eine Familie von Chiffriermaschinen, die deutsche Streitkräfte im Zweiten Weltkrieg verwendeten. Eine **Chiffre** verwandelt eine lesbare Nachricht, den **Klartext**, in eine verschlüsselte Nachricht, den **Geheimtext**. Wer diese Verwandlung versteht, erkennt sowohl Enigmas Stärke als auch die Beschränkungen ihrer Bauweise. [2](#source-2)

Dieser Artikel beschreibt eine übliche militärische Dreiwalzen-Enigma mit Steckerbrett. Andere Ausführungen unterschieden sich davon. Die Marineversion M4 hatte beispielsweise eine zusätzliche vierte Walze, die beim Tippen stillstand. Diese Varianten lassen wir zunächst beiseite und verfolgen die Dreiwalzenmaschine von der Taste bis zur Lampe. [3](#source-3)

## Die wichtigsten Teile der Maschine

### Tastatur: Auswahl des Eingabezeichens

Die Tastatur hatte 26 Buchstabentasten. Durch Drücken einer Taste wählte man den zu verarbeitenden Buchstaben.

Anders als eine gewöhnliche Schreibmaschine druckte die übliche Maschine mit Lampenfeld das Ergebnis nicht aus. Ein Tastendruck betätigte eine mechanische Verbindung und einen elektrischen Schalter. Die Tastatur war deshalb mehr als ein Eingabefeld: Sie half, Bewegung und elektrische Verarbeitung aufeinander abzustimmen. [4](#source-4)

### Lampenfeld: Anzeige des Ergebnisses

Über der Tastatur befand sich ein Feld mit beleuchtbaren Buchstaben. Dieses **Lampenfeld** zeigte die Ausgabe an: Sobald sich der Stromkreis schloss, leuchtete eine Lampe.

Die Bedienperson oder eine Hilfsperson notierte den angezeigten Buchstaben. Beim Verschlüsseln wurde er Teil des Geheimtexts. Beim Entschlüsseln zeigten die Lampen den wiederhergestellten Klartext.

Die Unterscheidung zwischen Ein- und Ausgabe ist wichtig. Die gedrückte Taste bezeichnete den verarbeiteten Buchstaben, die leuchtende Lampe das Ergebnis. [5](#source-5)

### Steckerbrett: Vertauschen von Verbindungspaaren

An der Vorderseite der Militärmaschine befand sich ein Feld mit Buchsen. Kabel verbanden ausgewählte Buchstabenpaare.

Angenommen, ein Kabel verband A mit G. Eine Eingabe bei A wurde dann zur Verbindung für G umgeleitet, eine Eingabe bei G zur Verbindung für A. Ein Buchstabe ohne Steckverbindung blieb an dieser Stelle unverändert.

Das Steckerbrett wirkte auch auf das zurückkehrende Signal, bevor dieses die Lampen erreichte. Es beeinflusste somit beide Seiten des Walzenstromkreises.

Eine Verbindung zwischen A und G bedeutete nicht, dass beim Drücken von A einfach G aufleuchtete. Das Signal musste noch den Rest der Maschine durchlaufen. Das Kabel veränderte seinen Weg in diesen Stromkreis hinein und wieder hinaus. [6](#source-6)

### Walzen: verdrahtete Räder mit veränderlicher Stellung

Eine **Walze**, auch Rotor genannt, war ein Rad mit 26 elektrischen Kontakten auf jeder Seite. Innere Drähte verbanden die Kontakte der einen Seite in vertauschter Reihenfolge mit denen der anderen.

Drei Walzen lagen nebeneinander. Das Signal durchlief ihre Verdrahtung nacheinander: Der Ausgang einer Walze wurde zum Eingang der nächsten.

Durch Drehen eines Rades veränderte sich die Ausrichtung seiner Kontakte gegenüber den benachbarten Verbindungen. Die Drähte im Inneren blieben unverändert; ihre Ausrichtung änderte sich.

Man kann sich eine Schablone vorstellen, die über einer Reihe markierter Stellen gedreht wird. Die Schablone bleibt gleich, aber andere Öffnungen treffen auf andere Markierungen. Das ist ein Vergleich für die Ausrichtung, keine Beschreibung des tatsächlichen Maschinenaufbaus. [7](#source-7)

### Umkehrwalze: Rückleitung des Signals

Links vom Walzensatz befand sich die **Umkehrwalze**, auch Reflektor genannt. Ihre Kontakte waren paarweise verbunden und schickten das Signal auf einem anderen Weg durch die Walzen zurück.

Diese Anordnung verlieh der üblichen Maschine zwei wichtige Eigenschaften. Die Verschlüsselung ließ sich mit denselben Maschineneinstellungen umkehren, und kein Buchstabe konnte in sich selbst verschlüsselt werden.

Die zweite Eigenschaft galt für den gesamten Stromkreis. Eine einzelne Walze konnte eine bestimmte Verbindung unverändert lassen. Die vollständige Maschine konnte jedoch ein Klartext-A nicht in ein Geheimtext-A verwandeln. [1, ursprüngliche S. 2–3](#source-1)

## Was geschieht bei einem Tastendruck?

Wir verwenden eine nachvollziehbare Demonstration.

Wir setzen die Walzen **I, II und III von links nach rechts** ein, verwenden die übliche breite **Umkehrwalze B**, stellen alle drei Buchstabenringe auf **A** und beginnen mit **A A A** in den Fenstern. Das Steckerbrett bleibt ohne Kabel.

Dies sind bewusst einfache Demonstrationseinstellungen. Sie behaupten nichts über eine historische Nachricht oder einen tatsächlich verwendeten Kriegsschlüssel. Die folgenden Ergebnisse wurden anhand der dokumentierten Walzen- und Reflektorverdrahtung berechnet. [4, Verdrahtungstabellen](#source-4)

### 1. Die Bedienperson drückt A

Die Taste setzt den Fortschaltmechanismus in Bewegung. Beim ersten Tastendruck rückt die rechte Walze um eine Position weiter. Die Fensteranzeige ändert sich von **A A A** zu **A A B**.

Die Bewegung erfolgt, **bevor** der Stromkreis den Buchstaben verarbeitet. Das Ergebnis beruht daher auf der neuen Walzenstellung und nicht auf der Stellung vor dem Tastendruck. [8, „A Brief Description of the Enigma Machine“](#source-8)

### 2. Der Tastenschalter schließt den Stromkreis

Beim vollständigen Herunterdrücken verbindet der Schalter die Stromversorgung mit dem gewählten Eingang.

Die Maschine prüft nicht die Bedeutung von A und erkennt den Buchstaben nicht als Teil eines Wortes. Sie reagiert auf eine physische Verbindung. Buchstaben sind Beschriftungen, mit denen Menschen diesen Stromkreis bedienen und seine Ergebnisse aufzeichnen können. [4, Schaltbild](#source-4)

### 3. Das Signal erreicht das Steckerbrett

Unsere Demonstration verwendet keine Steckerkabel. Das Signal passiert deshalb die A-Verbindung ohne Vertauschung mit einem anderen Buchstaben.

Mit eingesetzten Kabeln könnte das Steckerbrett den Weg vor dem Eintritt in die Walzen umlenken. Das leere Brett erleichtert das Verständnis, ohne den Walzenmechanismus selbst wegzulassen. [6](#source-6)

### 4. Das Signal durchläuft die Walzen

Ein feststehendes Verbindungselement, die **Eintrittswalze**, führt das Signal in den Walzensatz.

Aus Sicht der Bedienperson läuft es durch die **rechte, mittlere und linke Walze**. In unserem Beispiel bedeutet das: III, dann II, dann I.

Jedes Rad leitet den Strom durch seine innere Verdrahtung zu einem Kontakt auf der anderen Seite. Die drei Räder wirken zusammen: Eine veränderte Walzenstellung verändert ihre Verbindung mit dem übrigen Satz. [7, Schaltbild](#source-7)

### 5. Die Umkehrwalze lenkt das Signal um

Das Signal erreicht die Umkehrwalze. Diese verbindet den Ankunftskontakt mit einem anderen Kontakt.

Damit erhält das Signal einen Rückweg durch den Walzensatz. Die Umkehrwalze ist eine elektrische Verbindung, kein Spiegel, der es auf genau demselben Draht zurückschickt. [7](#source-7)

### 6. Das Signal kehrt durch die Walzen zurück

Der Rückweg führt durch die **linke, mittlere und rechte Walze**.

Der Strom durchläuft die Verdrahtung in umgekehrter Richtung. Das hebt den Hinweg aber nicht einfach auf: Die Umkehrwalze hat ihn an eine andere Ausgangsverbindung für den Rückweg geleitet. [5](#source-5)

### 7. Das Signal passiert erneut das Steckerbrett

Nach dem Verlassen des Walzensatzes über die Eintrittswalze erreicht das Signal das Steckerbrett zum zweiten Mal.

Ein verbundenes Paar könnte seinen Weg erneut vertauschen. Ohne Kabel bleibt die zurückkehrende Verbindung in unserer Demonstration unverändert. Dieser zweite Durchgang wird leicht übersehen, wenn man sich die Maschine als Kette in nur einer Richtung vorstellt. [5](#source-5)

### 8. Die Lampe B leuchtet

Bei den angegebenen Einstellungen und diesem ersten Tastendruck lässt der geschlossene Stromkreis **B** aufleuchten. Die Bedienperson notiert B als Geheimtextzeichen für dieses konkrete A.

Beim Loslassen erlischt die Lampe. Die Walzen bleiben in ihren neuen Stellungen und sind für den nächsten Tastendruck bereit. Eine gehaltene Taste lässt die Maschine nicht fortlaufend weitere Buchstaben verarbeiten. [4, Schaltbild](#source-4)

Der vollständige Weg lautet:

**Tastatur → Steckerbrett → Eintrittswalze → Walzen → Umkehrwalze → Walzen → Eintrittswalze → Steckerbrett → Lampenfeld.**

## Warum sich die Verschlüsselung jedes Mal ändert

Stellen wir uns eine einfache Ersetzungschiffre vor, die A stets durch D ersetzt. Fünf aufeinanderfolgende A würden fünf D ergeben. Die Ersetzung bleibt während der gesamten Nachricht gleich.

Enigma veränderte ihre elektrische Anordnung beim Tippen. Das Ergebnis eines Buchstabens hing somit von der Position der Maschine im Ablauf ab und nicht von einem einzigen dauerhaften Ersatzalphabet. [1](#source-1)

### Der Tastendruck schaltet den Mechanismus weiter

Beim üblichen Dreiwalzenmechanismus rückte die rechte Walze bei jedem vollständigen Tastendruck weiter. Kerben und mechanische Hebel steuerten, wann sich die anderen Walzen bewegten.

Als erste Orientierung genügt: Das rechte Rad bewegt sich am häufigsten, die anderen seltener. Allerdings arbeitete der Mechanismus nicht genau wie der Kilometerzähler eines Autos.

Die mittlere Walze konnte während einer Übertragsfolge bei zwei aufeinanderfolgenden Tastendrücken weiterrücken. Das heißt **Doppelschritt**: zwei Schritte bei aufeinanderfolgenden Tastendrücken, kein Sprung um zwei Positionen bei einem einzigen Tastendruck. [9, S. 47–50](#source-9)

Diese Folge muss man noch nicht auswendig kennen. Entscheidend ist, dass die Bewegung mechanischen Regeln folgte. Sie war kein neues zufälliges Mischen nach jedem Buchstaben.

### Wiederholtes A liefert wechselnde Ergebnisse

Wir setzen die Demonstration ohne Zurücksetzen fort:

| Tastendruck | Klartext | Geheimtext |
| ----------- | -------- | ---------- |
| 1           | A        | B          |
| 2           | A        | D          |
| 3           | A        | Z          |
| 4           | A        | G          |
| 5           | A        | O          |

**AAAAA → BDZGO**

Die Eingabe bleibt gleich, aber die Walzenstellungen rücken weiter. Jedes Ergebnis gehört zu seinem jeweiligen Tastendruck.

Das bedeutet **nicht**, dass jeder wiederholte Klartextbuchstabe einen anderen Geheimtextbuchstaben ergeben muss. Ausgabebuchstaben können wiederkehren. Entscheidend ist, dass Enigma keiner festen Regel wie „A wird immer B“ folgte.

Die Bewegung machte die Maschine auch nicht unvorhersehbar für jemanden, der ihre vollständige Anfangskonfiguration kannte. Das Wiederherstellen dieser Konfiguration und derselben Eingabe erzeugte wieder dieselbe Folge. [4, Verdrahtungstabellen; berechnete Demonstration](#source-4)

### Warum dieselbe Maschine entschlüsseln konnte

Der rückführende Stromkreis machte Enigma **reziprok**, also umkehrbar: Bei einer bestimmten Walzenstellung verwandelte eine Verbindung, die A in B umsetzte, auch B in A.

Setzt man unsere Demonstration auf die ursprünglichen Einstellungen zurück und gibt **BDZGO** ein, erhält man **AAAAA**.

Das Zurücksetzen ist unverzichtbar. Ein B unmittelbar nach dem Verschlüsseln des ersten A würde die Maschine erneut weiterschalten. Zum Umkehren einer Nachricht musste die empfangende Maschine die Stellungsfolge der sendenden Maschine nachbilden. [1, ursprüngliche S. 2–4](#source-1)

## Warum Enigma so schwer zu brechen war

Die Schwierigkeit entstand durch wechselnde Ersetzungen in Verbindung mit mehreren veränderlichen Einstellungen.

### Viele mögliche Anfangskonfigurationen

Die Bedienperson konnte Walzen auswählen und anordnen, ihre Buchstabenringe einstellen, die anfänglichen Fensterstellungen wählen und Steckerpaare verbinden.

Drei Fenster mit jeweils 26 möglichen Positionen ergeben **17.576 mögliche Fensteranzeigen**. Das zählt mögliche Anzeigen und behauptet nicht, dass der Fortschaltmechanismus vor einer Wiederholung jede davon durchlief.

Das Steckerbrett fügte besonders viele Möglichkeiten hinzu. Bei genau zehn verbundenen Paaren gibt es ungefähr **150 Billionen mögliche Paarungen**. Diese Zahl betrifft allein das Steckerbrett unter dieser Voraussetzung; sie ist keine allgemeingültige Gesamtzahl für sämtliche Enigma-Modelle oder Verfahren. [10, Steckerkombinationen und Walzeneinstellungen](#source-10)

Die große Zahl von Einstellungen erschwerte ein einfaches Durchprobieren. Sie bewies nicht, dass jeder denkbare Angriff alle einzeln prüfen musste.

### Die sichtbaren Buchstaben waren nicht die gesamte Einstellung

Der Buchstabenring ließ sich gegenüber dem verdrahteten Walzenkern verstellen. Diese **Ringstellung** unterschied sich vom Drehen der vollständigen Walze auf einen gewählten Fensterbuchstaben.

Ein Foto mit drei Fensterbuchstaben hätte daher nicht alles verraten, was zur Nachbildung des Maschinenbetriebs nötig war. Walzentypen, Reihenfolge, Ringstellungen und Steckerverbindungen waren ebenfalls wichtig. [5, „The Ring Setting“](#source-5)

### Einstellungen gehörten zu Betriebsverfahren

Schlüsselunterlagen von Heer und Luftwaffe schrieben Einstellungen für bestimmte Netze und Daten vor. Nachrichtenverfahren legten außerdem die Walzenstellungen für einzelne Nachrichten fest.

Diese Verfahren änderten sich und unterschieden sich zwischen den Teilstreitkräften. Es wäre deshalb irreführend, von einem universellen Enigma-Passwort zu sprechen, das alle deutschen Bedienpersonen einen ganzen Tag lang verwendeten.

Die empfangende Seite benötigte die passenden gemeinsamen Einstellungen und das richtige Nachrichtenverfahren. Der bloße Zugang zu einer Enigma genügte nicht. [11](#source-11)

### Wechselnde Ersetzungen erschwerten die Auswertung

Bei einer festen Ersetzung erhöht derselbe Klartextbuchstabe immer die Häufigkeit eines bestimmten Geheimtextbuchstabens. Enigma verteilte wiederholte Klartextbuchstaben auf wechselnde Ausgaben.

Wer den Geheimtext untersuchte, konnte nicht einfach eine Ersetzungstabelle erstellen und sie unverändert vom Anfang bis zum Ende anwenden.

Komplexität bedeutete dennoch keine Unangreifbarkeit. Der Aufbau schrieb Regeln vor, und Betriebsverfahren konnten Schwächen mit sich bringen. Dass der Reflektor die Verschlüsselung eines Buchstabens in sich selbst ausschloss, war eine Beschränkung, keine zusätzliche Freiheit. [7, konstruktive Schwächen](#source-7)

Der begleitende Artikel [„Wurde Enigma wirklich gebrochen?“](/de/learn/was-enigma-really-broken/) erklärt, warum das Verständnis einer Maschine und der dauerhafte Zugang zu ihren Nachrichten unterschiedliche Leistungen waren. Ergänzend gibt es die [Enigma-Grundlagenlektion](/de/learn/enigma/).

## Das Wichtigste

- Enigma verband einen elektrischen Stromkreis mit einem mechanischen Fortschaltmechanismus.
- Die Walzen bewegten sich, bevor der Stromkreis das Ergebnis eines Tastendrucks erzeugte.
- Das Steckerbrett vertauschte ausgewählte Verbindungspaare auf dem Hin- und Rückweg.
- Das Signal lief durch die Walzen zur Umkehrwalze und durch die Walzen zurück.
- Bei der hier beschriebenen üblichen Maschine konnte kein Buchstabe in sich selbst verschlüsselt werden.
- Wechselnde Walzenstellungen verhinderten eine einzige feste Ersetzung für die gesamte Nachricht; einzelne Geheimtextbuchstaben konnten trotzdem wiederkehren.
- Zum Entschlüsseln waren die passende Konfiguration und Anfangsstellung nötig, um die Folge der sendenden Seite nachzubilden.

## Wie geht es weiter?

Wir haben den gesamten Weg von der Taste bis zur Lampe verfolgt. Als Nächstes untersucht **„Walzen: Das Herz der Enigma“** eine einzelne Walze genauer: ihre Verdrahtung, ihren Buchstabenring und die beim Drehen wechselnden Verbindungen.

## Häufige Fragen

### Bewegten sich die Walzen vor oder nach der Verschlüsselung?

Sie rückten weiter, bevor der Stromkreis den Ausgabebuchstaben erzeugte. Der erste Tastendruck unserer Demonstration verwendet deshalb AAB, obwohl anfangs AAA angezeigt wurde. [8](#source-8)

### Ergab ein wiederholter Buchstabe immer etwas anderes?

Nein. Der Mechanismus veränderte die Ersetzung beim Tippen, doch Ausgabebuchstaben konnten wiederkehren. Die fünf unterschiedlichen Ergebnisse bei AAAAA → BDZGO zeigen eine bestimmte Anfangskonfiguration. [4](#source-4)

### Warum durchlief das Signal das Steckerbrett zweimal?

Das Steckerbrett verband Tastatur- und Lampenstromkreise mit dem Walzensatz. Das Signal passierte es auf dem Weg zu den Walzen und erneut nach seiner Rückkehr. [6](#source-6)

### Konnte dieselbe Maschine eine Nachricht entschlüsseln?

Ja, mit der passenden Konfiguration und Anfangsstellung. Nach dem Zurücksetzen ergibt BDZGO in unserer Demonstration AAAAA. Ein Fortsetzen ab der Endstellung der Verschlüsselung würde diese Folge nicht nachbilden. [1](#source-1)

## Literatur und Quellen

### Primärquellen

<span id="source-1"></span>

1. Alan M. Turing. _Turing’s Treatise on Enigma_, Kapitel 1, ursprüngliche S. 1–4. Manuskript aus der Kriegszeit; herausgegeben von Ralph Erskine, Philip Marks und Frode Weierud, 1999. NARA, RG 457, NSA Historical Collection, Box 201, Nr. 964. [Transkription](https://cryptocellar.org/turing/turchap1.pdf).

### Wissenschaftliche und staatliche Veröffentlichungen

<span id="source-9"></span> 9. David H. Hamer. „Enigma: Actions Involved in the ‘Double Stepping’ of the Middle Rotor“. _Cryptologia_ 21(1), 1997, S. 47–50. DOI: 10.1080/0161-119791885779. [Autorenfassung](https://doranchak.github.io/intelligenia.org/downloads/rotors1.pdf).

<span id="source-10"></span> 10. A. Ray Miller. _The Cryptographic Mathematics of Enigma_. Überarbeitete Ausgabe, 2019. NSA, Center for Cryptologic History. Abschnitte über Steckerkombinationen und Walzeneinstellungen. [Staatliche Ausgabe](https://www.govinfo.gov/content/pkg/GOVPUB-D-PURL-gpo252341/pdf/GOVPUB-D-PURL-gpo252341.pdf).

### Institutionen und technische Fachstudien

<span id="source-2"></span> 2. National Museums Scotland. [„The Role of the Enigma Encoding Machine in World War 2“](https://www.nms.ac.uk/discover-catalogue/the-role-of-the-enigma-encoding-machine-in-world-war-2).

<span id="source-3"></span> 3. Crypto Museum. [„Enigma M4“](https://www.cryptomuseum.com/crypto/enigma/m4/index.htm).

<span id="source-4"></span> 4. Dirk Rijmenants. [„Technical Details of the Enigma Machine“](https://www.ciphermachinesandcryptology.com/en/enigmatech.htm). Schaltbild, Verdrahtungstabellen und Walzenaufbau.

<span id="source-5"></span> 5. Tony Sale. [„The Components of the Enigma Machine“](https://codesandciphers.org.uk/enigma/enigma2.htm). Stromkreis und Ringstellung.

<span id="source-6"></span> 6. Tony Sale. [„The Plug Board“](https://codesandciphers.org.uk/enigma/plugbd.htm).

<span id="source-7"></span> 7. Crypto Museum. [„Enigma Explained“](https://www.cryptomuseum.com/crypto/enigma/working.htm). Stromkreis, Verdrahtung und konstruktive Beschränkungen.

<span id="source-8"></span> 8. Frank Carter. [„The Turing Bombe“](https://museum.cs.auckland.ac.nz/rutherfordjournal/article030108.html). _The Rutherford Journal_, Band 3, 2010. Abschnitt „A Brief Description of the Enigma Machine“.

<span id="source-11"></span> 11. Dirk Rijmenants. [„Enigma Message Procedures“](https://www.ciphermachinesandcryptology.com/en/enigmaproc.htm).

Onlinequellen abgerufen am 10. Dezember 2026. Undatierte Seiten werden durch Autor oder Institution und Titel bezeichnet; ein Veröffentlichungsdatum wird nicht unterstellt.
