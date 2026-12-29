## 1. Che cosa verificherai?

Dopo questa lezione saprai spiegare perché la sola lettera in ingresso non determina il risultato. Distinguerai cinque lettere consecutive in un messaggio da cinque operazioni separate che partono dallo stesso stato.

È utile conoscere tastiera, lampadine e rotori dalla [lezione di base](/it/learn/enigma/). Puoi usare l’[applicazione Windows](/it/projects/) oppure seguire l’esperimento con la tabella. Questa pagina non contiene ancora un simulatore interattivo nel browser. Tutti i messaggi di esempio sono sintetici. L’Enigma storica non protegge i dati moderni.

## 2. Prima prevedi

Immagina di elaborare `AAAAA` in un’unica operazione. Ti aspetti cinque lettere identiche in uscita? Scrivi su carta la previsione e una breve motivazione prima di fare la prova.

Considera poi un secondo caso: elabori cinque volte una sola `A`, sempre dalle stesse impostazioni iniziali. Che cosa dovrebbe restare uguale? Non devi ancora conoscere la lettera esatta del risultato.

## 3. Prepara una prova riproducibile

Seleziona M3, riflettore B e pannello a spine vuoto. Da sinistra a destra, usa rotori I–II–III, finestre AAA e anelli AAA. I campi di questa applicazione usano però l’ordine **da destra a sinistra**: rotori `III,II,I`, posizioni `A,A,A`, anelli `0,0,0` (0 significa A). Disattiva il raggruppamento e attiva la traccia di elaborazione. Lascia invariate le altre impostazioni tra le prove. [2](#source-2)

1. Inserisci `AAAAA` e avvia una sola operazione.
2. Confronta risultato e traccia con la tabella. Se differiscono, controlla prima ordine dei rotori, modello e impostazioni.
3. Sostituisci il messaggio con una sola `A` e avvia cinque operazioni separate. In questo progetto ogni operazione parte dalle posizioni iniziali configurate; il campo di uscita viene sostituito. Annota quindi separatamente ogni risultato. [2](#source-2)

<details>
<summary>Controlla i due risultati</summary>

Una sola operazione: `AAAAA → BDZGO`. Cinque operazioni indipendenti: ogni volta `A → B`. Affiancando i risultati separati ottieni `BBBBB`. Stai confrontando due modi di eseguire il simulatore, non due procedure storiche di trasmissione. [2](#source-2)

</details>

## 4. Leggi la traccia

La tabella mostra le finestre **da sinistra a destra**, guardando la macchina. Impostazioni degli anelli e cablaggio interno restano invariati. È un esempio del simulatore, non un messaggio storico. [2](#source-2)

| Passo | Prima | Dopo il movimento | Ingresso | Uscita |
| ----- | ----- | ----------------- | -------- | ------ |
| 1     | AAA   | AAB               | A        | B      |
| 2     | AAB   | AAC               | A        | D      |
| 3     | AAC   | AAD               | A        | Z      |
| 4     | AAD   | AAE               | A        | G      |
| 5     | AAE   | AAF               | A        | O      |

Nella macchina storica il movimento precedeva il risultato elettrico. [1](#source-1) Nel nostro esempio, la prima `A` viene quindi elaborata ad AAB, la seconda ad AAC. Cambia la posizione del rotore, non i suoi fili interni. In questi cinque passi si muove solo il rotore destro; ciò non significa che gli altri non si muovano mai. [2](#source-2)

Spiega ora la differenza tra le prove in una frase che contenga **«stato iniziale»** e **«passo successivo»**. Copiare soltanto `BDZGO` non spiega il risultato.

## 5. Cambia una condizione

Lascia invariati rotori, anelli, riflettore e pannello a spine. Parti dalle finestre **AAB da sinistra a destra** — nel campo dell’applicazione inserisci **`B,A,A` da destra a sinistra**. Elabora di nuovo `AAAAA` in un’unica operazione. Prima della prova, prevedi la prima lettera del risultato e spiegala con la tabella. [2](#source-2)

<details>
<summary>Confronta il ragionamento con la risposta</summary>

La prima lettera è `D`: dopo il primo movimento le finestre sono AAC, lo stato della seconda riga. L’intero risultato è `DZGOW`. La `W` finale non si può leggere nelle cinque righe mostrate: serve un’altra prova oppure un passo aggiuntivo della traccia. [2](#source-2)

La risposta è completa se indica lo stato dopo il movimento e spiega perché coincide con la seconda riga. Se hai indovinato, torna alla differenza tra posizione iniziale e posizione all’accensione della lampadina.

</details>

## 6. Che cosa porti con te?

- Il risultato dipende dall’ingresso e dallo stato della macchina, non dalla sola lettera.
- Un messaggio attraversa stati successivi; un’operazione indipendente del progetto riparte dalla posizione iniziale configurata.
- Uno stato diverso non garantisce una diversa lettera a ogni passo. Con 30 lettere `A` in ingresso, l’uscita contiene `B`, fra l’altro, nelle posizioni 1 e 13. [2](#source-2)
- L’ordine delle impostazioni deve essere esplicito: tabella e campi dell’applicazione hanno direzioni opposte.
- Continua leggendo [dei rotori](/it/learn/enigma-rotors/) e distingui la rotazione dell’intero rotore dall’impostazione dell’anello. Non cambiare entrambe nello stesso esperimento.

## Fonti e limiti

<p id="source-1">[1] Alan M. Turing, <a href="https://cryptocellar.org/turing/turchap1.pdf">Turing’s Treatise on Enigma, Chapter 1</a>, «A description of the machine», p. 1 originale. Trascrizione: Ralph Erskine, Philip Marks e Frode Weierud, 1999; NARA, RG 457, Box 201, Nr. 964. Consultato il 2026-12-29. Fonte per il movimento prima del risultato elettrico, non per le prove software.</p>

<p id="source-2">[2] Progetto Enigma M4, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/service.py">process_message</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/tests/test_service.py">test del vettore di base e della traccia</a> e <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/docs/USER_MANUAL.md">manuale</a>. Consultazione e riproduzione locale: 2026-12-29. I risultati valgono per le impostazioni indicate; non dimostrano correttezza di tutte le varianti o sicurezza del cifrario.</p>

Preparato con assistenza IA dalle fonti indicate e dalle prove riprodotte. La durata è indicativa; senza installazione puoi confrontare le previsioni con tabella e risposte.
