---
locale: "it"
title: "Perché ho scritto un simulatore Enigma"
subtitle: "Da un compito in C++ del 2004–2005 circa al ritorno con Python vent'anni dopo."
description: "Il mio simulatore Enigma nacque come compito in C++. Vent'anni dopo sono tornato con Python, esempi storici e test che richiedevano un modello più preciso."
series: "Serie C · Costruire un simulatore · C01"
contents: "In questo articolo"
keywords:
  [simulatore Enigma, imparare Python, C++, test di compatibilità, doppio passo]
---

Il mio primo simulatore Enigma nacque come compito per un corso introduttivo di programmazione. Era il 2004–2005 circa e lo scrissi in C++, basandomi su un modello matematico della macchina disponibile pubblicamente. Superai il compito. Solo dopo, leggendo di più su Enigma e controllando i risultati, scoprii quanto fosse semplificato quel modello. [S1](#s1)

È l'inizio di un progetto, non la storia di un prodotto finito. Tra quel programma e il progetto attuale passarono circa vent'anni. Quando decisi di tornare a programmare e imparare Python, Enigma mi venne subito in mente come argomento lasciato in sospeso. [S1](#s1)

## Superare un compito non era un test di compatibilità

Il programma soddisfaceva la consegna, ma non superava i test standard che provai successivamente. Sono due criteri distinti: completare un esercizio e riprodurre il comportamento di una macchina specifica. Trasformare lettere secondo una formula scelta non bastava. [S1](#s1)

Non indicherò qui il nome esatto del vecchio modello o il primo test fallito: la storia attuale del progetto non li documenta. Ricordo le discrepanze e di aver accantonato il programma; non voglio ricostruire oggi una cronologia più precisa di quanto possa giustificare. [S1](#s1)

Per chi impara a programmare questa distinzione è utile. Si può implementare correttamente una semplificazione che non rappresenta tutto il dispositivo. Cercare un refuso nel codice allora non basta: bisogna riesaminare la descrizione del comportamento da riprodurre.

## Il ritorno con Python

Circa vent'anni dopo volevo ricominciare a programmare e imparare Python. Tornai a Enigma e a un problema che avevo lasciato con risultati discordanti. [S1](#s1)

Il primo commit conservato nel repository attuale risale al **20 dicembre 2025**. Contiene la struttura iniziale e il README. Non dimostra che proprio quel giorno scrissi la prima riga della nuova versione. Separare un ricordo da una registrazione nel repository rende il racconto più preciso. [S2](#s2)

Il progetto offriva un oggetto concreto di apprendimento: descrivere un componente, rappresentarlo in Python e confrontarne il comportamento con un risultato atteso. Per conoscere prima la macchina, si può partire dai [fondamenti di Enigma](/it/learn/enigma/) e dal [percorso del segnale passo per passo](/it/learn/how-did-enigma-work-step-by-step/).

## Esempi storici e doppio passo

Le prove con esempi di messaggi storici portarono altri insuccessi. Durante questo percorso scoprii il **double-stepping**, il doppio passo del rotore centrale. Questo fa parte del mio ricordo: non attribuisco a un test ritrovato oggi il ruolo di momento esatto della scoperta. [S1](#s1)

Il repository documenta invece un punto preciso: il **21 dicembre 2025** furono aggiunti codice di avanzamento e `test_forced_double_step`. Il test controlla, tra l'altro, il comportamento con il rotore centrale sulla propria tacca. Conta il contenuto effettivo del commit, non soltanto il titolo. [S3](#s3)

Il doppio passo non significa che il rotore centrale avanzi due volte durante una sola pressione. Può avanzare a due pressioni consecutive. Oggi `test_successive_keypress_double_step` verifica le posizioni successive esatte. Controllare soltanto che un rotore si sia mosso sarebbe meno rigoroso. [S4](#s4)

La spiegazione meccanica completa merita una lezione separata. Qui interessa la conseguenza per il programma: le tabelle di cablaggio non descrivono tutta la macchina; serve anche il corretto comportamento dell'avanzamento.

## Perché non scriverò «perfettamente fedele»

La prima implementazione del doppio passo non concluse le verifiche. Nel dicembre 2026 regressioni più precise accompagnarono correzioni per le tacche simultanee di rotori vicini e per entrambe le tacche dei rotori navali. È una fase successiva all'implementazione del 2025; non bisogna fonderle in un solo evento. [S4](#s4)

La versione attuale mi sembra storicamente precisa. La descrizione del progetto deve comunque dire quali comportamenti sono stati controllati e che cosa non dimostrano i risultati. Test delle posizioni esatte e confronti con un simulatore indipendente offrono prove più solide del semplice recupero del testo attraverso l'operazione inversa. Non dimostrano equivalenza con ogni esemplare, variante o procedura operativa. [S4](#s4)

Costruire un simulatore non significa neppure aver violato le cifrature storiche. Riprodurre una macchina con impostazioni note è un compito diverso. L'[articolo sulla lettura del traffico Enigma](/it/learn/was-enigma-really-broken/) offre il contesto storico.

## Perché raccontarlo?

La storia cominciò imparando a programmare e torna a quel punto. È cambiato il linguaggio, sono passati anni, ma la domanda resta concreta: il risultato del mio programma corrisponde a ciò che voglio riprodurre?

Apro la serie C con questo percorso prima del codice. Gli articoli successivi potranno trattare il modello dei rotori, l'avanzamento e i test di compatibilità. Riguardano un simulatore storico educativo, non la protezione dei dati moderni.

## Da ricordare

- La prima versione era in C++, nel 2004–2005 circa. [S1](#s1)
- Superare un compito e riprodurre un dispositivo sono criteri diversi.
- Il primo commit conservato del progetto attuale è del 20 dicembre 2025. [S2](#s2)
- L'avanzamento richiede più di una tabella di cablaggio.
- I test devono controllare risultati e stati esatti, non solo un cambiamento. [S4](#s4)
- La compatibilità verificata ha un ambito definito.

## Domande frequenti

### La prima versione era in Python?

No. La scrissi in C++ nel 2004–2005 circa; tornai al progetto imparando Python. [S1](#s1)

### Quando iniziò il repository attuale?

Il primo commit conservato è del 20 dicembre 2025; non data eventuali prove private precedenti. [S2](#s2)

### Il doppio passo sono due movimenti con una pressione?

No. Il rotore centrale può avanzare a pressioni consecutive. I test verificano le posizioni successive esatte. [S4](#s4)

### Superare i test prova la perfetta fedeltà storica?

No. Conferma casi e configurazioni verificati, non ogni macchina e procedura. [S4](#s4)

## Fonti

<span id="s1"></span>

**S1.** Łukasz Perek, racconto dell'autore fornito il 28 dicembre 2026. Ricordi personali su C++, date approssimative, pausa, Python e doppio passo; non documentazione del vecchio programma.

<span id="s2"></span>

**S2.** Repository Enigma M4, [primo commit](https://github.com/wrogistefan/enigma_m4/commit/016a9c0116c09d05f3167fef38430f033b9bd5ae), 20 dicembre 2025. Fonte primaria per la storia del repository.

<span id="s3"></span>

**S3.** Repository Enigma M4, [codice e test di avanzamento](https://github.com/wrogistefan/enigma_m4/commit/4baf986d41398d34aabdf1abcbd2253c0c9fe371), 21 dicembre 2025; `tests/test_machine.py`, `test_forced_double_step`.

<span id="s4"></span>

**S4.** Repository Enigma M4, 8 dicembre 2026: [regressioni meccaniche](https://github.com/wrogistefan/enigma_m4/blob/240eb9c/tests/test_stepping_fidelity.py), `test_successive_keypress_double_step`, e [analisi e limiti della verifica](https://github.com/wrogistefan/enigma_m4/blob/240eb9c/docs/engineering/ENIGMA_STEPPING_ANALYSIS.md). Fonte sul progetto; l'analisi identifica le fonti meccaniche.

Fonti del repository controllate il 28 dicembre 2026. Ricordi personali e registrazioni Git sono tipi diversi di testimonianza. Testo elaborato redazionalmente con assistenza AI dal racconto dell'autore; non è una trascrizione letterale.
