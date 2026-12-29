## 1. Was untersuchen Sie?

Nach dieser Lektion können Sie erklären, warum der Eingabebuchstabe allein das Ergebnis nicht bestimmt. Sie unterscheiden fünf aufeinanderfolgende Buchstaben einer Nachricht von fünf getrennten Operationen mit demselben Anfangszustand.

Hilfreich sind die Kenntnisse über Tastatur, Lampen und Rotoren aus der [Grundlagenlektion](/de/learn/enigma/). Nutzen Sie die [Windows-Anwendung](/de/projects/) oder verfolgen Sie den Versuch anhand der Tabelle. Diese Seite enthält noch keinen interaktiven Browser-Simulator. Alle Beispielnachrichten sind synthetisch. Historische Enigma schützt keine heutigen Daten.

## 2. Zuerst vorhersagen

Stellen Sie sich vor, Sie verarbeiten `AAAAA` in einer Operation. Erwarten Sie fünf gleiche Ausgabebuchstaben? Notieren Sie Ihre Vorhersage und eine kurze Begründung auf Papier, bevor Sie den Versuch starten.

Überlegen Sie dann einen zweiten Fall: Sie verarbeiten fünfmal ein einzelnes `A`, immer mit denselben Anfangseinstellungen. Was müsste gleich bleiben? Den konkreten Ausgabebuchstaben müssen Sie noch nicht kennen.

## 3. Einen reproduzierbaren Versuch einrichten

