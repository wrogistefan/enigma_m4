import type { EnigmaLesson } from "./types";

export default {
  title: "Enigma: vom Tastendruck zum Geheimtext",
  subtitle:
    "Eine kurze Geschichte, der Signalweg und das mechanische Detail, an dem eine Zählwerksimulation scheitert.",
  entry: "Lesen: So funktioniert Enigma",
  meta: "Grundlagen · etwa 15 Minuten · keine Programmierkenntnisse nötig",
  contents: "Auf dieser Seite",
  goalsTitle: "Nach der Lektüre kannst du…",
  goals: [
    "Den Signalweg durch M3 verfolgen und die Ergänzung der M4 erklären.",
    "Walzenlage, Anfangspositionen und Ringstellung unterscheiden.",
    "Den Doppelschritt vorhersagen und erklären, warum Umkehrbarkeit allein keinen Simulator bestätigt.",
  ],
  headings: {
    history: "01 / Eine Maschine mit Geschichte",
    signal: "02 / Was ein Tastendruck bewirkt",
    settings: "03 / Leicht verwechselbare Einstellungen",
    mathematics: "04 / Mathematik braucht einen Zustand",
    stepping: "05 / Warum die Walzen kein Zählwerk sind",
    practice: "06 / Verständnis prüfen",
    sources: "Quellen und weiterführende Literatur",
  },
  history: [
    {
      date: "1918 → 1920er",
      title: "Vor dem Krieg: eine kommerzielle Erfindung",
      body: "Arthur Scherbius meldete am 23. Februar 1918 einen Chiffrierapparat zum deutschen Patent an. In den 1920er-Jahren folgten kommerzielle Maschinen, später militärische Varianten. Enigma war eine Maschinenfamilie, kein unverändertes Kriegsgerät.",
      refs: [1],
    },
    {
      date: "1932",
      title: "Der polnische mathematische Durchbruch",
      body: "Marian Rejewski rekonstruierte die Verdrahtung der militärischen Maschine mithilfe der Permutationstheorie und von Material des französischen Nachrichtendienstes. Mit Jerzy Różycki und Henryk Zygalski entwickelte er Verfahren und Werkzeuge zum Ermitteln wechselnder Schlüssel. Die Konstruktion zu verstehen ist etwas anderes, als einen konkreten Nachrichtenschlüssel zu finden.",
      refs: [2, 3],
    },
    {
      date: "Juli 1939 → Zweiter Weltkrieg",
      title: "Geteiltes Wissen, fortgesetzte Arbeit",
      body: "Im Juli 1939 teilten polnische Fachleute ihre Ergebnisse nahe Warschau mit britischen und französischen Kollegen. Alliierte Teams setzten die Arbeit im Krieg fort. In Bletchley Park half die Turing–Welchman-Bombe bei der Suche nach Einstellungen. Es gab keine einzelne Wunderlösung für jedes Netz und jeden Tag.",
      refs: [3, 4, 10],
    },
    {
      date: "1942",
      title: "M4 verändert die Marineaufgabe",
      body: "Die vierwalzige M4 wurde am 1. Februar 1942 im operativen U-Boot-Funk eingesetzt. Sie ergänzte eine manuell eingestellte griechische Walze und eine dünne Umkehrwalze; drei Walzen blieben beweglich. Nicht sämtliche Marinemaschinen wurden gleichzeitig ersetzt.",
      refs: [5],
    },
  ],
  signal: [
    "Enigma arbeitet elektromechanisch. Ein Tastendruck bewegt zuerst die vorgesehenen Walzen; erst danach wählt der Stromkreis eine Lampe. Der leuchtende Buchstabe ist die Ausgabe, kein gedrucktes Zeichen. Der nächste Tastendruck nutzt einen neuen Zustand.",
    "Das Steckerbrett vertauscht verbundene Buchstabenpaare in beiden Richtungen. Die Eintrittswalze (ETW) verbindet die Tastaturseite mit dem Walzensatz. Jede Walze ist eine Permutation von 26 Kontakten. Auf dem Rückweg gilt die inverse Verdrahtung, nicht nochmals dieselbe Vorwärtsabbildung.",
    "Die Umkehrwalze verbindet Kontakte paarweise und führt das Signal zurück. Bei identischen vollständigen Einstellungen und Anfangspositionen gewinnt dieselbe Operation den Klartext zurück. Vor einer getrennten Entschlüsselung muss der Anfangszustand wiederhergestellt werden; die Endpositionen der Verschlüsselung sind dafür ungeeignet.",
  ],
  diagramTitle: "Signalfluss / M3",
  workedExample:
    "Rechenbeispiel: I–II–III von links, UKW B, Ringe AAA, Anfangsfenster AAA, keine Stecker. Taste A: Vor dem Signalfluss werden die Fenster AAB. Die zwei Zeilen zeigen die aufeinanderfolgenden Buchstabenwerte an den sieben Kästen jeder Diagrammzeile; die Lampe zeigt B.",
  diagramCaption:
    "Eigenes logisches Flussdiagramm, kein physischer Verdrahtungsplan. R, M und L bedeuten rechts, Mitte und links aus Bedienersicht. Beide Zeilen von links nach rechts lesen. Die Walzen stehen bereits nach dem Schritt; die Rückwegzeile beginnt an derselben Umkehrwalze.",
  signalLabels: [
    "Taste",
    "Steckerbrett",
    "Eintritt",
    "Rechts",
    "Mitte",
    "Links",
    "Umkehrwalze",
    "Lampe",
  ],
  forward: "1 / Hinweg",
  backward: "2 / Rückweg",
  m4: "M4 fügt die feststehende Beta- oder Gamma-Walze zwischen L und dünner Umkehrwalze ein. Das Signal durchläuft sie vorwärts und auf dem Rückweg invers. Sie besitzt eine Position und Ringstellung, bewegt sich aber nicht bei Tastendrücken.",
  settingsIntro:
    "Eine brauchbare Schlüsselbeschreibung enthält Modell und alle relevanten Einstellungen. Die Beispiele sind synthetisch. Historische Unterlagen nennen die Walzen meist von links nach rechts; die Konfigurationsfelder dieses Projekts verwenden rechts nach links.",
  settingHeaders: ["Einstellung", "Wirkung", "Beispiel / Konvention"],
  settings: [
    [
      "Modell und Walzenauswahl",
      "M3 hat drei bewegliche Walzen. M4 hat zusätzlich eine getrennte griechische Walze. Der Walzentyp bestimmt Verdrahtung und Übertragspositionen.",
      "I–V haben je eine Übertragsposition. Marinewalzen VI–VIII haben zwei: M und Z.",
    ],
    [
      "Walzenlage",
      "Legt fest, welche Permutation in welchem Platz sitzt. Dieselben Walzen in anderer Reihenfolge verändern die Chiffre.",
      "Historisch I–II–III von links entspricht hier III,II,I.",
    ],
    [
      "Anfangsfenster / Grundstellung",
      "Sichtbare Buchstaben vor dem ersten Tastendruck: Walzenzustand, nicht Ringversatz.",
      "Historisch A–D–U entspricht hier U,D,A.",
    ],
    [
      "Ringstellung",
      "Versetzt den Alphabetring gegenüber dem verdrahteten Kern. Bei diesen militärischen Walzen sitzt die Kerbe am Alphabetring. Der Übertrag bleibt daher beim gleichen Fensterbuchstaben, auch bei anderer Ringstellung.",
      "Historisch A / 01 = hier 0; B / 02 = 1. Die Angabe 01 nicht direkt als Wert 1 übernehmen.",
    ],
    [
      "Umkehrwalze / UKW",
      "Bestimmt die gepaarten Rückverbindungen. M4 braucht eine passende dünne UKW statt einer breiten M3-UKW.",
      "M3 hier: B oder C. M4: B-THIN oder C-THIN.",
    ],
    [
      "Griechische Walze / Zusatzwalze",
      "Nur M4: Beta oder Gamma samt Ringstellung und Anfangsposition. Keine vierte schnelle Walze.",
      "M3 besitzt keine Einstellung für eine griechische Walze.",
    ],
    [
      "Steckerbrett und Darstellung",
      "Steckerpaare verändern die Chiffre. Fünfergruppen verändern nur die Darstellung; eine Schrittspur erklärt lediglich den Ablauf.",
      "A-B vertauscht A und B; ein Buchstabe darf nicht in zwei Paaren vorkommen. Die App lässt Leerzeichen und Satzzeichen ohne Walzenschritt bestehen: eine Softwarekonvention, keine physische Leertaste.",
    ],
  ],
  mathematics: [
    "Ein korrektes mathematisches Modell kann Enigma nachbilden. Eine statische Substitution oder ein Zähler ohne Sperrklinkenmechanik kann es nicht. Trenne Zustandsübergang T und Substitution E im jeweiligen Zustand: zuerst Zustand aktualisieren, dann den Buchstaben abbilden.",
    "S bezeichnet das Steckerbrett; R, M und L die Walzenpermutationen mit aktuellem Versatz; U die Umkehrwalze. Funktionsverkettung wird von rechts nach links ausgewertet. Die militärische ETW ist in dieser Konvention die Identität; andere Eintrittsverdrahtungen müssen ausdrücklich berücksichtigt werden.",
    "Die UKW hat keine Fixpunkte und verbindet Kontakte paarweise. Konjugation durch Walzenweg und Steckerbrett erhält beide Eigenschaften: E(E(x)) = x und E(x) ≠ x bei demselben festen Zustand. Das ist eine Herleitung, kein Test der Fortschaltung. Ein falscher Simulator kann seine eigene Ausgabe entschlüsseln, wenn beide Richtungen dieselbe falsche Zustandsfolge verwenden.",
  ],
  formulaCaption:
    "M3 nach dem Schritt. −1 bedeutet inverse Abbildung, keine mechanische Rückwärtsdrehung. Bei M4 liegt G vor U und G⁻¹ dahinter entlang des Signalwegs.",
  rotorFormula:
    "Für Verdrahtungspermutation W, Buchstabenindex x, Fensterposition p und Ringversatz r (jeweils A = 0) gilt vorwärts F(x) = (W((x + p − r) mod 26) − p + r) mod 26. Rückwärts ersetzt W⁻¹ die Abbildung W. Ergebnisse liegen in 0…25. Diese Gleichungen beschreiben den elektrischen Versatz; sie bestimmen nicht, wann p wechselt.",
  stepping: [
    "Die militärische Maschine nutzt Sperrklinken und Ratschen statt gewöhnlicher Zählwerkräder. Eine Kerbe erlaubt einer Klinke, die nächste Walze zu greifen. Steht die mittlere Walze an ihrer eigenen Übertragsposition, bewegt sie sich gemeinsam mit der linken. So kann sie bei zwei aufeinanderfolgenden Tastendrücken vorrücken.",
    "Alle Übertragsbedingungen werden aus den Fenstern vor jeder Bewegung ermittelt. Rechts rückt immer vor. Die Mitte rückt vor, wenn rechts ODER die Mitte an einer Kerbe steht. Links rückt vor, wenn die Mitte an einer Kerbe steht. Jede Walze bewegt sich höchstens einmal pro Tastendruck, auch wenn beide Bedingungen wahr sind.",
  ],
  orderNote:
    "Beispiel aus Bedienersicht: LINKS–MITTE–RECHTS = I–II–III, Ringe A–A–A. III überträgt bei V, II bei E. Die Tabelle zeigt den Anfangszustand und den Zustand nach jedem Tastendruck. Die Projekteingabe kehrt die Reihenfolge um.",
  timelineTitle: "Drei Tastendrücke über den Doppelschritt hinweg",
  timelineHeaders: ["Tastendruck", "Fenster L–M–R", "Grund der Bewegung"],
  timelineReasons: [
    "Anfangszustand. Rechts U und Mitte D stehen nicht an Übertragspositionen.",
    "Nur rechts bewegt sich: U → V.",
    "Rechts startet bei V und bewegt die Mitte D → E, während es V → W vorrückt.",
    "Die Mitte startet bei E: E → F zusammen mit links A → B. Rechts bewegt sich W → X.",
  ],
  odometer:
    "Die Mitte bewegt sich D → E → F bei zwei aufeinanderfolgenden Tastendrücken. Ein naives Zählwerk ergibt ADU → ADV → ADW → ADX, weil es auf Z → A wartet. Selbst ein kerbenbewusstes Modell mit bloßem Übertrag ergibt ADU → ADV → AEW → AEX: Es ignoriert die eigene Kerbe der Mitte. Doppelschritt bedeutet nicht E → G bei einem einzigen Tastendruck.",
  algorithmTitle: "Erst entscheiden. Dann bewegen. Dann verschlüsseln.",
  algorithmCaption:
    "Pseudocode für einen Buchstabentastendruck im Klinkenmechanismus der militärischen M3/M4. Eine Menge von Übertragsfenstern unterstützt eine oder zwei Kerben. Die griechische Walze gehört nicht zu diesem Übergang.",
  decisionLabels: [
    "Alte Fenster lesen",
    "Beide Kerbenbedingungen speichern",
    "Ausgewählte Walzen je einmal bewegen",
    "Elektrisches Signal durchführen",
  ],
  pitfallsTitle: "Was sollte ein Simulator prüfen?",
  pitfalls: [
    "Einen unabhängigen Testvektor statt nur Verschlüsseln und Zurückentschlüsseln. M3 I–II–III von links, UKW B, Ringe AAA, Anfang AAA, keine Stecker: AAAAA → BDZGO. Dies ist ein synthetisches Regressionsbeispiel.",
    "Die gezeigte Grenzfolge und gleichzeitige Kerben: AEV → BFW, niemals BGW. Zwei Gründe für die Mitte werden mit ODER verknüpft, nicht mit zwei Inkrementen.",
    "Andere Ringstellungen als A, inverse Verdrahtung und eindeutige Reihenfolge. Marinewalzen VI–VIII benötigen M und Z; nur eine gespeicherte Kerbe genügt nicht.",
    "Die feststehende griechische M4-Walze und passende dünne UKW. Ein kurzer M3-Vektor bestätigt weder M4-Kompatibilität noch alle Übertragsgrenzen.",
  ],
  practiceIntro:
    "Erst vorhersagen, dann die Erklärung öffnen. Die Fragen funktionieren ohne JavaScript und speichern oder senden keine Antworten.",
  exercises: [
    {
      question: "Welche zwei Fensterzustände folgen im Beispiel auf ADV?",
      answer:
        "AEW, dann BFX. Beim zweiten Tastendruck startet die Mitte bei E und bewegt sich erneut, zusammen mit der linken Walze. Ein Zählwerk übersieht dies.",
    },
    {
      question:
        "Muss ein Programm, das seine eigene Ausgabe entschlüsselt, einer echten Enigma entsprechen?",
      answer:
        "Nein. Ein falscher Übergang kann in beiden Richtungen dieselbe falsche Zustandsfolge verwenden. Prüfe einen unabhängigen erwarteten Geheimtext und mechanische Grenzzustände.",
    },
    {
      question:
        "Ändert Ringstellung B statt A den Fensterbuchstaben für den Übertrag der Walze II?",
      answer:
        "Bei diesen militärischen Walzen nicht: Die Kerbe sitzt am Alphabetring, daher bleibt das Übertragsfenster E. Der Versatz des verdrahteten Kerns ändert sich. Das gilt nicht pauschal für jede Rotormaschine.",
    },
  ],
  reveal: "Erklärung anzeigen",
  sourcesIntro:
    "Quellen geprüft am 8. Dezember 2026. Historische und technische Quellen erfüllen unterschiedliche Aufgaben. Gleichungen, Beispiele und Diagramme sind unsere eigene Erklärung, keine Reproduktionen fremder Abbildungen.",
  rights:
    "Eigener Text und eigene Diagramme; keine fremden Fotos, Bildschirmbilder oder Faksimiles werden reproduziert. Quellen behalten ihre jeweiligen Rechte. Öffentlicher Archiv- oder PDF-Zugang erlaubt nicht automatisch die Wiederveröffentlichung von Bildern. Historische Technik, keine moderne sichere Verschlüsselung.",
} satisfies EnigmaLesson;
