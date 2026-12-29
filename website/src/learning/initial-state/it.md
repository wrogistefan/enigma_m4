## 1. Obiettivo e preparazione

Dopo questa lezione distinguerai posizione iniziale e finale e spiegherai perché recuperare un messaggio richiede di riprodurre la configurazione iniziale completa. Comincia dall’[esperimento sulle lettere ripetute](/it/learn/practice/repeated-letters/). Non serve programmare.

Usa l’[applicazione Windows](/it/projects/) oppure esamina tabelle e risposte nascoste senza installare nulla. L’esercizio non contiene ancora un simulatore interattivo nel browser. Tutti i testi sono sintetici. L’Enigma storica non protegge i dati moderni.

## 2. Prevedi prima della prova

Immagina di elaborare `HELLOWORLD` dalle finestre AAA. Dopo dieci lettere le finestre mostrano AAK. Vuoi recuperare il messaggio dal risultato. Quale punto di partenza scegli: l’originale AAA, il finale AAK oppure AAB, spostato di un passo? [2](#source-2)

Scrivi su carta scelta e motivazione. La macchina deve ripetere gli stati precedenti o continuare da dove ha finito? Non devi indovinare le lettere delle uscite errate: verifichiamo la comprensione dello stato, non la memoria dei crittogrammi.

## 3. Esegui tre prove confrontabili

Seleziona M3, riflettore B, pannello a spine vuoto e disattiva il raggruppamento. Da sinistra a destra, usa rotori I–II–III, anelli AAA e posizioni AAA. I campi dell’applicazione usano l’ordine **da destra a sinistra**: rotori `III,II,I`, anelli `0,0,0`, posizioni `A,A,A`. Attiva la traccia di elaborazione. [2](#source-2)

1. Elabora `HELLOWORLD`. Annota `ILBDAAMTAZ` e le finestre finali AAK, cioè `K,A,A` nell’ordine dell’applicazione.
2. Inserisci `ILBDAAMTAZ` come ingresso di una nuova operazione. **Lascia le posizioni iniziali `A,A,A`.** L’applicazione avvia ogni operazione indipendente dall’inizio configurato; le posizioni finali mostrate non sostituiscono quel campo. Non occorre premere il pulsante che ripristina tutte le impostazioni.
3. Riusa lo stesso ingresso, impostando però la partenza a `K,A,A`. Stai verificando intenzionalmente l’idea di partire dalla fine precedente.
4. Nell’ultima prova imposta `B,A,A`, ossia finestre AAB da sinistra a destra. Non cambiare altro oltre alle posizioni. Annota i tre risultati. [2](#source-2)

<details>
<summary>Confronta i tre punti di partenza</summary>

Ogni riga usa l’ingresso `ILBDAAMTAZ`. Le finestre della tabella sono scritte da sinistra a destra. [2](#source-2)

| Inizio | Uscita     |
| ------ | ---------- |
| AAA    | HELLOWORLD |
| AAK    | BRAFMCNIPN |
| AAB    | OBCIWCNHTY |

Solo riprodurre la partenza originale ha recuperato questo messaggio. Se i risultati differiscono, controlla impostazioni e direzione prima di cambiare un’altra variabile.

</details>

## 4. Perché funziona?

A una posizione fissa, il collegamento è reciproco: se H dà I, I dà H nella stessa posizione. [1](#source-1) Per un messaggio occorre quindi riprodurre la sequenza di stati corrispondente, invece di partire dopo la sua fine. Ecco i primi tre passi dell’esempio; finestre da sinistra a destra, dopo il movimento. [2](#source-2)

| Passo | Finestre | Prima prova | Recupero |
| ----- | -------- | ----------- | -------- |
| 1     | AAB      | H → I       | I → H    |
| 2     | AAC      | E → L       | L → E    |
| 3     | AAD      | L → B       | B → L    |

Entrambe le operazioni partono da AAA e raggiungono stati corrispondenti per le lettere successive. Partire da AAK compie il passo successivo da AAK, anziché il primo da AAA. Non inverti automaticamente i rotori o l’ordine del testo. [2](#source-2)

Finestre uguali non bastano se cambi anelli, modello, tipi od ordine dei rotori, riflettore o pannello a spine. In questa lezione restano identici. I risultati descrivono queste impostazioni precise, non ogni variante della macchina.

## 5. Applica la regola a una nuova partenza

Qualcuno cambia soltanto la partenza in **AAB da sinistra a destra** (`B,A,A` nell’applicazione), poi elabora `HELLOWORLD` e ottiene `PCDUKQQDPF`. Prima della prova, indica la configurazione per recuperare il messaggio. Devi tornare ad AAA o all’inizio di questa nuova operazione? Motiva la scelta. [2](#source-2)

<details>
<summary>Controlla la soluzione del nuovo compito</summary>

Inserisci `PCDUKQQDPF` con posizioni `B,A,A`, lasciando invariata ogni altra impostazione. Il risultato è `HELLOWORLD`. Tornare ad AAA dà qui `LRJRVFWUUQ`. La regola è «riproduci l’inizio di questa operazione», non «usa sempre AAA». [2](#source-2)

Una risposta completa indica il nuovo inizio, mantiene le altre impostazioni e spiega che le lettere successive devono incontrare stati corrispondenti. Conoscere soltanto il testo `HELLOWORLD` non basta.

</details>

## 6. Che cosa porti con te?

- L’inizio serve a riprodurre un’operazione; la fine descrive lo stato dopo l’elaborazione.
- Una nuova operazione dell’applicazione parte dalle posizioni configurate, senza continuare automaticamente dalla fine precedente.
- La stessa operazione di elaborazione recupera il testo con una configurazione iniziale completa corrispondente.
- Cambia una condizione alla volta e indica la direzione delle impostazioni.
- Continua leggendo [del movimento dei rotori nella lezione di base](/it/learn/enigma/). Confronta lo stato prima e dopo un tasto, prima di affrontare il doppio passo.

## Fonti e limiti

<p id="source-1">[1] Alan M. Turing, <a href="https://cryptocellar.org/turing/turchap1.pdf">Turing’s Treatise on Enigma, Chapter 1</a>, p. 2 originale, reciprocità nella stessa posizione. Trascrizione: Ralph Erskine, Philip Marks e Frode Weierud, 1999; NARA, RG 457, Box 201, Nr. 964. Consultato il 2026-12-29. Non è la fonte delle nostre uscite software.</p>

<p id="source-2">[2] Progetto Enigma M4, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/service.py">process_message</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/config.py">MachineConfig</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/desktop/app.py">gestione dell’applicazione</a> e <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/tests/test_service.py">test delle operazioni indipendenti</a>. Consultazione e riproduzione locale: 2026-12-29. Gli esempi descrivono il simulatore, non procedure storiche di trasmissione. Recuperare un messaggio non dimostra completa fedeltà storica o sicurezza del cifrario.</p>

Preparato con assistenza IA dalle fonti indicate e dalle prove riprodotte. La durata è indicativa; confronta le previsioni con le tabelle senza installazione.
