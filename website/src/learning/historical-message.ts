import type { Locale } from "../content";

export interface HistoricalExercise {
  title: string;
  intro: string;
  source: string;
  orderTitle: string;
  order: string;
  headers: [string, string, string];
  fields: [string, string, string, string, string, string, string];
  greek: string;
  reflector: string;
  ringsTitle: string;
  rings: string;
  letter: string;
  number: string;
  stepsTitle: string;
  steps: [string, string, string, string, string];
  ciphertext: string;
  result: string;
  expected: string;
  pitfallsTitle: string;
  pitfalls: string[];
  challengeTitle: string;
  challenge: string;
}

export const historicalMessages: Record<Locale, HistoricalExercise> = {
  en: {
    title: "Practical lab: decrypt a historical U-534 message",
    intro:
      "Use the Enigma M4 desktop or terminal simulator to reproduce the decryption of message P1030681, sent on 1 May 1945 and recovered from U-534. This is a historical document announcing Dönitz’s appointment as Hitler’s successor. The exercise teaches the operation of a historical machine. Allow about 15–20 minutes; the simulator must already be installed.",
    source:
      "Historical settings, ciphertext and transcription: Crypto Museum, message P1030681",
    orderTitle: "Why the values look different in our simulator",
    order:
      "The source describes the machine from the operator’s left to right: Beta | V | VI | VIII. Our input fields follow the signal entering the rotors from the right: VIII | VI | V | Beta. Reverse the order of the moving rotors, all four window letters and all four ring settings. Select Beta separately; do not put it in the three-moving-rotor field. This changes the notation, not the physical machine or its cipher. The Greek rotor remains stationary, but its position and ring still affect the signal.",
    headers: [
      "Setting",
      "Source: left → right",
      "Enter in our simulator: right → left",
    ],
    fields: [
      "Model",
      "Moving rotors",
      "Greek rotor",
      "Reflector",
      "Ringstellung (rings)",
      "Grundstellung (basic windows)",
      "Message windows (after key recovery)",
    ],
    greek: "Select separately: Beta",
    reflector: "C-THIN (thin C for M4)",
    ringsTitle: "Ringstellung: letters to zero-based numbers",
    rings:
      "A = 0, B = 1, …, Z = 25. These are ring offsets, not starting windows. Historical numeric sheets may use 01–26; our fields require 0–25. EPEL means E=4, P=15, E=4, L=11 from the left. Reverse the complete sequence, including Beta: L,E,P,E → 11,4,15,4. Beta therefore receives ring E=4. Do not enter 12,5,16,5. Starting windows remain letters; do not convert CDSZ to numbers.",
    letter: "Letter",
    number: "Simulator number",
    stepsTitle: "Step by step in the simulator",
    steps: [
      "Open the simulator and select M4, moving rotors VIII,VI,V, Greek rotor Beta and reflector C-THIN. Enter rings 11,4,15,4. In the plugboard field enter AE BF CM DQ HU JN LX PR SZ VW. Plugboard pairs are letter connections, not an ordered list of rotors: do not reverse them. Commas separate rotor names, positions and rings.",
      "Recover the message key. Set starting positions to M,E,A,N, the reverse of the correct basic setting NAEM. Process QEOB only. The output must be CDSZ. Use NAEM throughout this guide; the source’s later prose transposes its middle letters. QEOB is supplied by the source after a separate naval lookup-table procedure; the simulator does not convert DUHF TETO into QEOB.",
      "Begin an independent operation for the body. Replace the input with the ciphertext below and explicitly set starting positions to Z,S,D,C, the reverse of the recovered key CDSZ. Keep rotors, rings, reflector and plugs unchanged. Do not continue from the final windows of the QEOB operation and do not leave the basic setting in place. Each processing action in our simulator starts from the configured starting positions.",
      "The body below is ready to copy: its first group is LANO and its last is HSJW. The two indicator groups DUHF TETO have been removed from both ends. They are metadata, not encrypted body text; processing them would advance the rotors before the actual message. Spaces and line breaks may remain: they do not advance the rotors. Disable output grouping when comparing letters.",
      "Process the body with the same action used for encryption. Compare the output, ignoring spaces and line breaks, with the expected transcription below. Then replace the input with that plaintext, keep starting positions Z,S,D,C and process again: the ciphertext should return. This works because the electrical substitution is reciprocal when both operations start from the same state.",
    ],
    ciphertext: "Ciphertext body — copy this into the message field",
    result: "Check the result",
    expected:
      "Compare all 372 letters, not just the first word. The result starts KRKRALLEXXFOLGENDESISTSOFORT and ends RNHFKSTXKOMXADMXUUUBOOIEXKP. The unspaced transcription below deliberately preserves the source’s garbled letters and abbreviations. Do not correct them before the reverse check. Crypto Museum also provides a formatted interpretation and discusses transmission and transcription errors.",
    pitfallsTitle: "If the result differs",
    pitfalls: [
      "QEOB does not produce CDSZ: check the basic windows M,E,A,N, the rings and the rotor order. Do not use the misspelled basic setting in the source’s prose.",
      "The body is unreadable from the start: use message windows Z,S,D,C and remove both repeated indicator pairs. CDSZ is the recovered left-to-right key, not the order expected by our fields.",
      "Use thin C with Beta. The source’s C names the M4 reflector; a full-width C belongs to a different configuration. Beta with thin C is intentional here; do not substitute Gamma.",
      "Ringstellung changes the wiring offset; Grundstellung and the message key specify the visible starting windows. EPEL is not a message key. Setting a ring is not the same as turning the window to that letter.",
    ],
    challengeTitle: "Explain what you have learned",
    challenge:
      "Without looking at the table, explain why the rightmost VIII receives ring 11 and window Z, while Beta receives ring 4 and window C. Predict whether inserting DUHF TETO before LANO would still allow the body to decrypt. Verify your prediction, then restore the clean body and the same starting positions. This page is a guide for the installed simulator; it does not process or store your messages.",
  },
  pl: {
    title: "Ćwiczenie praktyczne: odszyfruj historyczną depeszę z U-534",
    intro:
      "Odtwórz odszyfrowanie depeszy P1030681 w desktopowym lub terminalowym symulatorze Enigma M4. Wiadomość nadano 1 maja 1945 roku, a jej zapis odnaleziono na U-534. To dokument historyczny informujący o wyznaczeniu Dönitza na następcę Hitlera. Ćwiczenie uczy obsługi historycznej maszyny. Zarezerwuj około 15–20 minut i wcześniej zainstaluj symulator.",
    source:
      "Historyczne ustawienia, szyfrogram i odczyt: Crypto Museum, depesza P1030681",
    orderTitle: "Dlaczego w naszym symulatorze wpisujemy inne wartości?",
    order:
      "Źródło opisuje maszynę od lewej do prawej z perspektywy operatora: Beta | V | VI | VIII. Nasze pola odpowiadają kolejności wejścia sygnału do wirników od prawej: VIII | VI | V | Beta. Odwróć kolejność trzech ruchomych wirników, wszystkich czterech liter okienek i wszystkich czterech ustawień pierścieni. Betę wybierz osobno, nie dopisuj jej w polu trzech ruchomych wirników. Zmieniamy sposób zapisu, a nie fizyczne ustawienie maszyny ani szyfr. Wirnik grecki pozostaje nieruchomy, ale jego pozycja i pierścień wpływają na sygnał.",
    headers: [
      "Ustawienie",
      "Źródło: od lewej do prawej",
      "Nasz symulator: od prawej do lewej",
    ],
    fields: [
      "Model",
      "Ruchome wirniki",
      "Wirnik grecki",
      "Reflektor",
      "Ringstellung (pierścienie)",
      "Grundstellung (ustawienie bazowe)",
      "Pozycje depeszy (po odczytaniu klucza)",
    ],
    greek: "Wybierz osobno: Beta",
    reflector: "C-THIN (cienki C dla M4)",
    ringsTitle: "Ringstellung: przeliczanie liter na liczby od zera",
    rings:
      "A = 0, B = 1, …, Z = 25. To przesunięcia pierścieni, nie pozycje początkowe okienek. Historyczne tabele liczbowe mogą używać 01–26; nasze pola wymagają 0–25. EPEL oznacza od lewej E=4, P=15, E=4, L=11. Odwróć cały ciąg, łącznie z Betą: L,E,P,E → 11,4,15,4. Beta otrzymuje więc pierścień E=4. Nie wpisuj 12,5,16,5. Pozycje okienek nadal podajemy literami; nie przeliczaj CDSZ na liczby.",
    letter: "Litera",
    number: "Liczba w symulatorze",
    stepsTitle: "Instrukcja krok po kroku",
    steps: [
      "Otwórz symulator i wybierz M4, ruchome wirniki VIII,VI,V, wirnik grecki Beta oraz reflektor C-THIN. Wpisz pierścienie 11,4,15,4. W polu łącznicy wpisz AE BF CM DQ HU JN LX PR SZ VW. Pary łącznicy łączą litery, nie wyznaczają kolejności wirników: nie odwracaj ich. Nazwy wirników, pozycje i pierścienie rozdzielaj przecinkami.",
      "Odczytaj klucz depeszy. Ustaw pozycje początkowe M,E,A,N, czyli odwrócone poprawne ustawienie bazowe NAEM. Przetwórz wyłącznie QEOB. Wynik musi wynosić CDSZ. W tej instrukcji używamy konsekwentnie NAEM; w dalszym opisie źródłowym przestawiono dwie środkowe litery. QEOB pochodzi ze źródła po osobnej procedurze morskiej z tabelami; symulator nie zamienia DUHF TETO na QEOB.",
      "Rozpocznij niezależną operację dla treści. Zastąp wejście poniższym szyfrogramem i jawnie ustaw pozycje początkowe Z,S,D,C, czyli odwrócony odczytany klucz CDSZ. Zachowaj wirniki, pierścienie, reflektor i łącznicę. Nie kontynuuj od końcowych okienek operacji QEOB i nie pozostawiaj ustawienia bazowego. Każde przetworzenie w naszym symulatorze zaczyna się od pozycji wpisanych jako początkowe.",
      "Poniższy tekst jest gotowy do skopiowania: zaczyna się od LANO, a kończy na HSJW. Usunięto z niego grupy identyfikacyjne DUHF TETO z obu końców. To metadane, nie zaszyfrowana treść; ich przetworzenie przesunęłoby wirniki przed właściwą depeszą. Spacje i podziały wierszy mogą zostać: nie przesuwają wirników. Przy porównywaniu liter wyłącz grupowanie wyniku.",
      "Przetwórz treść tym samym przyciskiem, którego używasz do szyfrowania. Porównaj wynik z poniższym odczytem, pomijając spacje i podziały wierszy. Następnie wklej otrzymany tekst jawny na wejście, zachowaj początek Z,S,D,C i przetwórz ponownie: powinien wrócić szyfrogram. To działa, ponieważ droga elektryczna jest wzajemnie odwracalna przy identycznym stanie początkowym obu operacji.",
    ],
    ciphertext: "Treść szyfrogramu — skopiuj do pola wiadomości",
    result: "Sprawdź wynik",
    expected:
      "Porównaj wszystkie 372 litery, nie tylko pierwsze słowo. Wynik zaczyna się od KRKRALLEXXFOLGENDESISTSOFORT, a kończy na RNHFKSTXKOMXADMXUUUBOOIEXKP. Poniższy zapis bez odstępów celowo zachowuje przekłamane litery i skróty ze źródła. Nie poprawiaj ich przed próbą odwrotną. Crypto Museum zamieszcza również sformatowaną interpretację i omawia błędy transmisji oraz przepisywania.",
    pitfallsTitle: "Jeśli wynik się nie zgadza",
    pitfalls: [
      "QEOB nie daje CDSZ: sprawdź bazowe okienka M,E,A,N, pierścienie i kolejność wirników. Nie używaj błędnego ustawienia bazowego z dalszej części źródłowego opisu.",
      "Treść od początku jest nieczytelna: użyj pozycji depeszy Z,S,D,C i usuń obie powtórzone pary grup identyfikacyjnych. CDSZ to odczytany klucz od lewej do prawej, a nie kolejność naszych pól.",
      "Wybierz cienki C i Betę. Źródłowe C oznacza tu reflektor M4; szeroki C należy do innej konfiguracji. Beta z cienkim C jest w tej depeszy zamierzona; nie zastępuj jej Gammą.",
      "Ringstellung zmienia przesunięcie okablowania; Grundstellung i klucz depeszy określają widoczne okienka początkowe. EPEL nie jest kluczem depeszy. Ustawienie pierścienia nie jest obróceniem okienka do tej samej litery.",
    ],
    challengeTitle: "Wyjaśnij własnymi słowami",
    challenge:
      "Bez zaglądania do tabeli wyjaśnij, dlaczego prawy VIII otrzymuje pierścień 11 i okienko Z, a Beta pierścień 4 i okienko C. Przewidź, czy dopisanie DUHF TETO przed LANO pozwoli nadal odczytać treść. Sprawdź przewidywanie, po czym przywróć czystą treść i te same pozycje początkowe. Ta strona jest instrukcją do zainstalowanego symulatora; nie przetwarza ani nie zapisuje Twoich wiadomości.",
  },
  de: {
    title: "Praxisübung: einen historischen Funkspruch von U-534 entschlüsseln",
    intro:
      "Entschlüsseln Sie den Funkspruch P1030681 im Desktop- oder Terminal-Simulator Enigma M4. Er wurde am 1. Mai 1945 gesendet und an Bord von U-534 geborgen. Das historische Dokument meldet die Ernennung von Dönitz zum Nachfolger Hitlers. Die Übung erklärt die Bedienung der historischen Maschine. Planen Sie etwa 15–20 Minuten ein und installieren Sie den Simulator vorher.",
    source:
      "Historische Einstellungen, Geheimtext und Entzifferung: Crypto Museum, Funkspruch P1030681",
    orderTitle: "Warum die Eingaben in unserem Simulator anders aussehen",
    order:
      "Die Quelle beschreibt die Maschine aus Bedienersicht von links nach rechts: Beta | V | VI | VIII. Unsere Felder folgen dem Eintritt des Signals von rechts: VIII | VI | V | Beta. Kehren Sie die Reihenfolge der drei beweglichen Walzen, aller vier Fensterbuchstaben und aller vier Ringstellungen um. Beta wird separat ausgewählt und gehört nicht in das Feld der drei beweglichen Walzen. Geändert wird die Schreibweise, nicht die physische Maschine oder ihre Chiffre. Die griechische Walze bleibt stehen; ihre Position und Ringstellung beeinflussen trotzdem das Signal.",
    headers: [
      "Einstellung",
      "Quelle: links → rechts",
      "Unser Simulator: rechts → links",
    ],
    fields: [
      "Modell",
      "Bewegliche Walzen",
      "Griechische Walze",
      "Umkehrwalze",
      "Ringstellung",
      "Grundstellung",
      "Spruchstellung (nach Ermittlung des Schlüssels)",
    ],
    greek: "Separat auswählen: Beta",
    reflector: "C-THIN (dünne C für M4)",
    ringsTitle: "Ringstellung: Buchstaben in Zahlen ab null umrechnen",
    rings:
      "A = 0, B = 1, …, Z = 25. Das sind Ringversätze, keine Anfangsstellungen der Fenster. Historische Zahlentabellen können 01–26 verwenden; unsere Felder verlangen 0–25. EPEL bedeutet von links E=4, P=15, E=4, L=11. Kehren Sie die gesamte Folge einschließlich Beta um: L,E,P,E → 11,4,15,4. Beta erhält also Ring E=4. Geben Sie nicht 12,5,16,5 ein. Fensterstellungen bleiben Buchstaben; CDSZ wird nicht in Zahlen umgerechnet.",
    letter: "Buchstabe",
    number: "Zahl im Simulator",
    stepsTitle: "Schritt für Schritt im Simulator",
    steps: [
      "Öffnen Sie den Simulator und wählen Sie M4, die beweglichen Walzen VIII,VI,V, die griechische Walze Beta und C-THIN. Geben Sie die Ringe 11,4,15,4 ein. Tragen Sie am Steckerbrett AE BF CM DQ HU JN LX PR SZ VW ein. Die Steckerverbindungen ordnen Buchstaben einander zu, keine Walzen: Sie werden nicht umgekehrt. Walzennamen, Positionen und Ringzahlen werden durch Kommas getrennt.",
      "Ermitteln Sie den Spruchschlüssel. Setzen Sie die Anfangsstellungen auf M,E,A,N, also die umgekehrte korrekte Grundstellung NAEM. Verarbeiten Sie nur QEOB. Das Ergebnis muss CDSZ sein. Diese Anleitung verwendet durchgehend NAEM; im späteren Quelltext sind die mittleren Buchstaben vertauscht. QEOB wird von der Quelle nach einem separaten Marineverfahren mit Tabellen vorgegeben; der Simulator wandelt DUHF TETO nicht in QEOB um.",
      "Beginnen Sie einen unabhängigen Vorgang für den Spruchtext. Ersetzen Sie die Eingabe durch den unten stehenden Geheimtext und setzen Sie die Anfangsstellungen ausdrücklich auf Z,S,D,C, den umgekehrten Spruchschlüssel CDSZ. Walzen, Ringe, Umkehrwalze und Stecker bleiben gleich. Verwenden Sie weder die Endstellung nach QEOB noch weiterhin die Grundstellung. Jeder Verarbeitungsvorgang unseres Simulators beginnt mit den eingetragenen Anfangsstellungen.",
      "Der folgende Text ist kopierfertig: Er beginnt mit LANO und endet mit HSJW. DUHF TETO wurde an beiden Enden entfernt. Diese Kenngruppen sind Metadaten und gehören nicht zum verschlüsselten Text; ihre Verarbeitung würde die Walzen vor dem eigentlichen Spruch weiterdrehen. Leerzeichen und Zeilenumbrüche dürfen bleiben: Sie bewegen die Walzen nicht. Schalten Sie zum Buchstabenvergleich die Ausgabegruppierung aus.",
      "Verarbeiten Sie den Text mit derselben Aktion wie beim Verschlüsseln. Vergleichen Sie das Ergebnis ohne Leerzeichen und Zeilenumbrüche mit der folgenden Entzifferung. Geben Sie danach den Klartext ein, behalten Sie Z,S,D,C als Anfangsstellung bei und verarbeiten Sie ihn erneut: Der Geheimtext sollte wieder erscheinen. Die elektrische Ersetzung ist bei identischem Anfangszustand beider Vorgänge reziprok.",
    ],
    ciphertext: "Geheimtext ohne Kenngruppen — in das Nachrichtenfeld kopieren",
    result: "Ergebnis prüfen",
    expected:
      "Vergleichen Sie alle 372 Buchstaben, nicht nur das erste Wort. Das Ergebnis beginnt mit KRKRALLEXXFOLGENDESISTSOFORT und endet mit RNHFKSTXKOMXADMXUUUBOOIEXKP. Die folgende Transkription ohne Abstände bewahrt bewusst verstümmelte Buchstaben und Abkürzungen der Quelle. Korrigieren Sie diese vor der Gegenprobe nicht. Crypto Museum bietet auch eine formatierte Interpretation und erläutert Übertragungs- und Abschreibfehler.",
    pitfallsTitle: "Wenn das Ergebnis abweicht",
    pitfalls: [
      "QEOB ergibt nicht CDSZ: Prüfen Sie die Grundstellung M,E,A,N, die Ringe und die Walzenfolge. Verwenden Sie nicht die fehlerhafte Grundstellung aus dem späteren Quelltext.",
      "Der Spruch ist von Anfang an unlesbar: Verwenden Sie Z,S,D,C und entfernen Sie beide wiederholten Kenngruppenpaare. CDSZ ist der Schlüssel von links nach rechts, nicht die Reihenfolge unserer Felder.",
      "Verwenden Sie die dünne C mit Beta. C bezeichnet in dieser Quelle die M4-Umkehrwalze; eine breite C gehört zu einer anderen Konfiguration. Beta mit dünner C ist hier beabsichtigt; ersetzen Sie sie nicht durch Gamma.",
      "Die Ringstellung verändert den Verdrahtungsversatz; Grundstellung und Spruchschlüssel bestimmen die sichtbaren Anfangsfenster. EPEL ist kein Spruchschlüssel. Einen Ring einzustellen ist nicht dasselbe wie das Fenster auf diesen Buchstaben zu drehen.",
    ],
    challengeTitle: "Mit eigenen Worten erklären",
    challenge:
      "Erklären Sie ohne Tabelle, warum die rechte VIII Ring 11 und Fenster Z erhält, Beta hingegen Ring 4 und Fenster C. Sagen Sie voraus, ob sich der Text noch entschlüsseln lässt, wenn DUHF TETO vor LANO eingefügt wird. Prüfen Sie die Vorhersage und stellen Sie anschließend den bereinigten Text und dieselben Anfangsstellungen wieder her. Diese Seite ist eine Anleitung zum installierten Simulator; sie verarbeitet oder speichert Ihre Nachrichten nicht.",
  },
  it: {
    title: "Esercitazione pratica: decifrare un messaggio storico dell’U-534",
    intro:
      "Riproduci la decifrazione del messaggio P1030681 nel simulatore Enigma M4 desktop o da terminale. Fu trasmesso il 1° maggio 1945 e recuperato a bordo dell’U-534. È un documento storico che annuncia la nomina di Dönitz a successore di Hitler. L’esercizio insegna a usare questa macchina storica. Prevedi circa 15–20 minuti e installa prima il simulatore.",
    source:
      "Impostazioni storiche, testo cifrato e trascrizione: Crypto Museum, messaggio P1030681",
    orderTitle: "Perché i valori nel nostro simulatore sembrano diversi",
    order:
      "La fonte descrive la macchina da sinistra a destra dal punto di vista dell’operatore: Beta | V | VI | VIII. I nostri campi seguono l’ingresso del segnale da destra: VIII | VI | V | Beta. Inverti l’ordine dei tre rotori mobili, di tutte e quattro le lettere delle finestre e di tutte e quattro le regolazioni degli anelli. Seleziona Beta separatamente, senza inserirlo nel campo dei tre rotori mobili. Cambia la notazione, non la configurazione fisica o il cifrario. Il rotore greco resta fermo, ma la sua posizione e il suo anello influenzano il segnale.",
    headers: [
      "Impostazione",
      "Fonte: sinistra → destra",
      "Nostro simulatore: destra → sinistra",
    ],
    fields: [
      "Modello",
      "Rotori mobili",
      "Rotore greco",
      "Riflettore",
      "Ringstellung (anelli)",
      "Grundstellung (posizione di base)",
      "Posizioni del messaggio (dopo il recupero della chiave)",
    ],
    greek: "Seleziona separatamente: Beta",
    reflector: "C-THIN (C sottile per M4)",
    ringsTitle: "Ringstellung: dalle lettere ai numeri a partire da zero",
    rings:
      "A = 0, B = 1, …, Z = 25. Sono scostamenti degli anelli, non posizioni iniziali delle finestre. Le tabelle numeriche storiche possono usare 01–26; i nostri campi richiedono 0–25. EPEL significa da sinistra E=4, P=15, E=4, L=11. Inverti l’intera sequenza, incluso Beta: L,E,P,E → 11,4,15,4. Beta riceve quindi l’anello E=4. Non inserire 12,5,16,5. Le finestre restano lettere: non convertire CDSZ in numeri.",
    letter: "Lettera",
    number: "Numero nel simulatore",
    stepsTitle: "Istruzioni passo per passo",
    steps: [
      "Apri il simulatore e seleziona M4, i rotori mobili VIII,VI,V, il rotore greco Beta e il riflettore C-THIN. Inserisci gli anelli 11,4,15,4. Nel pannello a spine inserisci AE BF CM DQ HU JN LX PR SZ VW. Le coppie collegano lettere e non indicano un ordine di rotori: non invertirle. Separa con virgole i nomi dei rotori, le posizioni e gli anelli.",
      "Recupera la chiave del messaggio. Imposta le posizioni iniziali M,E,A,N, cioè l’inverso della corretta posizione di base NAEM. Elabora soltanto QEOB. Il risultato deve essere CDSZ. Questa guida usa sempre NAEM; il testo successivo della fonte scambia le due lettere centrali. QEOB è fornito dalla fonte dopo una procedura navale separata con tabelle; il simulatore non converte DUHF TETO in QEOB.",
      "Avvia un’operazione indipendente per il corpo del messaggio. Sostituisci l’ingresso con il testo cifrato qui sotto e imposta esplicitamente le posizioni iniziali Z,S,D,C, l’inverso della chiave recuperata CDSZ. Mantieni rotori, anelli, riflettore e collegamenti. Non continuare dalle finestre finali dell’operazione QEOB e non conservare la posizione di base. Ogni elaborazione nel nostro simulatore riparte dalle posizioni iniziali configurate.",
      "Il testo seguente è pronto da copiare: inizia con LANO e termina con HSJW. I gruppi indicatori DUHF TETO sono stati rimossi da entrambe le estremità. Sono metadati, non fanno parte del corpo cifrato; elaborarli farebbe avanzare i rotori prima del messaggio vero e proprio. Spazi e ritorni a capo possono restare: non fanno avanzare i rotori. Disattiva il raggruppamento dell’uscita per confrontare le lettere.",
      "Elabora il corpo con la stessa azione usata per cifrare. Confronta il risultato, ignorando spazi e ritorni a capo, con la trascrizione seguente. Poi sostituisci l’ingresso con il testo in chiaro, mantieni l’inizio Z,S,D,C ed elabora di nuovo: dovrebbe tornare il testo cifrato. La sostituzione elettrica è reciproca quando entrambe le operazioni partono dallo stesso stato.",
    ],
    ciphertext: "Corpo del testo cifrato — copia nel campo del messaggio",
    result: "Verifica il risultato",
    expected:
      "Confronta tutte le 372 lettere, non soltanto la prima parola. Il risultato inizia con KRKRALLEXXFOLGENDESISTSOFORT e termina con RNHFKSTXKOMXADMXUUUBOOIEXKP. La trascrizione senza spazi conserva intenzionalmente lettere alterate e abbreviazioni della fonte. Non correggerle prima della verifica inversa. Crypto Museum offre anche un’interpretazione formattata e discute gli errori di trasmissione e trascrizione.",
    pitfallsTitle: "Se il risultato è diverso",
    pitfalls: [
      "QEOB non produce CDSZ: controlla le finestre di base M,E,A,N, gli anelli e l’ordine dei rotori. Non usare la posizione di base errata presente nel testo successivo della fonte.",
      "Il corpo è illeggibile dall’inizio: usa le posizioni Z,S,D,C e rimuovi entrambe le coppie ripetute di gruppi indicatori. CDSZ è la chiave recuperata da sinistra a destra, non l’ordine richiesto dai nostri campi.",
      "Usa C sottile con Beta. La C della fonte indica qui il riflettore M4; una C larga appartiene a un’altra configurazione. Beta con C sottile è intenzionale: non sostituirlo con Gamma.",
      "Ringstellung modifica lo scostamento del cablaggio; Grundstellung e la chiave del messaggio specificano le finestre iniziali visibili. EPEL non è una chiave del messaggio. Regolare un anello non equivale a ruotare la finestra sulla stessa lettera.",
    ],
    challengeTitle: "Spiega con parole tue",
    challenge:
      "Senza guardare la tabella, spiega perché VIII a destra riceve l’anello 11 e la finestra Z, mentre Beta riceve l’anello 4 e la finestra C. Prevedi se l’aggiunta di DUHF TETO prima di LANO permetterebbe ancora la decifrazione del corpo. Verifica la previsione, poi ripristina il corpo pulito e le stesse posizioni iniziali. Questa pagina è una guida al simulatore installato; non elabora né salva i tuoi messaggi.",
  },
  ja: {
    title: "実習：U-534の歴史的な電文を復号する",
    intro:
      "デスクトップ版または端末版のEnigma M4シミュレーターで、電文P1030681の復号を再現します。1945年5月1日に送信され、U-534から回収されたこの史料は、デーニッツがヒトラーの後継者に指名されたことを伝えています。歴史的な機械の操作を学ぶ実習です。所要時間は約15～20分です。先にシミュレーターをインストールしてください。",
    source: "歴史的な設定・暗号文・解読文：Crypto Museum、電文P1030681",
    orderTitle: "シミュレーターへの入力が原資料と異なる理由",
    order:
      "原資料は操作者から見て左から右へ、Beta | V | VI | VIIIと記載しています。本シミュレーターの入力欄は、右から入る信号の順序、VIII | VI | V | Betaに従います。3個の可動ローター、4文字すべての窓位置、4個すべてのリング設定の順番を逆にしてください。Betaは専用欄で選び、可動ローター3個の欄には追加しません。変わるのは表記順であり、機械の物理的な設定や暗号ではありません。ギリシャ文字ローターは回転しませんが、その位置とリングは信号に影響します。",
    headers: ["設定", "原資料：左 → 右", "本シミュレーター：右 → 左"],
    fields: [
      "機種",
      "可動ローター",
      "ギリシャ文字ローター",
      "反射器",
      "Ringstellung（リング）",
      "Grundstellung（基本位置）",
      "電文の開始位置（鍵の復元後）",
    ],
    greek: "専用欄でBetaを選択",
    reflector: "C-THIN（M4用の薄型C）",
    ringsTitle: "Ringstellung：文字を0始まりの数値に変換する",
    rings:
      "A = 0、B = 1、…、Z = 25です。これはリングのずれであり、窓の開始位置ではありません。歴史的な数値表には01～26の表記もありますが、本シミュレーターの欄には0～25を入力します。EPELは左からE=4、P=15、E=4、L=11です。Betaを含む全体を逆順にすると、L,E,P,E → 11,4,15,4になります。したがってBetaのリングはE=4です。12,5,16,5とは入力しないでください。窓位置は文字のままです。CDSZを数値に変換しません。",
    letter: "文字",
    number: "シミュレーターの数値",
    stepsTitle: "操作手順",
    steps: [
      "シミュレーターを開き、M4、可動ローターVIII,VI,V、ギリシャ文字ローターBeta、反射器C-THINを選びます。リングには11,4,15,4を入力します。プラグボードにはAE BF CM DQ HU JN LX PR SZ VWを入力します。プラグの組は文字同士の接続であり、ローターの順番ではないため逆順にしません。ローター名、位置、リングの値はコンマで区切ります。",
      "電文鍵を復元します。正しい基本位置NAEMを逆順にしたM,E,A,Nを開始位置に設定します。QEOBだけを処理してください。結果はCDSZになるはずです。本手順では一貫してNAEMを使います。原資料の後の説明では中央の2文字が入れ替わっています。QEOBは別途行われる海軍の表引き手順を経た値として原資料に示されています。シミュレーターがDUHF TETOをQEOBに変換するわけではありません。",
      "本文は独立した操作として始めます。入力を下の暗号文に置き換え、開始位置を、復元した鍵CDSZの逆順であるZ,S,D,Cに明示的に変更します。ローター、リング、反射器、プラグは変えません。QEOB処理後の最終位置を引き継いだり、基本位置をそのまま使ったりしないでください。本シミュレーターは処理のたびに、指定した開始位置から動作します。",
      "下の本文はそのままコピーできます。最初の組はLANO、最後はHSJWです。両端の識別群DUHF TETOは取り除いてあります。これらはメタデータであり、暗号化された本文ではありません。処理すると本来の本文より前にローターが進んでしまいます。空白と改行は残して構いません。ローターは進みません。文字を比較するときは出力のグループ化を無効にしてください。",
      "暗号化と同じ操作で本文を処理します。空白と改行を除いて、結果を下の解読文と比較してください。次に、その平文を入力欄に貼り、開始位置Z,S,D,Cを維持して再処理します。暗号文に戻るはずです。両方の操作を同じ初期状態から始めると、電気的な置換が相互に逆向きに働くためです。",
    ],
    ciphertext: "暗号文の本文 — メッセージ欄にコピー",
    result: "結果を確認する",
    expected:
      "最初の単語だけでなく、全372文字を比較してください。結果はKRKRALLEXXFOLGENDESISTSOFORTで始まり、RNHFKSTXKOMXADMXUUUBOOIEXKPで終わります。下の空白なしの転記は、原資料の文字の乱れや略語を意図的に残しています。逆方向の確認の前に修正しないでください。Crypto Museumには整形した解釈と、通信・転記の誤りについての説明もあります。",
    pitfallsTitle: "結果が一致しない場合",
    pitfalls: [
      "QEOBがCDSZにならない場合：基本位置M,E,A,N、リング、ローターの順序を確認します。原資料の後の説明にある誤記の基本位置は使いません。",
      "本文が最初から読めない場合：電文の位置Z,S,D,Cを使い、両端の識別群の組を除きます。CDSZは左から右に読んだ復元済みの鍵であり、入力欄の順序ではありません。",
      "薄型CとBetaを組み合わせます。原資料のCはここではM4の反射器を指します。通常幅のCは別の構成です。この電文ではBetaと薄型Cの組み合わせが正しいため、Gammaに変更しません。",
      "Ringstellungは配線のずれを変え、Grundstellungと電文鍵は見える窓の開始位置を定めます。EPELは電文鍵ではありません。リングの設定は、窓を同じ文字まで回す操作とは異なります。",
    ],
    challengeTitle: "自分の言葉で説明する",
    challenge:
      "表を見ずに、右端のVIIIがリング11・窓Z、Betaがリング4・窓Cになる理由を説明してください。LANOの前にDUHF TETOを付け加えても本文を復号できるか予想しましょう。予想を確かめたら、識別群のない本文と同じ開始位置に戻します。このページはインストール済みシミュレーターの操作ガイドです。メッセージの処理や保存は行いません。",
  },
};

