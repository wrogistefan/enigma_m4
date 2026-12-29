## 1. Was werden Sie vorhersagen?

Nach dieser Lektion erkennen Sie zwei aufeinanderfolgende Tastendrücke, die den mittleren Rotor bewegen, und unterscheiden sie von zwei Bewegungen bei einem einzigen Tastendruck. Sie erklären außerdem, warum ein einfacher Zählerübertrag diese Folge nicht wiedergibt.

Beginnen Sie mit der [Lektion zum Anfangszustand](/de/learn/practice/initial-state/). Nutzen Sie die [Windows-Anwendung](/de/projects/) oder untersuchen Sie Tabellen und Antworten ohne Installation. Ein interaktiver Browser-Simulator ist noch nicht enthalten. Der Text ist synthetisch; Enigma schützt keine heutigen Daten.

Der Versuch gilt für M3 mit Rotoren I–II–III von links nach rechts. Quelle [1](#source-1) beschreibt den historischen Klinkenmechanismus; die konkreten Zustände prüfen wir anhand von Implementierung und Tests des Projekts [2](#source-2). Übertragen Sie die Übertragsbuchstaben nicht auf beliebige Rotorsätze.

## 2. Zuerst vorhersagen

Beginnen Sie bei **ADU von links nach rechts**. Notieren Sie die nächsten drei Zustände für drei Tastendrücke. Hinweis: Die ersten beiden sind ADV und AEW. Wählen Sie als dritten AEX oder BFX? Begründen Sie die Wahl vor dem Öffnen der Tabelle. [2](#source-2)

Eine einfache Zähleranalogie könnte nahelegen, dass die mittlere Stelle nach einem Übertrag zunächst unverändert bleibt. Behandeln Sie das als prüfbare Vermutung, nicht als Enigma-Regel.

## 3. Einen fortlaufenden Versuch ausführen

Wählen Sie M3, Reflektor B, ein leeres Steckerbrett und Ringe AAA. Anwendungsfelder gehen **von rechts nach links**: Rotoren `III,II,I`, Ringe `0,0,0`, Positionen `U,D,A`. Schalten Sie die Gruppierung aus und das Protokoll ein. Verarbeiten Sie `AAA` in einer Operation. Drei unabhängige Operationen mit einem einzelnen `A` würden jeweils erneut bei ADU beginnen. [2](#source-2)

<details>
<summary>Drei Schritte mit Ihrer Vorhersage vergleichen</summary>

Fenster sind von links nach rechts angegeben. „Vorher“ ist der Zustand für die Entscheidung über die nächste Bewegung. [2](#source-2)

| Tastendruck | Vorher | Nach Bewegung |
| ----------- | ------ | ------------- |
| 1           | ADU    | ADV           |
| 2           | ADV    | AEW           |
| 3           | AEW    | BFX           |

Der mittlere Rotor wechselt beim zweiten Tastendruck von D zu E und beim dritten von E zu F. Das sind aufeinanderfolgende Tastendrücke mit jeweils einer Position. Die Buchstabenausgabe lautet `EQI`; die Aufgabe betrifft vor allem die Rotorzustände. [2](#source-2)

</details>

## 4. Vom Zustand vor dem Tastendruck ausgehen

Im Versuchsmodell hat Rotor III rechts die Übertragsposition V, Rotor II in der Mitte E. Prüfen Sie diese **vor der Bewegung**, nicht nach dem Weiterschalten des ersten Rotors. Für diese Konfiguration gelten in der Implementierung folgende Regeln: [2](#source-2)

- Rechts wird bei jedem Tastendruck weitergeschaltet.
- Links wird weitergeschaltet, wenn die Mitte vorher E zeigt.
- Die Mitte wird weitergeschaltet, wenn rechts vorher V **oder** die Mitte E zeigt. Auch bei beiden Bedingungen bewegt sie sich nur einmal.

Bei ADU gilt keine Übertragsbedingung. Bei ADV steht rechts V; deshalb bewegt sich auch die Mitte: D → E. Links bleibt A, weil die Entscheidung mit der Mitte auf D getroffen wurde. Erst der nächste Tastendruck beginnt bei AEW: Die Mitte zeigt E, also bewegen sich links und Mitte, während rechts den üblichen Schritt ausführt. Das ergibt BFX. [2](#source-2)

Erklären Sie nun selbst, warum der dritte Zustand nicht AEX ist. Nennen Sie das mittlere E **vor dem dritten Tastendruck**. BFX abzuschreiben genügt nicht. Die Regeln beschreiben das Ergebnis des Mechanismus für dieses Modell, keine Zeichnung seiner Bauteile.

## 5. Neuer Anfang: zwei Bedingungen zugleich

Behalten Sie die Konfiguration, beginnen Sie aber bei **AEV von links nach rechts**, also `V,E,A` im Anwendungsfeld. Rechts steht nun V und in der Mitte E. Sagen Sie die ersten beiden Zustände nach der Bewegung voraus. Rückt die Mitte beim ersten Tastendruck eine oder zwei Positionen weiter? Prüfen Sie dies mit einer Operation auf `AA`. [2](#source-2)

<details>
<summary>Die Lösung mit geändertem Anfang prüfen</summary>

Die Folge lautet `AEV → BFW → BFX`. Beim ersten Tastendruck bewegt sich links A → B, Mitte E → F, rechts V → W. Zwei erfüllte Bedingungen bedeuten nicht zwei Bewegungen der Mitte: Das Ergebnis ist nicht BGW. Beim zweiten Tastendruck ab BFW bewegt sich nur rechts. [2](#source-2)

Eine vollständige Antwort nennt beide Zustände und erklärt, dass alle Entscheidungen vom Zustand vor der Bewegung ausgehen und jeder Rotor pro Tastendruck höchstens einmal weiterrückt. Der frühere Doppelschritt betraf zwei Tastendrücke, nicht zwei Schritte in einem.

</details>

## 6. Was nehmen Sie mit?

- Prüfen Sie Bedingungen vor jeder Bewegung.
- Der Doppelschritt der Mitte findet bei aufeinanderfolgenden Tastendrücken statt.
- Zwei Bewegungsbedingungen für die Mitte addieren sich nicht zu zwei Schritten.
- Modellieren Sie die Rotoren nicht als einfachen Zähler und nennen Sie die Reihenfolge der Fenster.
- Vergleichen Sie den [Rotorartikel](/de/learn/enigma-rotors/). Unterscheiden Sie Position und Ringeinstellung; die Ringe bleiben im Versuch unverändert.

## Quellen und Grenzen

<p id="source-1">[1] Alan M. Turing, <a href="https://cryptocellar.org/turing/turchap1.pdf">Turing’s Treatise on Enigma, Chapter 1</a>, Originalseiten 3–4, „Turnovers, Ringstellung, Window position, Rod position“. Transkription: Ralph Erskine, Philip Marks und Frode Weierud, 1999; NARA, RG 457, Box 201, Nr. 964. Zugriff: 2026-12-29. Mechanismusbeschreibung, keine Quelle unseres Geheimtextes.</p>

<p id="source-2">[2] Enigma-M4-Projekt, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/core/machine.py">EnigmaMachine.step</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/data/rotors.py">Rotordaten</a> und <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/tests/test_stepping_fidelity.py">Tests aufeinanderfolgender Tastendrücke und gleichzeitiger Übertragsbedingungen</a>. Zugriff und lokale Wiederholung: 2026-12-29. Die Tabellen zeigen synthetische Softwareversuche für die genannten Einstellungen; sie beweisen weder die Korrektheit aller Varianten noch die Sicherheit der Chiffre.</p>

Mit KI-Unterstützung anhand der genannten Quellen und wiederholten Versuche erstellt. Die Dauer ist geschätzt; Sie können auch Ihre Vorhersagen mit den Tabellen vergleichen.
