## 1. Che cosa prevederai?

Dopo questa lezione individuerai due pressioni consecutive che muovono il rotore centrale e le distinguerai da due movimenti durante una sola pressione. Spiegherai anche perché un semplice riporto da contatore non riproduce questa sequenza.

Comincia dalla [lezione sullo stato iniziale](/it/learn/practice/initial-state/). Usa l’[applicazione Windows](/it/projects/) oppure esamina tabelle e risposte senza installazione. Non c’è ancora un simulatore interattivo nel browser. Il testo è sintetico; Enigma non protegge i dati moderni.

L’ambito è M3 con rotori I–II–III da sinistra a destra. La fonte [1](#source-1) descrive il meccanismo storico a nottolini; gli stati specifici dell’esercizio sono verificati con implementazione e test del progetto [2](#source-2). Non estendere le stesse lettere di scatto a un insieme qualsiasi di rotori.

## 2. Prima prevedi

Parti dalle finestre **ADU da sinistra a destra**. Scrivi i tre stati successivi per tre pressioni. Aiuto: i primi due sono ADV e AEW. Sceglieresti AEX o BFX come terzo? Motiva la scelta prima di aprire la tabella. [2](#source-2)

L’analogia con un contatore semplice potrebbe suggerire che, dopo un riporto, la posizione centrale resti invariata per un po’. Considerala un’ipotesi da verificare, non una regola di Enigma.

## 3. Esegui una prova continua

Seleziona M3, riflettore B, pannello a spine vuoto e anelli AAA. I campi dell’applicazione vanno **da destra a sinistra**: rotori `III,II,I`, anelli `0,0,0`, posizioni `U,D,A`. Disattiva il raggruppamento e attiva la traccia. Elabora `AAA` in una sola operazione. Non eseguire tre operazioni indipendenti con una sola `A`: ciascuna ripartirebbe da ADU. [2](#source-2)

<details>
<summary>Confronta i tre passi con la previsione</summary>

Le finestre sono scritte da sinistra a destra. «Prima» è lo stato da cui si decide il movimento successivo. [2](#source-2)

| Pressione | Prima | Dopo il movimento |
| --------- | ----- | ----------------- |
| 1         | ADU   | ADV               |
| 2         | ADV   | AEW               |
| 3         | AEW   | BFX               |

Il rotore centrale passa da D a E alla seconda pressione e da E a F alla terza. Sono pressioni consecutive, ciascuna con un avanzamento di una posizione. L’uscita in lettere è `EQI`, ma il compito riguarda soprattutto gli stati dei rotori. [2](#source-2)

</details>

## 4. Spiega dallo stato precedente al tasto

Nel modello dell’esercizio, il rotore III a destra ha posizione di scatto V e il II al centro E. Controllale **prima del movimento**, non dopo aver avanzato il primo rotore. Per questa configurazione, l’implementazione usa queste regole: [2](#source-2)

- Il destro avanza a ogni pressione.
- Il sinistro avanza se il centrale mostra E prima del movimento.
- Il centrale avanza se prima del movimento il destro mostra V **oppure** il centrale E. Anche con entrambe le condizioni vere, avanza una sola volta.

Ad ADU nessuna condizione di scatto è vera. Ad ADV il destro è su V, quindi si muove anche il centrale: D → E. Il sinistro resta su A perché la decisione è stata presa con il centrale su D. Solo la pressione seguente inizia da AEW: il centrale è su E, quindi sinistro e centrale si muovono, mentre il destro compie il passo abituale. Il risultato è BFX. [2](#source-2)

Spiega ora perché il terzo stato non è AEX. Indica la E centrale **prima della terza pressione**. Copiare BFX non basta. Queste regole descrivono l’esito del meccanismo per il modello scelto; non sono un disegno dei suoi componenti.

## 5. Cambia partenza: due condizioni insieme

Mantieni la configurazione, ma parti da **AEV da sinistra a destra**, ossia `V,E,A` nel campo dell’applicazione. Ora il destro è su V e il centrale su E. Prevedi i primi due stati dopo il movimento. Il centrale avanzerà di una o due posizioni alla prima pressione? Verifica con una sola operazione su `AA`. [2](#source-2)

<details>
<summary>Controlla la soluzione con la nuova condizione</summary>

La sequenza è `AEV → BFW → BFX`. Alla prima pressione, il sinistro passa A → B, il centrale E → F, il destro V → W. Due condizioni vere non significano due movimenti del centrale: il risultato non è BGW. Alla seconda pressione da BFW avanza solo il destro. [2](#source-2)

Una risposta completa fornisce entrambi gli stati e spiega che le decisioni usano lo stato prima del movimento, con ogni rotore che avanza al massimo una volta per pressione. Il doppio passo precedente riguardava due pressioni, non due passi in una sola.

</details>

## 6. Che cosa porti con te?

- Valuta le condizioni prima di eseguire qualsiasi movimento.
- Il doppio passo del rotore centrale avviene in pressioni consecutive.
- Due condizioni di movimento del centrale non si sommano a due avanzamenti.
- Non modellare i rotori come un contatore semplice e non omettere la direzione delle finestre.
- Confronta l’[articolo sui rotori](/it/learn/enigma-rotors/). Distingui posizione e impostazione dell’anello; in questa prova gli anelli restano fissi.

## Fonti e limiti

<p id="source-1">[1] Alan M. Turing, <a href="https://cryptocellar.org/turing/turchap1.pdf">Turing’s Treatise on Enigma, Chapter 1</a>, pp. 3–4 originali, «Turnovers, Ringstellung, Window position, Rod position». Trascrizione: Ralph Erskine, Philip Marks e Frode Weierud, 1999; NARA, RG 457, Box 201, Nr. 964. Consultato il 2026-12-29. Descrizione del meccanismo, non fonte del nostro crittogramma.</p>

<p id="source-2">[2] Progetto Enigma M4, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/core/machine.py">EnigmaMachine.step</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/data/rotors.py">dati dei rotori</a> e <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/tests/test_stepping_fidelity.py">test delle pressioni consecutive e delle condizioni di scatto simultanee</a>. Consultazione e riproduzione locale: 2026-12-29. Le tabelle registrano prove software sintetiche per le impostazioni indicate; non dimostrano correttezza di tutte le varianti o sicurezza del cifrario.</p>

Preparato con assistenza IA dalle fonti indicate e dalle prove riprodotte. La durata è indicativa; puoi anche confrontare le tue previsioni con le tabelle.