Wählen Sie M3, Reflektor B und ein leeres Steckerbrett. Von links nach rechts gelten die Rotoren I–II–III, Fenster AAA und Ringe AAA. Die Felder dieser Anwendung verwenden jedoch die Reihenfolge **von rechts nach links**: Rotoren `III,II,I`, Positionen `A,A,A`, Ringe `0,0,0` (0 bedeutet A). Schalten Sie die Gruppierung aus und das Verarbeitungsprotokoll ein. Lassen Sie alle übrigen Einstellungen zwischen den Versuchen unverändert. [2](#source-2)

1. Geben Sie `AAAAA` ein und starten Sie eine Operation.
2. Vergleichen Sie Ausgabe und Protokoll mit der Tabelle. Bei Abweichungen prüfen Sie zuerst Rotorreihenfolge, Modell und Einstellungen.
3. Ersetzen Sie die Nachricht durch ein einzelnes `A` und starten Sie fünf getrennte Operationen. In diesem Projekt beginnt jede an den konfigurierten Anfangspositionen; das Ausgabefeld wird ersetzt. Notieren Sie deshalb jedes Ergebnis getrennt. [2](#source-2)

<details>
<summary>Beide Ergebnisse prüfen</summary>

Eine Operation: `AAAAA → BDZGO`. Fünf unabhängige Operationen: jedes Mal `A → B`. Nebeneinander notiert ergeben die getrennten Ergebnisse `BBBBB`. Verglichen werden zwei Arten, den Simulator auszuführen, keine zwei historischen Verfahren zur Nachrichtenübermittlung. [2](#source-2)

</details>

## 4. Das Protokoll lesen

Die Tabelle zeigt die Fenster **von links nach rechts**, beim Blick auf die Maschine. Ringeinstellungen und interne Verdrahtung bleiben unverändert. Dies ist ein Simulatorbeispiel, keine historische Nachricht. [2](#source-2)

| Schritt | Vorher | Nach Bewegung | Eingabe | Ausgabe |
| ------- | ------ | ------------- | ------- | ------- |
| 1       | AAA    | AAB           | A       | B       |
| 2       | AAB    | AAC           | A       | D       |
| 3       | AAC    | AAD           | A       | Z       |
| 4       | AAD    | AAE           | A       | G       |
| 5       | AAE    | AAF           | A       | O       |

Bei der historischen Maschine erfolgte die Bewegung vor dem elektrischen Ergebnis. [1](#source-1) In unserem Beispiel wird das erste `A` daher bei AAB verarbeitet, das zweite bei AAC. Die Rotorposition ändert sich, die internen Drähte nicht. In diesen fünf Schritten bewegt sich nur der rechte Rotor. Daraus folgt nicht, dass die anderen niemals bewegt werden. [2](#source-2)

Erklären Sie den Unterschied zwischen den Versuchen in einem Satz mit **„Anfangszustand“** und **„nächster Schritt“**. Das bloße Abschreiben von `BDZGO` erklärt das Ergebnis nicht.

## 5. Eine Bedingung ändern

Lassen Sie Rotoren, Ringe, Reflektor und Steckerbrett unverändert. Beginnen Sie mit **AAB von links nach rechts** — im Anwendungsfeld also **`B,A,A` von rechts nach links**. Verarbeiten Sie wieder `AAAAA` in einer Operation. Sagen Sie vorher den ersten Ausgabebuchstaben voraus und begründen Sie ihn anhand der Tabelle. [2](#source-2)

<details>
<summary>Begründung mit der Antwort vergleichen</summary>

Der erste Buchstabe ist `D`: Nach der ersten Bewegung zeigen die Fenster AAC, den Zustand der zweiten Tabellenzeile. Die gesamte Ausgabe lautet `DZGOW`. Das abschließende `W` lässt sich nicht aus den fünf gezeigten Zeilen ablesen; dafür braucht es einen weiteren Versuch oder Protokollschritt. [2](#source-2)

Eine vollständige Antwort nennt den Zustand nach der Bewegung und erklärt die Übereinstimmung mit der zweiten Zeile. Wenn Sie geraten haben, betrachten Sie nochmals den Unterschied zwischen Anfangsposition und Position beim Aufleuchten der Lampe.

</details>

## 6. Was nehmen Sie mit?

- Das Ergebnis hängt von Eingabe und Maschinenzustand ab, nicht nur vom Buchstaben.
- Eine Nachricht durchläuft mehrere Zustände; eine unabhängige Operation dieses Projekts beginnt an der eingestellten Anfangsposition.
- Ein anderer Zustand garantiert nicht bei jedem Schritt einen anderen Ausgabebuchstaben. Bei 30 Eingaben `A` erscheint unter anderem an den Ausgabepositionen 1 und 13 ein `B`. [2](#source-2)
- Die Richtung der Einstellungen muss klar sein: Tabelle und Anwendungsfelder verwenden entgegengesetzte Reihenfolgen.
- Lesen Sie als Nächstes [über die Rotoren](/de/learn/enigma-rotors/). Unterscheiden Sie die Drehung eines ganzen Rotors von seiner Ringeinstellung; ändern Sie nicht beides im selben Versuch.

## Quellen und Grenzen

<p id="source-1">[1] Alan M. Turing, <a href="https://cryptocellar.org/turing/turchap1.pdf">Turing’s Treatise on Enigma, Chapter 1</a>, „A description of the machine“, Originalseite 1. Transkription: Ralph Erskine, Philip Marks und Frode Weierud, 1999; NARA, RG 457, Box 201, Nr. 964. Zugriff: 2026-12-29. Quelle für die Bewegung vor dem elektrischen Ergebnis, nicht für die Softwareversuche.</p>

<p id="source-2">[2] Enigma-M4-Projekt, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/service.py">process_message</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/tests/test_service.py">Test von Basisvektor und Protokoll</a> und <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/docs/USER_MANUAL.md">Handbuch</a>. Zugriff und lokale Wiederholung: 2026-12-29. Die Ergebnisse gelten für die genannten Einstellungen; sie beweisen weder die Korrektheit aller Varianten noch die Sicherheit der Chiffre.</p>

Mit KI-Unterstützung anhand der genannten Quellen und wiederholten Versuche erstellt. Die Dauer ist geschätzt. Ohne Installation können Sie Ihre Vorhersagen mit Tabelle und Antworten vergleichen.
