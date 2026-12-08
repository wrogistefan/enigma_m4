import type { EnigmaLesson } from "./types";

export default {
  title: "Enigma: dal tasto al testo cifrato",
  subtitle:
    "Una breve storia, il percorso elettrico e il dettaglio meccanico che rende insufficiente una simulazione a contatore.",
  entry: "Leggi: come funziona Enigma",
  meta: "Fondamenti · circa 15 minuti · non serve saper programmare",
  contents: "In questa pagina",
  goalsTitle: "Dopo la lettura saprai…",
  goals: [
    "Seguire il segnale nella M3 e spiegare cosa aggiunge la M4.",
    "Distinguere ordine dei rotori, posizioni iniziali e regolazione degli anelli.",
    "Prevedere il doppio passo e spiegare perché la sola reversibilità non convalida un simulatore.",
  ],
  headings: {
    history: "01 / Una macchina con una storia",
    signal: "02 / Cosa succede premendo un tasto",
    settings: "03 / Impostazioni facili da confondere",
    mathematics: "04 / La matematica ha bisogno di uno stato",
    stepping: "05 / I rotori non sono un contatore",
    practice: "06 / Verifica la comprensione",
    sources: "Fonti e approfondimenti",
  },
  history: [
    {
      date: "1918 → anni Venti",
      title: "Prima della guerra: un'invenzione commerciale",
      body: "Arthur Scherbius depositò una domanda di brevetto tedesca per un apparato cifrante il 23 febbraio 1918. Negli anni Venti seguirono macchine commerciali e poi varianti militari. Enigma era una famiglia di dispositivi, non un unico modello bellico immutabile.",
      refs: [1],
    },
    {
      date: "1932",
      title: "La svolta matematica polacca",
      body: "Marian Rejewski ricostruì i cablaggi della macchina militare usando la teoria delle permutazioni e materiale ottenuto tramite i servizi francesi. Con Jerzy Różycki e Henryk Zygalski sviluppò metodi e strumenti per recuperare chiavi variabili. Capire il progetto e trovare le impostazioni di un particolare messaggio sono risultati diversi.",
      refs: [2, 3],
    },
    {
      date: "Luglio 1939 → seconda guerra mondiale",
      title: "Conoscenze condivise, lavoro continuato",
      body: "Nel luglio 1939, vicino a Varsavia, gli specialisti polacchi condivisero i risultati con britannici e francesi. Durante la guerra il lavoro proseguì tra squadre alleate. A Bletchley Park la Bombe di Turing–Welchman aiutava a cercare le impostazioni. Non esisteva una soluzione magica per ogni rete e ogni giorno.",
      refs: [3, 4, 10],
    },
    {
      date: "1942",
      title: "La M4 cambia il problema navale",
      body: "La M4 a quattro rotori entrò nell'uso operativo delle comunicazioni degli U-Boot il 1º febbraio 1942. Aggiungeva un rotore greco regolato manualmente e un riflettore sottile, mantenendo tre rotori mobili. Non sostituì contemporaneamente tutte le macchine navali.",
      refs: [5],
    },
  ],
  signal: [
    "Enigma è elettromeccanica. Premendo un tasto si muovono prima i rotori previsti; solo dopo il circuito elettrico seleziona una lampada. La lettera illuminata è il risultato, non un carattere stampato. La pressione successiva usa un nuovo stato.",
    "Il pannello a spine scambia coppie di lettere in entrambe le direzioni. La ruota d'ingresso ETW collega il lato tastiera al gruppo rotori. Ogni rotore è una permutazione di 26 contatti. Al ritorno il segnale segue il cablaggio inverso, non una seconda applicazione della trasformazione diretta.",
    "Il riflettore accoppia i contatti e rimanda indietro il segnale. Con tutte le impostazioni e le posizioni iniziali identiche, la stessa operazione recupera il testo originale. Prima di decifrare separatamente bisogna ripristinare lo stato iniziale; continuare dalle posizioni finali della cifratura non funziona.",
  ],
  diagramTitle: "Flusso del segnale / M3",
  workedExample:
    "Esempio: I–II–III da sinistra, riflettore B, anelli AAA, finestre iniziali AAA, nessuna spina. Premi A: le finestre diventano AAB prima del segnale. Le due righe mostrano i valori successivi delle lettere nelle sette caselle di ogni riga del diagramma; si illumina B.",
  diagramCaption:
    "Diagramma logico originale, non schema fisico dei cablaggi. R, M e L indicano destra, centro e sinistra dal punto di vista dell'operatore. Leggi entrambe le righe da sinistra a destra. I rotori sono già dopo il passo; la riga di ritorno parte dallo stesso riflettore.",
  signalLabels: [
    "Tasto",
    "Spine",
    "Ingresso",
    "Destro",
    "Centrale",
    "Sinistro",
    "Riflettore",
    "Lampada",
  ],
  forward: "1 / Andata",
  backward: "2 / Ritorno",
  m4: "La M4 inserisce il rotore fisso Beta o Gamma tra L e il riflettore sottile. Il segnale lo attraversa all'andata e ne percorre l'inverso al ritorno. Ha una posizione e una regolazione dell'anello, ma non avanza premendo i tasti.",
  settingsIntro:
    "Una descrizione utile della chiave indica modello e tutte le impostazioni rilevanti. Gli esempi sono sintetici. I documenti storici elencano normalmente i rotori da sinistra a destra; i campi di questo progetto usano l'ordine da destra a sinistra.",
  settingHeaders: ["Impostazione", "Cosa cambia", "Esempio / convenzione"],
  settings: [
    [
      "Modello e scelta dei rotori",
      "La M3 ha tre rotori mobili. La M4 ne ha tre più un rotore greco separato. L'identità dei rotori determina cablaggi e posizioni di trascinamento.",
      "I–V hanno una posizione di trascinamento ciascuno. I navali VI–VIII ne hanno due: M e Z.",
    ],
    [
      "Ordine / Walzenlage",
      "Determina quale permutazione occupa ciascuna sede. Cambiare l'ordine degli stessi rotori cambia il cifrario.",
      "Lo storico I–II–III da sinistra corrisponde a III,II,I nel progetto.",
    ],
    [
      "Finestre iniziali / Grundstellung",
      "Lettere visibili prima di premere il primo tasto: sono lo stato, non gli scostamenti degli anelli.",
      "Lo storico A–D–U corrisponde a U,D,A nel progetto.",
    ],
    [
      "Anelli / Ringstellung",
      "Spostano l'anello alfabetico rispetto al nucleo cablato. Nei rotori militari qui descritti la tacca è sull'anello: il trascinamento resta alla stessa lettera della finestra anche cambiando l'anello.",
      "A / 01 storico = qui 0; B / 02 = 1. Non copiare 01 direttamente come valore 1.",
    ],
    [
      "Riflettore / UKW",
      "Definisce le connessioni di ritorno accoppiate. La M4 richiede un riflettore sottile compatibile, non quello largo ordinario della M3.",
      "Negli esempi M3: B o C. M4: B-THIN o C-THIN.",
    ],
    [
      "Rotore greco / Zusatzwalze",
      "Solo M4: Beta o Gamma, regolazione dell'anello e posizione iniziale. Non è un quarto rotore veloce.",
      "La M3 non ha un'impostazione del rotore greco.",
    ],
    [
      "Spine e presentazione",
      "Le coppie del pannello cambiano il cifrario. Il raggruppamento in blocchi di cinque cambia solo la presentazione; la traccia dei passi spiega soltanto il funzionamento.",
      "A-B scambia A e B; una lettera non può appartenere a due coppie. L'app conserva spazi e punteggiatura senza passi: è una convenzione software, non un tasto spazio fisico.",
    ],
  ],
  mathematics: [
    "Un modello matematico corretto può riprodurre Enigma. Non bastano una sostituzione statica o un contatore che ignori i nottolini. Separa la transizione di stato T dalla sostituzione E in quello stato: aggiorna prima lo stato, poi trasforma la lettera.",
    "S indica il pannello a spine; R, M e L le permutazioni dei rotori agli scostamenti attuali; U il riflettore. La composizione si valuta da destra a sinistra. In questa convenzione l'ETW militare è l'identità; per altri cablaggi d'ingresso occorre includerla esplicitamente.",
    "Il riflettore non ha punti fissi e collega i contatti a coppie. La coniugazione tramite rotori e spine conserva entrambe le proprietà: E(E(x)) = x ed E(x) ≠ x nello stesso stato fisso. È una derivazione, non un test del movimento. Un simulatore errato può decifrare il proprio risultato se ripete la stessa sequenza sbagliata in entrambe le direzioni.",
  ],
  formulaCaption:
    "M3 dopo il passo. −1 indica la trasformazione inversa, non una rotazione meccanica all'indietro. Per M4 aggiungi G prima di U e G⁻¹ dopo U lungo il segnale.",
  rotorFormula:
    "Per il cablaggio W, l'indice della lettera x, la posizione della finestra p e l'anello r (sempre A = 0), l'andata è F(x) = (W((x + p − r) mod 26) − p + r) mod 26. Il ritorno sostituisce W con W⁻¹. Riporta ogni risultato in 0…25. Le equazioni descrivono lo scostamento elettrico, non quando cambia p.",
  stepping: [
    "La macchina militare usa nottolini e ruote a cricchetto, non normali ingranaggi da contatore. Una tacca permette al nottolino di impegnare il rotore successivo. Quando il centrale è nella propria posizione di trascinamento, il meccanismo lo muove insieme al sinistro. Può quindi avanzare a due pressioni consecutive.",
    "Leggi tutte le condizioni dalle finestre prima di qualsiasi movimento. Il destro avanza sempre. Il centrale avanza se il destro è su una tacca OPPURE se lo è il centrale. Il sinistro avanza se il centrale è su una tacca. Ogni rotore avanza al massimo una volta per pressione, anche quando entrambe le condizioni sono vere.",
  ],
  orderNote:
    "Convenzione: vista dell'operatore, SINISTRO–CENTRALE–DESTRO = I–II–III, anelli A–A–A. III trascina a V, II a E. La tabella mostra lo stato iniziale e quello dopo ogni pressione. L'ingresso del progetto inverte quest'ordine.",
  timelineTitle: "Tre pressioni attraverso un doppio passo",
  timelineHeaders: ["Pressione", "Finestre L–M–R", "Motivo del movimento"],
  timelineReasons: [
    "Stato iniziale. Destro U e centrale D non sono sulle posizioni di trascinamento.",
    "Avanza solo il destro: U → V.",
    "Il destro parte da V e trascina il centrale D → E mentre passa V → W.",
    "Il centrale parte da E: passa E → F insieme al sinistro A → B. Anche il destro avanza W → X.",
  ],
  odometer:
    "Il centrale passa D → E → F con due pressioni consecutive. Un contatore ingenuo dà ADU → ADV → ADW → ADX, aspettando Z → A. Anche un modello con trascinamento alle tacche corrette dà ADU → ADV → AEW → AEX: ignora ancora la tacca propria del centrale. Doppio passo non significa E → G con una sola pressione.",
  algorithmTitle: "Prima decidi. Poi muovi. Infine cifra.",
  algorithmCaption:
    "Pseudocodice per un tasto lettera nel meccanismo a nottolini della M3/M4 militare. Un insieme di finestre di trascinamento gestisce rotori a una o due tacche. Il rotore greco non partecipa alla transizione.",
  decisionLabels: [
    "Leggi le vecchie finestre",
    "Memorizza entrambe le condizioni",
    "Avanza una volta i rotori scelti",
    "Fai passare il segnale elettrico",
  ],
  pitfallsTitle: "Cosa dovrebbe verificare un simulatore?",
  pitfalls: [
    "Un vettore indipendente con risultato noto, non solo il percorso cifra–decifra. M3 I–II–III da sinistra, riflettore B, anelli AAA, inizio AAA, nessuna spina: AAAAA → BDZGO. È un esempio di regressione sintetico.",
    "La sequenza limite illustrata e le tacche simultanee: AEV → BFW, mai BGW. Due motivi per muovere il centrale si combinano con OPPURE, non con due incrementi.",
    "Anelli diversi da A, cablaggio inverso e ordine esplicito. I navali VI–VIII richiedono M e Z; una sola tacca memorizzata non basta.",
    "Il rotore greco fisso della M4 e il riflettore sottile compatibile. Un breve vettore M3 non dimostra né compatibilità M4 né tutti i casi limite del trascinamento.",
  ],
  practiceIntro:
    "Prevedi prima, poi apri la spiegazione. Le domande funzionano senza JavaScript e non inviano né salvano le risposte.",
  exercises: [
    {
      question:
        "Partendo da ADV nell'esempio, quali sono i due stati successivi?",
      answer:
        "AEW, poi BFX. Alla seconda pressione il centrale parte da E e avanza nuovamente, muovendo il sinistro. La previsione da contatore lo perde.",
    },
    {
      question:
        "Un programma che decifra la propria uscita deve corrispondere a una vera Enigma?",
      answer:
        "No. Una transizione sbagliata può usare la stessa sequenza errata in entrambe le direzioni. Servono un risultato cifrato indipendente e stati limite meccanici.",
    },
    {
      question:
        "Cambiare l'anello da A a B sposta la lettera della finestra che fa trascinare il rotore II?",
      answer:
        "Non nei rotori militari qui descritti: la tacca è sull'anello alfabetico, quindi la finestra resta E. Cambia lo scostamento del nucleo cablato. Non generalizzare a ogni macchina a rotori.",
    },
  ],
  reveal: "Mostra la spiegazione",
  sourcesIntro:
    "Fonti controllate l'8 dicembre 2026. I riferimenti storici e tecnici hanno funzioni diverse. Equazioni, esempi e diagrammi sono una nostra presentazione originale, non riproduzioni delle illustrazioni delle fonti.",
  rights:
    "Testo e diagrammi originali; nessuna fotografia, schermata o riproduzione di documenti altrui. Le fonti conservano i rispettivi diritti. L'accesso pubblico a un archivio o PDF non autorizza a ripubblicarne le immagini. Il tema è una macchina storica, non la cifratura sicura moderna.",
} satisfies EnigmaLesson;
