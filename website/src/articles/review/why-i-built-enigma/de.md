---
locale: "de"
title: "Warum ich einen Enigma-Simulator schrieb"
subtitle: "Von einer C++-Studienaufgabe um 2004–2005 zur Rückkehr mit Python nach zwanzig Jahren."
description: "Mein Enigma-Simulator begann als C++-Aufgabe. Nach zwanzig Jahren folgten Python, historische Beispiele und Tests, die ein genaueres Modell verlangten."
series: "Einen Simulator bauen · Meine Geschichte"
contents: "In diesem Artikel"
keywords:
  [Enigma-Simulator, Python lernen, C++, Kompatibilitätstests, Doppelschritt]
---

Mein erster Enigma-Simulator entstand als Aufgabe im Einführungskurs Programmierung, ungefähr 2004–2005. Ich schrieb ihn in C++ und verwendete ein öffentlich zugängliches mathematisches Modell. Die Aufgabe bestand ich. Erst als ich mehr über Enigma las und Ergebnisse prüfte, zeigte sich, wie stark das Modell vereinfacht war. [S1](#s1)

Das ist der Anfang eines Projekts, keine Geschichte über ein fertiges Produkt. Zwischen dem ersten Programm und dem heutigen Projekt lagen ungefähr zwanzig Jahre. Als ich wieder programmieren und Python lernen wollte, fiel mir sofort dieses liegen gebliebene Thema ein. [S1](#s1)

## Eine bestandene Aufgabe war kein Kompatibilitätstest

Das Programm erfüllte die Aufgabenstellung, bestand aber die Standardtests nicht, die ich später ausprobierte. Das sind unterschiedliche Kriterien: eine Übung abschließen oder das Verhalten einer bestimmten Maschine wiedergeben. Buchstaben nach einer gewählten Formel umzuwandeln reichte nicht aus. [S1](#s1)

Das genaue damalige Modell und den ersten fehlgeschlagenen Test nenne ich hier nicht. Die heutige Projekthistorie belegt sie nicht. Ich erinnere mich an die Abweichungen und daran, das Programm beiseitezulegen; eine präzisere Chronologie möchte ich nachträglich nicht erfinden. [S1](#s1)

Für Programmieranfänger ist diese Unterscheidung hilfreich. Auch eine korrekt umgesetzte Vereinfachung kann am realen Gerät vorbeigehen. Dann genügt es nicht, einen Tippfehler im Code zu suchen: Die Beschreibung des nachzubildenden Verhaltens muss überprüft werden.

## Die Rückkehr mit Python

Ungefähr zwanzig Jahre später wollte ich wieder programmieren und Python lernen. Ich kehrte zu Enigma zurück und griff damit ein Problem auf, das ich mit abweichenden Ergebnissen zurückgelassen hatte. [S1](#s1)

Der erste erhaltene Commit des heutigen Repositorys stammt vom **20. Dezember 2025**. Er enthält die Anfangsstruktur und README. Das beweist nicht, dass ich genau an diesem Tag die erste Zeile der neuen Version schrieb. Erinnerung und Repository-Aufzeichnung getrennt zu behandeln macht die Darstellung genauer. [S2](#s2)

Das Projekt gab dem Lernen einen konkreten Gegenstand: ein Bauteil beschreiben, in Python abbilden und sein Verhalten mit einem erwarteten Ergebnis vergleichen. Zur Maschine selbst führen die [Enigma-Grundlagen](/de/learn/enigma/) und der [Signalweg Schritt für Schritt](/de/learn/how-did-enigma-work-step-by-step/).

## Historische Beispiele und der Doppelschritt

Tests mit historischen Nachrichtenbeispielen brachten weitere Fehlschläge. Auf diesem Weg lernte ich das **Double-Stepping**, den Doppelschritt der mittleren Walze, kennen. Das gehört zu meiner Erinnerung; einen heute gefundenen Test erkläre ich nicht nachträglich zum genauen Augenblick der Entdeckung. [S1](#s1)

Einen konkreten Beleg für diese Arbeit kann ich nennen: Am **21. Dezember 2025** ergänzte ich den Fortschaltungscode und `test_forced_double_step`. Darin prüfe ich unter anderem die mittlere Walze an ihrer eigenen Kerbe. [S3](#s3)

Double-Stepping bedeutet nicht zwei Bewegungen der mittleren Walze während eines Tastendrucks. Sie kann bei zwei aufeinanderfolgenden Tastendrücken weiterschalten. Heute prüfe ich die genauen Positionsfolgen mit `test_successive_keypress_double_step`, statt nur festzustellen, ob sich eine Walze bewegt hat. [S4](#s4)

Die vollständige Mechanik verdient eine eigene Lektion. Hier geht es um die Konsequenz für das Programm: Verdrahtungstabellen allein beschreiben nicht die ganze Maschine; das Fortschaltungsverhalten gehört zum Modell.

## Warum ich nicht „vollkommen originalgetreu“ schreibe

Nach der ersten Double-Stepping-Implementierung prüfte ich das Projekt weiter. Im Dezember 2026 ergänzte ich genauere Regressionstests. Dabei korrigierte ich auch das Verhalten bei gleichzeitigen Kerbenstellungen benachbarter Walzen und die Behandlung beider Übertragskerben der Marinewalzen. Zu diesen Korrekturen kam ich später als zur Implementierung von 2025; ich fasse beides nicht als ein Ereignis zusammen. [S4](#s4)

Die heutige Version erscheint mir historisch genau. Dennoch möchte ich konkret sagen, welches Verhalten ich prüfe und was ich daraus nicht ableiten kann. Ich prüfe exakte Positionen und vergleiche das Verhalten mit einem unabhängigen Simulator, statt mich nur auf die Wiederherstellung eines Textes durch die Gegenoperation zu verlassen. Darin sehe ich keinen Beweis für Gleichheit mit allen erhaltenen Maschinen, Varianten und Bedienverfahren. [S4](#s4)

Ein Simulator bedeutet auch nicht, historische Chiffren gebrochen zu haben. Eine Maschine bei bekannten Einstellungen nachzubilden ist eine andere Aufgabe. Der [Artikel über das Lesen von Enigma-Funkverkehr](/de/learn/was-enigma-really-broken/) liefert den historischen Rahmen.

## Warum diese Geschichte?

Sie begann mit dem Programmierenlernen und führt dorthin zurück. Die Sprache änderte sich, Jahre vergingen, doch die Frage bleibt konkret: Entspricht das Ergebnis meines Programms dem, was ich nachbilden möchte?

Mit dieser Geschichte beginne ich „Einen Simulator bauen“. In weiteren Texten kann ich beschreiben, wie ich Walzen modelliere, Fortschaltung nachbilde und Kompatibilität prüfe. Ich beschreibe einen historischen Lehrsimulator; zum Schutz heutiger Daten schlage ich ihn nicht vor.

## Was ich aus diesem Weg mitnehme

- Die erste Version schrieb ich um 2004–2005 in C++. [S1](#s1)
- Ich lernte, eine bestandene Aufgabe von der Übereinstimmung mit einem Gerät zu unterscheiden.
- Das heutige Repository kann ich bis zum 20. Dezember 2025 zurückverfolgen. [S2](#s2)
- Ich musste Fortschaltung und Verdrahtung nachbilden.
- Ich prüfe genaue Ergebnisse und Zustände. [S4](#s4)
- Ich behalte die Grenzen meiner Testbelege im Blick.

## Quellen

<span id="s1"></span>

**S1.** Łukasz Perek, am 28. Dezember 2026 übermittelter Autorenbericht. Persönliche Erinnerungen an C++, ungefähre Daten, Pause, Python und Double-Stepping; keine Dokumentation des alten Programms.

<span id="s2"></span>

**S2.** Enigma-M4-Repository, [erster Commit](https://github.com/wrogistefan/enigma_m4/commit/016a9c0116c09d05f3167fef38430f033b9bd5ae), 20. Dezember 2025. Primärbeleg für die Repository-Geschichte.

<span id="s3"></span>

**S3.** Enigma-M4-Repository, [Fortschaltungscode und Test](https://github.com/wrogistefan/enigma_m4/commit/4baf986d41398d34aabdf1abcbd2253c0c9fe371), 21. Dezember 2025; `tests/test_machine.py`, `test_forced_double_step`.

<span id="s4"></span>

**S4.** Enigma-M4-Repository, 8. Dezember 2026: [mechanische Regressionstests](https://github.com/wrogistefan/enigma_m4/blob/240eb9c/tests/test_stepping_fidelity.py), `test_successive_keypress_double_step`, sowie [Analyse und Prüfgrenzen](https://github.com/wrogistefan/enigma_m4/blob/240eb9c/docs/engineering/ENIGMA_STEPPING_ANALYSIS.md). Quelle zum Projekt; mechanische Fachquellen stehen in der Analyse.

Repository-Quellen geprüft am 28. Dezember 2026. Erinnerungen und Git-Aufzeichnungen sind unterschiedliche Zeugnisse. Der Text wurde mit KI-Unterstützung aus dem Autorenbericht redaktionell ausgearbeitet; er ist keine wörtliche Transkription.
