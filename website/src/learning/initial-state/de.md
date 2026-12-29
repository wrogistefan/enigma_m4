## 1. Ziel und Vorbereitung

Nach dieser Lektion unterscheiden Sie Anfangs- und Endposition und erklären, warum die Wiederherstellung einer Nachricht die vollständige Anfangskonfiguration erfordert. Beginnen Sie mit dem [Versuch zu wiederholten Buchstaben](/de/learn/practice/repeated-letters/). Programmierkenntnisse sind nicht nötig.

Nutzen Sie die [Windows-Anwendung](/de/projects/) oder untersuchen Sie Tabellen und verborgene Antworten ohne Installation. Diese Übung enthält noch keinen interaktiven Browser-Simulator. Alle Texte sind synthetisch. Historische Enigma schützt keine heutigen Daten.

## 2. Vor dem Versuch vorhersagen

Stellen Sie sich vor, Sie verarbeiten `HELLOWORLD` ab Fensterposition AAA. Nach zehn Buchstaben zeigen die Fenster AAK. Nun möchten Sie aus der Ausgabe die Nachricht wiederherstellen. Welchen Anfang wählen Sie: das ursprüngliche AAA, das abschließende AAK oder das um einen Schritt verschobene AAB? [2](#source-2)

Notieren Sie Wahl und Begründung auf Papier. Soll die Maschine die früheren Zustände wiederholen oder am letzten Endpunkt fortfahren? Die Buchstaben der falschen Ausgaben müssen Sie nicht erraten: Geprüft wird das Verständnis des Zustands, nicht das Gedächtnis für Geheimtexte.

## 3. Drei vergleichbare Versuche

Wählen Sie M3, Reflektor B und ein leeres Steckerbrett; schalten Sie die Gruppierung aus. Von links nach rechts gelten Rotoren I–II–III, Ringe AAA und Positionen AAA. Die Anwendungsfelder verwenden **die Reihenfolge von rechts nach links**: Rotoren `III,II,I`, Ringe `0,0,0`, Positionen `A,A,A`. Aktivieren Sie das Verarbeitungsprotokoll. [2](#source-2)

1. Verarbeiten Sie `HELLOWORLD`. Notieren Sie `ILBDAAMTAZ` und die Endposition AAK, also `K,A,A` in der Anwendungsreihenfolge.
2. Geben Sie `ILBDAAMTAZ` als Eingabe einer neuen Operation ein. **Lassen Sie die Anfangspositionen auf `A,A,A`.** Die Anwendung beginnt jede unabhängige Operation am eingestellten Anfang; die angezeigten Endpositionen ersetzen dieses Feld nicht. Die Schaltfläche zum Zurücksetzen aller Einstellungen brauchen Sie nicht zu betätigen.
3. Verwenden Sie dieselbe Eingabe mit dem Anfang `K,A,A`. Damit prüfen Sie bewusst den Vorschlag, am vorherigen Ende zu beginnen.
4. Stellen Sie zuletzt `B,A,A` ein, also AAB von links nach rechts. Ändern Sie außer den Positionen nichts. Notieren Sie die drei Ergebnisse. [2](#source-2)

<details>
<summary>Die drei Startpunkte vergleichen</summary>

Jede Zeile verwendet `ILBDAAMTAZ` als Eingabe. Die Fenster stehen in der Tabelle von links nach rechts. [2](#source-2)

| Anfang | Ausgabe    |
| ------ | ---------- |
| AAA    | HELLOWORLD |
| AAK    | BRAFMCNIPN |
| AAB    | OBCIWCNHTY |

Nur der ursprüngliche Anfang stellte diese Nachricht wieder her. Prüfen Sie bei abweichenden Ergebnissen Einstellungen und Schreibrichtung, bevor Sie eine weitere Variable ändern.

</details>

## 4. Warum funktioniert das?

Bei einer festen Position ist die Verbindung wechselseitig: Ergibt H ein I, ergibt I an derselben Position H. [1](#source-1) Für eine Nachricht müssen Sie die entsprechende Zustandsfolge wiederholen, statt nach deren Ende anzufangen. Hier die ersten drei Schritte unseres Beispiels; Fenster von links nach rechts, nach der Bewegung. [2](#source-2)

| Schritt | Fenster | Erster Versuch | Wiederherstellung |
| ------- | ------- | -------------- | ----------------- |
| 1       | AAB     | H → I          | I → H             |
| 2       | AAC     | E → L          | L → E             |
| 3       | AAD     | L → B          | B → L             |

Beide Operationen beginnen bei AAA und erreichen für aufeinanderfolgende Buchstaben die gleichen Zustände. Ein Start bei AAK macht den nächsten Schritt ab AAK statt des ersten ab AAA. Rotoren und Textreihenfolge werden nicht automatisch umgekehrt. [2](#source-2)

Gleiche Fenster genügen nicht, wenn Sie Ringe, Modell, Rotortypen oder Reihenfolge, Reflektor oder Steckerbrett ändern. In dieser Lektion bleiben sie gleich. Die Ergebnisse gelten für diese Einstellungen, nicht für jede Maschinenvariante.

## 5. Die Regel auf einen neuen Anfang übertragen

Jemand ändert nur den Anfang auf **AAB von links nach rechts** (`B,A,A` in der Anwendung) und verarbeitet `HELLOWORLD`. Das Ergebnis lautet `PCDUKQQDPF`. Nennen Sie vor dem Versuch die Konfiguration, mit der Sie die Nachricht wiederherstellen. Kehren Sie zu AAA oder zum Anfang dieser neuen Operation zurück? Begründen Sie Ihre Wahl. [2](#source-2)

<details>
<summary>Die Transferaufgabe prüfen</summary>

Geben Sie `PCDUKQQDPF` mit Positionen `B,A,A` ein und lassen Sie alle übrigen Einstellungen gleich. Das Ergebnis ist `HELLOWORLD`. Ein Start bei AAA ergibt hier `LRJRVFWUUQ`. Die Regel lautet „Anfang dieser Operation wiederherstellen“, nicht „immer AAA einstellen“. [2](#source-2)

Eine vollständige Antwort nennt den neuen Anfang, erhält die übrigen Einstellungen und erklärt, dass die Buchstaben auf die entsprechenden Zustände treffen müssen. Den Text `HELLOWORLD` zu kennen reicht nicht.

</details>

## 6. Was nehmen Sie mit?

- Der Anfang dient der Wiederholung einer Operation; das Ende beschreibt ihren Zustand nach der Verarbeitung.
- Neue Operationen starten in dieser Anwendung an den eingestellten Positionen, statt automatisch am letzten Ende fortzufahren.
- Dieselbe Verarbeitung stellt den Text mit passender vollständiger Anfangskonfiguration wieder her.
- Ändern Sie jeweils eine Bedingung und nennen Sie die Reihenfolge der Einstellungen.
- Lesen Sie als Nächstes [über Rotorbewegung in der Grundlagenlektion](/de/learn/enigma/). Vergleichen Sie den Zustand vor und nach einem Tastendruck, bevor Sie sich mit dem Doppelschritt beschäftigen.

## Quellen und Grenzen

<p id="source-1">[1] Alan M. Turing, <a href="https://cryptocellar.org/turing/turchap1.pdf">Turing’s Treatise on Enigma, Chapter 1</a>, Originalseite 2, Wechselseitigkeit an derselben Position. Transkription: Ralph Erskine, Philip Marks und Frode Weierud, 1999; NARA, RG 457, Box 201, Nr. 964. Zugriff: 2026-12-29. Keine Quelle für unsere Softwareausgaben.</p>

<p id="source-2">[2] Enigma-M4-Projekt, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/service.py">process_message</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/config.py">MachineConfig</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/desktop/app.py">Anwendungsverhalten</a> und <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/tests/test_service.py">Test unabhängiger Operationen</a>. Zugriff und lokale Wiederholung: 2026-12-29. Die Beispiele beschreiben diesen Simulator, keine historischen Übermittlungsverfahren. Eine wiederhergestellte Nachricht beweist weder vollständige historische Genauigkeit noch Sicherheit der Chiffre.</p>

Mit KI-Unterstützung anhand der genannten Quellen und wiederholten Versuche erstellt. Die Dauer ist geschätzt; vergleichen Sie Ihre Vorhersagen ohne Installation mit den Tabellen.