// Public historical reference vector; never substitute a user's private message.
export const historicalCiphertext = `LANO TCTO UARB BFPM HPHG CZXT DYGA HGUF XGEW KBLK GJWL QXXT
GPJJ AVTO CKZF SLPP QIHZ FXOE BWII EKFZ LCLO AQJU LJOY HSSM BBGW HZAN
VOII PYRB RTDJ QDJJ OQKC XWDN BBTY VXLY TAPG VEAT XSON PNYN QFUD BBHH
VWEP YEYD OHNL XKZD NWRH DUWU JUMW WVII WZXI VIUQ DRHY MNCY EFUA PNHO
TKHK GDNP SAKN UAGH JZSM JBMH VTRE QEDG XHLZ WIFU SKDQ VELN MIMI THBH
DBWV HDFY HJOQ IHOR TDJD BWXE MEAY XGYQ XOHF DMYU XXNO JAZR SGHP LWML
RECW WUTL RTTV LBHY OORG LGOW UXNX HMHY FAAC QEKT HSJW`;

export const historicalPlaintext = `KRKRALLEXXFOLGENDESISTSOFORTBEKANNTZUGEBENXXICHHABEFOLGELNBEBEFEHLERH
ALTENXXJANSTERLEDESBISHERIGXNREICHSMARSCHALLSJGOERINGJSETZTDERFUEHRER
SIEYHVRRGRZSSADMIRALYALSSEINENNACHFOLGEREINXSCHRIFTLSCHEVOLLMACHTUNTE
RWEGSXABSOFORTSOLLENSIESAEMTLICHEMASSNAHMENVERFUEGENYDIESICHAUSDERGEG
ENWAERTIGENLAGEERGEBENXGEZXREICHSLEITEIKKTULPEKKJBORMANNJXXOBXDXMMMDU
RNHFKSTXKOMXADMXUUUBOOIEXKP`;
