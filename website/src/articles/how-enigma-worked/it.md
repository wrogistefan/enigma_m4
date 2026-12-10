---
locale: it
title: Come funzionava Enigma passo dopo passo?
subtitle: Segui la pressione di un tasto attraverso la macchina, dalla tastiera alla lettera illuminata.
description: Segui il segnale di Enigma attraverso pannello a spine, rotori e riflettore e scopri perché la cifratura cambiava a ogni pressione di un tasto.
series: "Serie B · Come funzionava Enigma · 01"
contents: In questa pagina
keywords:
  [
    macchina Enigma,
    come funzionava Enigma,
    Enigma passo dopo passo,
    rotori Enigma,
    pannello a spine,
    riflettore Enigma,
    avanzamento rotori,
  ]
---

Premi una lettera sulla tastiera di Enigma e, più in alto, si illumina una lettera diversa. Annota quella lettera, premi il tasto successivo e continua. Dal punto di vista dell’operatore, la cifratura procedeva un carattere alla volta.

All’interno, ogni pressione combinava un movimento meccanico con un circuito elettrico. Il movimento cambiava la posizione dei rotori. Il circuito collegava poi il tasto premuto a una lampadina attraverso il cablaggio della macchina. [1](#source-1)

Enigma era una famiglia di macchine cifranti usate dalle forze armate tedesche durante la Seconda guerra mondiale. Un **cifrario** trasforma un messaggio leggibile, chiamato **testo in chiaro**, in un messaggio cifrato, chiamato **testo cifrato**. Comprendere questa trasformazione aiuta a capire sia la forza di Enigma sia i vincoli imposti dalla sua struttura. [2](#source-2)

Questo articolo descrive una normale Enigma militare a tre rotori con pannello a spine. Altre versioni erano diverse. La M4 navale, per esempio, aggiungeva un quarto rotore che restava fermo durante la digitazione. Lasciamo da parte queste varianti e seguiamo la macchina a tre rotori dal tasto alla lampadina. [3](#source-3)

## Le parti principali della macchina

### Tastiera: scegliere l’ingresso

La tastiera aveva 26 tasti alfabetici. Premendone uno si sceglieva la lettera da elaborare.

A differenza di una normale macchina per scrivere, il modello standard con pannello luminoso non stampava il risultato. La pressione azionava un collegamento meccanico e un interruttore elettrico. La tastiera era quindi più di un dispositivo di ingresso: contribuiva a coordinare il movimento e il funzionamento elettrico della macchina. [4](#source-4)

### Pannello luminoso: mostrare il risultato

Sopra la tastiera si trovava un pannello con lettere illuminabili. Questo **pannello luminoso** mostrava l’uscita: quando il circuito si chiudeva, si accendeva una lampadina.

L’operatore, o un assistente, annotava la lettera illuminata. Durante la cifratura, quella lettera entrava nel testo cifrato. Durante la decifratura, le lampadine mostravano il testo in chiaro recuperato.

La distinzione tra ingresso e uscita è importante. Il tasto premuto identificava la lettera elaborata; la lampadina accesa indicava il risultato. [5](#source-5)

### Pannello a spine: scambiare coppie di collegamenti

Sul davanti della macchina militare c’era un pannello di prese. Alcuni cavi collegavano coppie di lettere scelte.

Supponiamo che un cavo collegasse A e G. Un ingresso su A sarebbe stato deviato verso il collegamento di G, mentre un ingresso su G sarebbe stato deviato verso A. Una lettera senza cavo passava attraverso questa fase senza essere scambiata.

Il pannello agiva anche sul segnale di ritorno, prima che raggiungesse le lampadine. Influenzava quindi entrambi i lati del circuito dei rotori.

Un cavo tra A e G non significava che premendo A si sarebbe semplicemente accesa G. Il segnale doveva ancora attraversare il resto della macchina. Il cavo cambiava il percorso di ingresso e di uscita da quel circuito. [6](#source-6)

### Rotori: ruote cablate che cambiavano posizione

Un **rotore** era una ruota con 26 contatti elettrici su ciascun lato. Fili interni collegavano i contatti di un lato a quelli dell’altro secondo un ordine rimescolato.

Tre rotori erano affiancati. Il segnale attraversava i loro cablaggi in sequenza: l’uscita di uno diventava l’ingresso del successivo.

Ruotare una ruota cambiava l’allineamento dei suoi contatti rispetto ai collegamenti circostanti. I fili interni rimanevano fissi; cambiava il loro allineamento.

Immagina di ruotare una mascherina sopra una fila di posizioni segnate. La mascherina resta la stessa, ma aperture diverse si allineano a segni diversi. È un’analogia per capire l’allineamento, non una descrizione della costruzione fisica di Enigma. [7](#source-7)

### Riflettore: rimandare indietro il segnale

A sinistra del gruppo di rotori si trovava il **riflettore**. I suoi contatti erano collegati a coppie e rimandavano il segnale attraverso i rotori lungo un altro percorso.

Questa disposizione dava alla macchina standard due proprietà importanti. La cifratura poteva essere invertita con le stesse impostazioni, e nessuna lettera poteva essere cifrata in sé stessa.

La seconda proprietà riguardava l’intero circuito. Un singolo rotore poteva lasciare invariato un particolare collegamento, ma la macchina completa non poteva trasformare una A in chiaro in una A cifrata. [1, pp. originali 2–3](#source-1)

## Che cosa succede quando premi un tasto?

Usiamo una dimostrazione riproducibile.

Inseriamo i rotori **I, II e III da sinistra a destra**, usiamo il normale **riflettore B largo**, impostiamo tutti e tre gli anelli alfabetici su **A** e cominciamo con **A A A** nelle finestrelle. Il pannello a spine non avrà cavi.

Sono impostazioni dimostrative volutamente semplici, non un’affermazione su un messaggio storico o una chiave usata durante la guerra. I risultati seguenti sono stati calcolati con il cablaggio documentato di rotori e riflettore. [4, tabelle di cablaggio](#source-4)

### 1. L’operatore preme A

Il tasto mette in movimento il meccanismo di avanzamento. Alla prima pressione il rotore destro avanza di una posizione, cambiando la visualizzazione da **A A A** ad **A A B**.

Il movimento avviene **prima** che il circuito elettrico elabori la lettera. Il risultato usa quindi la nuova posizione, non quella visibile prima della pressione. [8, “A Brief Description of the Enigma Machine”](#source-8)

### 2. L’interruttore del tasto chiude il circuito

Quando il tasto è premuto fino in fondo, il suo interruttore collega l’alimentazione all’ingresso selezionato.

La macchina non esamina il significato di A e non la riconosce come parte di una parola. Risponde a un collegamento fisico. Le lettere sono etichette che permettono alle persone di usare il circuito e registrarne i risultati. [4, schema elettrico](#source-4)

### 3. Il segnale raggiunge il pannello a spine

Nella nostra dimostrazione non ci sono cavi, quindi il segnale passa attraverso il collegamento A senza essere scambiato con un’altra lettera.

Con i cavi inseriti, il pannello potrebbe deviarlo prima dell’arrivo ai rotori. Lasciare il pannello vuoto rende l’esempio più facile da seguire senza eliminare il meccanismo dei rotori. [6](#source-6)

### 4. Il segnale attraversa i rotori

Un collegamento fisso, chiamato **ruota d’ingresso**, porta il segnale nel gruppo dei rotori.

Dal punto di vista dell’operatore, il segnale attraversa il **rotore destro, quello centrale e quello sinistro**. Nel nostro esempio: III, poi II, poi I.

Ogni ruota indirizza la corrente attraverso il proprio cablaggio interno fino a un contatto sull’altro lato. Le tre ruote lavorano insieme: cambiare la posizione di una modifica il suo collegamento con il resto del gruppo. [7, schema elettrico](#source-7)

### 5. Il riflettore devia il segnale

Il segnale raggiunge il riflettore, che collega il contatto di arrivo a un contatto diverso.

Ora esiste un percorso di ritorno attraverso il gruppo dei rotori. Il riflettore è un collegamento elettrico, non uno specchio che rimanda il segnale esattamente sul filo da cui è arrivato. [7](#source-7)

### 6. Il segnale ritorna attraverso i rotori

Il ritorno attraversa il **rotore sinistro, quello centrale e quello destro**.

La corrente percorre i fili in senso inverso, ma questo non annulla semplicemente il viaggio di andata. Il riflettore l’ha deviata verso un collegamento iniziale diverso per il ritorno. [5](#source-5)

### 7. Il segnale attraversa di nuovo il pannello a spine

Dopo aver lasciato i rotori attraverso la ruota d’ingresso, il segnale raggiunge il pannello a spine una seconda volta.

Una coppia collegata potrebbe scambiarne ancora il percorso. Senza cavi, il collegamento di ritorno della nostra dimostrazione resta invariato. È facile trascurare questo secondo passaggio se si immagina la macchina come una catena a senso unico. [5](#source-5)

### 8. Si accende la lampadina B

Con le impostazioni indicate e alla prima pressione, il circuito chiuso fa accendere **B**. L’operatore annota B come equivalente cifrato di quella specifica A.

Rilasciare il tasto spegne la lampadina. I rotori rimangono nelle nuove posizioni, pronti per la pressione successiva. Tenere premuto un tasto non fa elaborare continuamente altre lettere. [4, schema elettrico](#source-4)

Il percorso completo era:

**Tastiera → pannello a spine → ruota d’ingresso → rotori → riflettore → rotori → ruota d’ingresso → pannello a spine → pannello luminoso.**

## Perché la cifratura cambia ogni volta

Immagina un semplice cifrario a sostituzione che rimpiazzi sempre A con D. Cinque A consecutive diventerebbero cinque D. La sostituzione resta fissa per tutto il messaggio.

Enigma cambiava la propria configurazione elettrica mentre si digitava. Il risultato di una lettera dipendeva dal punto raggiunto dalla macchina nella sequenza, anziché da un solo alfabeto sostitutivo permanente. [1](#source-1)

### La pressione fa avanzare il meccanismo

Nel normale meccanismo a tre rotori, il rotore destro avanzava a ogni pressione completa. Tacche e leve meccaniche controllavano quando avanzavano gli altri.

Per cominciare, è utile pensare che la ruota destra si muovesse più spesso e le altre meno. Il meccanismo, però, non si comportava esattamente come il contachilometri di un’automobile.

Il rotore centrale poteva avanzare in due pressioni consecutive durante una sequenza di riporto. Questo è il **doppio passo**: due passi in pressioni successive, non un salto di due posizioni durante una sola pressione. [9, pp. 47–50](#source-9)

Non occorre ancora memorizzare la sequenza. Il punto essenziale è che il movimento seguiva regole meccaniche. Non era un nuovo rimescolamento casuale dopo ogni lettera.

### Ripetere A produce risultati variabili

Continuiamo la dimostrazione senza reimpostare la macchina:

| Pressione | Testo in chiaro | Testo cifrato |
| --------- | --------------- | ------------- |
| 1         | A               | B             |
| 2         | A               | D             |
| 3         | A               | Z             |
| 4         | A               | G             |
| 5         | A               | O             |

**AAAAA → BDZGO**

L’ingresso resta uguale, ma le posizioni dei rotori avanzano. Ogni risultato va interpretato nel contesto della sua pressione.

Questo **non** significa che ogni lettera ripetuta debba produrre una lettera cifrata diversa. Le lettere di uscita possono ricomparire. La distinzione importante è che Enigma non seguiva una regola fissa come “A diventa sempre B”.

Il movimento non rendeva neppure la macchina imprevedibile per chi ne conosceva la configurazione iniziale completa. Ripristinare quella configurazione e ripetere lo stesso ingresso riproduceva la stessa sequenza. [4, tabelle di cablaggio; dimostrazione calcolata](#source-4)

### Perché la stessa macchina poteva decifrare

Il circuito di ritorno rendeva Enigma **reciproca**: a una determinata posizione dei rotori, un collegamento che trasformava A in B trasformava anche B in A.

Nella dimostrazione, ripristinando le impostazioni originali e inserendo **BDZGO** si recupera **AAAAA**.

Il ripristino è essenziale. Digitare B subito dopo aver cifrato la prima A farebbe avanzare ancora la macchina. Per invertire un messaggio, la macchina ricevente doveva riprodurre la sequenza di posizioni della trasmittente. [1, pp. originali 2–4](#source-1)

## Perché Enigma era così difficile da violare

La difficoltà nasceva dall’unione di sostituzioni variabili e diverse impostazioni regolabili.

### Molte configurazioni iniziali possibili

L’operatore poteva scegliere e ordinare i rotori, regolare gli anelli alfabetici, impostare le posizioni iniziali nelle finestrelle e collegare le coppie sul pannello a spine.

Tre finestrelle, ciascuna con 26 posizioni, danno **17.576 visualizzazioni possibili**. È il numero delle visualizzazioni, non l’affermazione che il meccanismo le attraversasse tutte prima di ripetersi.

Il pannello a spine aggiungeva un numero particolarmente grande di possibilità. Con esattamente dieci coppie collegate ci sono circa **150 mila miliardi di abbinamenti possibili**. La cifra riguarda soltanto il pannello a questa condizione; non è un totale universale per ogni modello o procedura Enigma. [10, combinazioni del pannello e impostazioni dei rotori](#source-10)

Una grande quantità di impostazioni rendeva difficile una ricerca diretta. Non dimostrava che ogni possibile attacco dovesse provarle singolarmente.

### Le lettere visibili non erano l’intera impostazione

L’anello alfabetico poteva essere regolato rispetto al nucleo cablato del rotore. Questa **impostazione dell’anello** era diversa dal ruotare la ruota completa per mostrare una lettera scelta nella finestrella.

Una fotografia di tre lettere nelle finestrelle non avrebbe quindi rivelato da sola tutto il necessario per riprodurre il funzionamento. Contavano anche l’identità dei rotori, il loro ordine, le impostazioni degli anelli e i collegamenti del pannello. [5, “The Ring Setting”](#source-5)

### Le impostazioni facevano parte delle procedure

I fogli delle chiavi dell’esercito e dell’aeronautica tedeschi prescrivevano impostazioni per reti e date specifiche. Le procedure stabilivano anche le posizioni dei rotori per i singoli messaggi.

Queste procedure cambiarono nel tempo e differivano tra le forze armate. Sarebbe quindi fuorviante parlare di un’unica password universale usata da tutti gli operatori tedeschi per un’intera giornata.

Il destinatario aveva bisogno delle impostazioni condivise appropriate e della procedura corretta per il messaggio. Il semplice possesso di una Enigma non bastava. [11](#source-11)

### Le sostituzioni variabili complicavano l’analisi

In una sostituzione fissa, la stessa lettera in chiaro contribuisce sempre al conteggio di una lettera cifrata corrispondente. Enigma distribuiva una lettera ripetuta tra risultati variabili.

Chi osservava il testo cifrato non poteva semplicemente costruire una tabella di sostituzione e applicarla immutata dall’inizio alla fine.

La complessità non significava però invulnerabilità. La costruzione imponeva regole e gli operatori seguivano procedure che potevano introdurre debolezze. Il divieto, imposto dal riflettore, di cifrare una lettera in sé stessa era un vincolo, non una libertà aggiuntiva. [7, debolezze strutturali](#source-7)

L’articolo [“Enigma fu davvero violata?”](/it/learn/was-enigma-really-broken/) spiega perché comprendere una macchina e mantenere l’accesso ai suoi messaggi fossero risultati diversi. Puoi anche esplorare la [lezione sui fondamenti di Enigma](/it/learn/enigma/).

## Punti da ricordare

- Enigma combinava un circuito elettrico con un meccanismo di avanzamento meccanico.
- I rotori si muovevano prima che il circuito producesse il risultato di una pressione.
- Il pannello a spine scambiava coppie di collegamenti sia all’andata sia al ritorno.
- Il segnale attraversava i rotori, raggiungeva il riflettore e tornava attraverso i rotori.
- Nella macchina standard descritta, una lettera non poteva mai essere cifrata in sé stessa.
- Il cambiamento delle posizioni impediva un’unica sostituzione fissa per tutto il messaggio; singole lettere cifrate potevano comunque ripetersi.
- La decifratura richiedeva configurazione e posizione iniziale appropriate per riprodurre la sequenza del mittente.

## Il prossimo passo

Abbiamo seguito l’intero viaggio dal tasto alla lampadina. Il prossimo articolo, **“Rotori: il cuore di Enigma”**, esaminerà più da vicino un singolo rotore: il cablaggio interno, l’anello alfabetico e i collegamenti che cambiano quando gira.

## Domande frequenti

### I rotori si muovevano prima o dopo la cifratura?

Avanzavano prima che il circuito producesse la lettera di uscita. La prima pressione della dimostrazione usa quindi AAB, anche se la visualizzazione iniziale era AAA. [8](#source-8)

### Una lettera ripetuta dava sempre un risultato diverso?

No. Il meccanismo cambiava la sostituzione durante la digitazione, ma le lettere di uscita potevano ricomparire. I cinque risultati diversi in AAAAA → BDZGO illustrano una particolare configurazione iniziale. [4](#source-4)

### Perché il segnale passava due volte dal pannello a spine?

Il pannello collegava i circuiti della tastiera e delle lampadine al gruppo dei rotori. Il segnale lo attraversava andando verso i rotori e di nuovo dopo il ritorno. [6](#source-6)

### La stessa macchina poteva decifrare un messaggio?

Sì, con la configurazione e la posizione iniziale corrette. Ripristinando la dimostrazione, BDZGO restituisce AAAAA; continuare dalla posizione finale della cifratura non riprodurrebbe quella sequenza. [1](#source-1)

## Bibliografia

### Fonti primarie

<span id="source-1"></span>

1. Alan M. Turing. _Turing’s Treatise on Enigma_, capitolo 1, pp. originali 1–4. Manoscritto del periodo bellico; a cura di Ralph Erskine, Philip Marks e Frode Weierud, 1999. NARA, RG 457, NSA Historical Collection, Box 201, n. 964. [Trascrizione](https://cryptocellar.org/turing/turchap1.pdf).

### Pubblicazioni accademiche e governative

<span id="source-9"></span> 9. David H. Hamer. “Enigma: Actions Involved in the ‘Double Stepping’ of the Middle Rotor”. _Cryptologia_ 21(1), 1997, pp. 47–50. DOI: 10.1080/0161-119791885779. [Manoscritto dell’autore](https://doranchak.github.io/intelligenia.org/downloads/rotors1.pdf).

<span id="source-10"></span> 10. A. Ray Miller. _The Cryptographic Mathematics of Enigma_. Edizione riveduta, 2019. NSA, Center for Cryptologic History. Sezioni sulle combinazioni del pannello a spine e sulle impostazioni dei rotori. [Edizione governativa](https://www.govinfo.gov/content/pkg/GOVPUB-D-PURL-gpo252341/pdf/GOVPUB-D-PURL-gpo252341.pdf).

### Istituzioni e studi tecnici specialistici

<span id="source-2"></span> 2. National Museums Scotland. [“The Role of the Enigma Encoding Machine in World War 2”](https://www.nms.ac.uk/discover-catalogue/the-role-of-the-enigma-encoding-machine-in-world-war-2).

<span id="source-3"></span> 3. Crypto Museum. [“Enigma M4”](https://www.cryptomuseum.com/crypto/enigma/m4/index.htm).

<span id="source-4"></span> 4. Dirk Rijmenants. [“Technical Details of the Enigma Machine”](https://www.ciphermachinesandcryptology.com/en/enigmatech.htm). Schema elettrico, tabelle del cablaggio e costruzione dei rotori.

<span id="source-5"></span> 5. Tony Sale. [“The Components of the Enigma Machine”](https://codesandciphers.org.uk/enigma/enigma2.htm). Circuito e impostazione dell’anello.

<span id="source-6"></span> 6. Tony Sale. [“The Plug Board”](https://codesandciphers.org.uk/enigma/plugbd.htm).

<span id="source-7"></span> 7. Crypto Museum. [“Enigma Explained”](https://www.cryptomuseum.com/crypto/enigma/working.htm). Circuito, cablaggio e vincoli della struttura.

<span id="source-8"></span> 8. Frank Carter. [“The Turing Bombe”](https://museum.cs.auckland.ac.nz/rutherfordjournal/article030108.html). _The Rutherford Journal_, vol. 3, 2010. Sezione “A Brief Description of the Enigma Machine”.

<span id="source-11"></span> 11. Dirk Rijmenants. [“Enigma Message Procedures”](https://www.ciphermachinesandcryptology.com/en/enigmaproc.htm).

Fonti online consultate il 10 dicembre 2026. Le pagine non datate sono identificate da autore o istituzione e titolo; non viene attribuita una data di pubblicazione presunta.
