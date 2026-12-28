---
locale: "it"
title: "Rotori: il cuore di Enigma"
subtitle: "Che cosa ruotava, che cosa rimaneva fisso e perché una lettera nella finestrella non descriveva tutta la configurazione."
description: "Scopri cablaggio, posizione, anello e tacca dei rotori Enigma. Distingui la rotazione dalla Ringstellung e dal rotore greco fermo della M4."
series: "Serie B · Come funzionava Enigma · Rotori"
contents: "In questo articolo"
keywords:
  [rotori Enigma, Ringstellung, posizione del rotore, Enigma M3, Enigma M4]
---

Premendo un tasto cambia almeno una lettera nelle finestrelle di Enigma. Quei segni descrivono soltanto la posizione degli anelli marcati rispetto alla macchina. Dentro si trovano nuclei cablati, il cui rapporto con gli anelli può essere regolato separatamente. [S1, pp. 3–5](#s1)

L'[articolo precedente](/it/learn/how-did-enigma-work-step-by-step/) seguiva l'intero circuito. Qui distinguiamo scelta del rotore, ordine, posizione della finestrella e regolazione dell'anello. Il campo è quello dei modelli militari con tre rotori mobili e della M4, non ogni variante di Enigma.

## Un componente meccanico ed elettrico

I rotori mobili considerati hanno 26 contatti a molla sul lato destro e 26 contatti piatti sul sinistro. Ogni contatto di un lato è collegato internamente a uno solo dell'altro. I componenti vicini si uniscono attraverso questi contatti formando un circuito. **Walze** è il termine tedesco per rotore. [S1, pp. 2–3](#s1); [S2, “The Rotors”](#s2)

Il cablaggio è una **permutazione**: ciascuno dei 26 punti di uscita compare esattamente una volta. È una descrizione delle connessioni, non un computer nascosto nella macchina. La corrente attraversa fili reali; il simulatore rappresenta le stesse relazioni con dati e operazioni del programma. [S1, pp. 2–3](#s1)

La normale rotazione non ricollega i fili. Ruota il componente intero, portando contatti diversi davanti a determinate posizioni dei vicini. La rete fissa cambia orientamento nella macchina, non le proprie connessioni interne. [S1, pp. 3–5](#s1)

<div data-review-media="rotor-photo"></div>

## Tipo, ordine e lettera

**I, II e III** identificano tipi di rotore con cablaggi differenti. **A** nella finestrella indica una posizione, non un tipo: il rotore III può essere impostato su A o collocato in un altro punto del gruppo. Sono scelte separate. [S2, “The Rotors”, “Rotor Wiring Tables”](#s2)

L'ordine richiede una direzione dichiarata. Parliamo di **destra, centro e sinistra** dal punto di vista dell'operatore. Una lista da sinistra a destra appare invertita rispetto alla descrizione dello stesso gruppo da destra a sinistra. Il nostro simulatore indica la convenzione nei campi: controllarla è il primo passo per confrontare esempi.

La direzione scritta non coincide con l'intero viaggio elettrico. Verso il riflettore il segnale attraversa i rotori da destra a sinistra, poi ritorna da sinistra a destra. Un elenco di nomi non descrive da solo entrambi i passaggi. [S1, pp. 2–3](#s1); [S2, “Wiring Diagram”](#s2)

<div data-review-media="alphabet-rings"></div>

## Che cosa cambia ruotando

Come analogia geometrica, immaginiamo una scala fissa accanto a un nucleo rotante. Un passo porta punti differenti davanti alle stesse posizioni della scala. È un aiuto didattico, non un meccanismo aggiuntivo della macchina.

Contano entrambi gli estremi: il contatto d'ingresso nel nucleo e la posizione dell'uscita rispetto al componente successivo. Spostare mentalmente solo l'ingresso trascura metà della geometria. Il filo collega ancora gli stessi due contatti, ma entrambi sono orientati con un angolo diverso. [S1, pp. 3–5](#s1); [S2, “Rotor Encryption Process”](#s2)

Una tabella di cablaggio non fornisce quindi il risultato completo di un tasto per ogni stato possibile della macchina. Descrive un componente in un orientamento di riferimento. Posizione, anello, componenti circostanti e ritorno del segnale fanno parte della descrizione completa. [S2, “Rotor Wiring Tables”](#s2)

<div data-review-media="rotation"></div>

## Finestrella e Ringstellung

La **posizione della finestrella** è la marcatura visibile. La **Ringstellung** è il rapporto tra anello marcato e nucleo cablato. Regolando l'anello e poi ruotando l'intero rotore fino a mostrare di nuovo la stessa lettera, l'orientamento del nucleo può risultare diverso. [S1, pp. 3–5](#s1)

Ruotare durante l'uso cambia la posizione corrente del rotore. Regolare l'anello è un'operazione distinta di configurazione. Nessuna delle due cambia i fili. Interpretare la regolazione dell'anello come un nuovo cablaggio è fuorviante. [S1, pp. 3–5](#s1); [S2, “The Rotors”](#s2)

Le marcature storiche potevano essere lettere o numeri. Questo progetto conta gli anelli da zero: **0 corrisponde ad A**, 1 a B. È una convenzione dell'interfaccia, non di ogni modulo militare. Prima di confrontare fonti, verificare se la prima posizione è indicata come A, 01 o 0. [S2, “The Rotors”](#s2)

<div data-review-media="ring"></div>

## La tacca e il rotore vicino

L'anello marcato porta anche una tacca che partecipa all'avanzamento. Nei rotori militari qui trattati, marcature e tacca sono legate; non bisogna estendere automaticamente questa costruzione a tutta la famiglia Enigma. La regolazione dell'anello cambia il loro rapporto con il nucleo, ma non sposta semplicemente la lettera visibile di avanzamento per lo stesso tipo di rotore. Turing distingue posizione della finestrella e posizione del corpo cablato. [S1, pp. 3–5](#s1); [S2, “The Rotors”](#s2)

Il meccanismo a nottolini non è un contatore ideale nel quale ciascuna ruota attende un giro completo della vicina destra. Il rotore centrale può avanzare a due pressioni consecutive: il **doppio scatto**. Qui lo segnaliamo per limitare l'analogia del contatore; la sequenza completa merita una lezione separata. [S1, pp. 3–4, esempi delle posizioni](#s1)

## Il viaggio di ritorno

Dopo il riflettore, il segnale attraversa gli stessi rotori nella direzione opposta. Le connessioni del singolo rotore vengono percorse al contrario. Riapplicare semplicemente la tabella in avanti descriverebbe la direzione sbagliata. In un programma si usa la relazione inversa. [S1, pp. 2–3](#s1); [S2, “Wiring Diagram”](#s2)

Rotore e riflettore sono diversi. Nel rotore ogni ingresso ha un'uscita, ma la tabella direzionale non deve necessariamente accoppiare A con E ed E con A. Il riflettore collega i contatti a coppie. La reciprocità della macchina appartiene al circuito completo, non a una presunta reciprocità individuale di ogni rotore. [S1, pp. 2–3](#s1); [S2, “The Reflector”](#s2)

## Il quarto rotore della M4

La M4 combina tre rotori mobili con un sottile rotore greco **Beta** o **Gamma** accanto a un riflettore sottile. Il rotore greco è impostato manualmente e non avanza tramite il meccanismo dei tasti durante il messaggio. Quattro rotori non significa quattro ruote che avanzano automaticamente. [S2, “The Rotors”, “The Stepping Mechanism”](#s2)

Fermo non significa escluso elettricamente: il segnale attraversa ancora quel componente in entrambe le direzioni. «Rotore» nomina una parte; «mobile durante la scrittura» ne descrive il ruolo nel modello. Un confronto completo fra M3 e M4 richiede anche riflettori e procedure appropriati. [S2, “The Reflector”](#s2)

<div data-review-media="m4-windows"></div>

## Un esercizio di osservazione

Usa il simulatore desktop e testo sintetico come `AAAAA`. Annota modello, tipi e ordine dei rotori, posizioni iniziali, anelli, riflettore e coppie del pannello a spine. Rispetta l'ordine dichiarato nell'interfaccia. La [lezione introduttiva](/it/learn/enigma/) offre il contesto.

Ripeti due volte un'operazione ripristinando ogni volta le stesse impostazioni iniziali. Poi cambia un solo anello e ricomincia. Confronta risultato e posizioni finali. Variare un parametro aiuta a osservarne il ruolo; il risultato non sostituisce la comprensione della costruzione. Non ogni singola lettera d'uscita deve essere diversa.

Le posizioni finali non sono una traccia completa dei passi intermedi. Il desktop offre una traccia separata. In questo progetto le operazioni indipendenti ripartono dallo stato iniziale selezionato: elaborare di nuovo non continua automaticamente il messaggio precedente. È il comportamento della nostra interfaccia, non ogni procedura storica.

## Da ricordare

- Il cablaggio resta fisso, cambia il suo orientamento.
- Tipo, ordine, posizione visibile e anello sono dati distinti.
- La Ringstellung mette in relazione anello e nucleo.
- L'avanzamento a nottolini non è un contatore ideale.
- Al ritorno le connessioni si percorrono al contrario.
- Il quarto rotore M4 rimane nel circuito senza avanzare durante la scrittura. [S1](#s1); [S2](#s2)

## Domande frequenti

### La rotazione modifica il cablaggio?

No. Modifica l'orientamento del cablaggio fisso rispetto ai contatti vicini. [S1, pp. 3–5](#s1)

### Finestrella A e anello A sono la stessa impostazione?

No. Una descrive la posizione visibile, l'altra la relazione fra anello e nucleo. Servono entrambe. [S1, pp. 3–5](#s1)

### Avanzano tutti e quattro i rotori M4?

No. Ne avanzano tre; il greco conserva la posizione scelta manualmente. [S2, “The Stepping Mechanism”](#s2)

### La tabella di un rotore dà il risultato dell'intera macchina?

No. Descrive un solo componente in un riferimento, non l'intero circuito e il ritorno. [S1, pp. 2–3](#s1); [S2, “Rotor Wiring Tables”](#s2)

## Altre letture

[La storia della lettura delle comunicazioni Enigma](/it/learn/was-enigma-really-broken/) offre il contesto storico dei componenti descritti.

## Bibliografia

<span id="s1"></span>

**S1.** Alan M. Turing, _Turing’s Treatise on Enigma_, capitolo 1, pp. originali 2–5. Manoscritto bellico; edizione di Ralph Erskine, Philip Marks e Frode Weierud, 1999. NARA, RG 457, NSA Historical Collection, Box 201, n. 964. [Trascrizione](https://cryptocellar.org/turing/turchap1.pdf). Consultate descrizione della macchina e meccanica, non metodi d'attacco.

<span id="s2"></span>

**S2.** Dirk Rijmenants, _Technical Details of the Enigma Machine_. Data di pubblicazione non indicata. Sezioni “The Rotors”, “Rotor Wiring Tables”, “Rotor Encryption Process”, “The Reflector”, “The Stepping Mechanism”. [Descrizione dell'autore](https://www.ciphermachinesandcryptology.com/en/enigmatech.htm). Spiegazione tecnica moderna, non documento bellico.

Fonti online consultate il 28 dicembre 2026. Il campo riguarda i modelli militari indicati. L'esercizio è un'illustrazione moderna, non una ricostruzione di procedure militari. Enigma serve allo studio storico, non alla protezione moderna dei dati.
