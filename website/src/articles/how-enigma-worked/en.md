---
locale: en
title: How Did Enigma Work Step by Step?
subtitle: Follow a single keypress through the machine, from the keyboard to the illuminated letter.
description: Follow an Enigma keypress through the plugboard, rotors and reflector, and discover why its encryption changed with every letter.
series: "Series B · How Enigma Worked · 01"
contents: On this page
keywords:
  [
    Enigma machine,
    how Enigma worked,
    Enigma step by step,
    Enigma rotors,
    Enigma plugboard,
    Enigma reflector,
    rotor stepping,
  ]
---

Press a letter on Enigma’s keyboard, and another letter lights up above it. Write down that illuminated letter, press the next key, and continue. From the operator’s perspective, encryption happened one character at a time.

Inside the machine, each keypress combined mechanical movement with an electrical circuit. The movement changed the arrangement of the rotors. The circuit then connected the pressed key to a lamp through the machine’s wiring. [1](#source-1)

Enigma was a family of cipher machines used by German armed forces during the Second World War. A **cipher** transforms a readable message, called **plaintext**, into an encrypted message, called **ciphertext**. Understanding that transformation helps explain both Enigma’s strength and the restrictions built into its design. [2](#source-2)

This article follows a standard three-rotor military Enigma with a plugboard. Other versions differed. The naval M4, for example, added a fourth rotor that remained stationary during typing. We will leave those variations aside and follow the three-rotor machine from keyboard to lamp. [3](#source-3)

## The Main Parts of the Machine

### Keyboard: choosing the input

The keyboard had 26 letter keys. Pressing one selected the letter to be processed.

Unlike an ordinary typewriter, the standard lampboard machine did not print the result. A keypress operated a mechanical linkage and an electrical switch. The keyboard was therefore more than an input panel: it helped coordinate the movement and electrical operation of the machine. [4](#source-4)

### Lampboard: showing the result

Above the keyboard was a panel containing illuminated letters. This **lampboard** displayed the output: when the circuit was completed, one lamp lit up.

The operator, or an assistant, recorded the illuminated letter. During encryption, that letter became part of the ciphertext. During decryption, the lamps showed the recovered plaintext.

The distinction between input and output matters. The pressed key identified the letter being processed; the illuminated lamp identified the result. [5](#source-5)

### Plugboard: exchanging pairs of connections

The plugboard was a panel of sockets on the front of the military machine. Cables connected selected pairs of letters.

Suppose a cable connected A and G. An input at A would be redirected to the connection for G, while an input at G would be redirected to A. A letter without a cable connection passed through unchanged at this stage.

The plugboard also acted on the returning signal before it reached the lamps. It therefore affected both sides of the rotor circuit.

A cable did not mean that pressing A would simply light G. The signal still had to travel through the rest of the machine. The cable changed its route into and out of that circuit. [6](#source-6)

### Rotors: wired wheels that changed position

A **rotor** was a wheel with 26 electrical contacts on each side. Internal wires connected the contacts on one side to those on the other in a scrambled arrangement.

Three rotors sat beside one another. The signal passed through their wiring in sequence, so the output from one became the input to the next.

Rotating a wheel changed how its contacts lined up with the surrounding connections. Its internal wires remained fixed; their alignment changed.

Think of turning a stencil over a row of marked positions. The stencil itself stays the same, but different openings line up with different marks. That is an analogy for alignment, rather than a description of Enigma’s physical construction. [7](#source-7)

### Reflector: sending the signal back

At the left of the rotor stack was the **reflector**. Its contacts were connected in pairs, sending the signal back through the rotors along another route.

This arrangement gave the standard machine two important properties. Encryption could be reversed using the same machine settings, and no letter could encrypt to itself.

That second property applied to the complete circuit. An individual rotor could leave a particular connection unchanged, but the complete machine could not turn plaintext A into ciphertext A. [1, original pp. 2–3](#source-1)

## What Happens When You Press a Key?

Let us use a reproducible demonstration.

We will place rotors **I, II and III from left to right**, use the standard wide **reflector B**, set all three alphabet rings to **A**, and begin with **A A A** showing in the windows. The plugboard will have no cables.

These are deliberately simple demonstration settings, not a claim about a historical message or wartime key. The results below were calculated using the documented rotor and reflector wiring. [4, rotor wiring tables](#source-4)

### 1. The operator presses A

The key begins moving the stepping mechanism. For this first keypress, the right-hand rotor advances one position, changing the window display from **A A A** to **A A B**.

The movement happens **before** the electrical circuit processes the letter. The result therefore uses the new rotor position, not the position visible before the key was pressed. [8, “A Brief Description of the Enigma Machine”](#source-8)

### 2. The keyboard switch completes the circuit

As the key is fully depressed, its switch connects the electrical supply to the selected input.

The machine does not examine the meaning of A or recognize it as part of a word. It responds to a physical connection. Letters are labels that allow people to use and record the results of that circuit. [4, wiring diagram](#source-4)

### 3. The signal reaches the plugboard

Our demonstration has no plugboard cables, so the signal passes through the A connection without being exchanged with another letter.

With cables installed, the plugboard could redirect it before it reached the rotors. Leaving the board empty makes this example easier to follow without removing the rotor mechanism itself. [6](#source-6)

### 4. The signal passes through the rotors

A fixed connector called the **entry wheel** carries the signal into the rotor assembly.

Viewed from the operator’s position, the signal travels through the **right-hand rotor, middle rotor and left-hand rotor**. In our example, that means III, then II, then I.

Each wheel routes the current through its internal wiring to a contact on the other side. The three wheels act together: changing one wheel’s position changes how it connects with the rest of the assembly. [7, circuit diagram](#source-7)

### 5. The reflector redirects the signal

The signal reaches the reflector, which connects its arrival contact to a different contact.

It now has a route back through the rotor assembly. The reflector is an electrical connection, not a mirror that sends the signal backwards along exactly the wire it arrived on. [7](#source-7)

### 6. The signal returns through the rotors

The return journey passes through the **left-hand, middle and right-hand rotors**.

The current follows the wiring in the reverse direction, but it does not simply cancel the outward journey. The reflector has redirected it to a different starting connection for that return trip. [5](#source-5)

### 7. The signal passes through the plugboard again

After leaving the rotor assembly through the entry wheel, the signal reaches the plugboard a second time.

A connected pair could exchange its route again. With no cables installed, our demonstration’s returning connection remains unchanged. This second passage is easy to overlook when imagining the machine as a one-way chain. [5](#source-5)

### 8. The B lamp lights

For the specified settings and first keypress, the completed circuit lights **B**. The operator records B as the ciphertext equivalent of this particular A.

Releasing the key extinguishes the lamp. The rotors remain in their new positions, ready for the next keypress; holding a key down does not make the machine cycle continuously through letters. [4, wiring diagram](#source-4)

The complete route was:

**Keyboard → plugboard → entry wheel → rotors → reflector → rotors → entry wheel → plugboard → lampboard.**

## Why the Encryption Changes Every Time

Imagine a simple substitution cipher that always replaces A with D. Five consecutive As would become five consecutive Ds. The substitution remains fixed throughout the message.

Enigma changed its electrical arrangement as the operator typed. This made a letter’s result depend on the machine’s position in the sequence, rather than on one permanent replacement alphabet. [1](#source-1)

### The keypress advances the mechanism

In the standard three-rotor mechanism, the right-hand rotor stepped on every complete keypress. Notches and mechanical levers controlled when the other rotors advanced.

A useful first impression is that the right-hand wheel moves most often, while the others move less frequently. However, the mechanism did not behave exactly like a car’s mileage counter.

The middle rotor could advance on two consecutive keypresses during a turnover sequence. This is called **double stepping**: two steps on successive keypresses, not a jump of two positions during one press. [9, pp. 47–50](#source-9)

You do not need to memorize that sequence yet. The essential point is that the movement followed mechanical rules. It was not a fresh random shuffle after each letter.

### Repeating A produces changing results

Continue our demonstration without resetting the machine:

| Keypress | Plaintext | Ciphertext |
| -------- | --------- | ---------- |
| 1        | A         | B          |
| 2        | A         | D          |
| 3        | A         | Z          |
| 4        | A         | G          |
| 5        | A         | O          |

**AAAAA → BDZGO**

The input stays the same, but the rotor positions advance. Each result must be understood in the context of its keypress.

This does **not** mean that every repeated plaintext letter must produce a different ciphertext letter. Output letters can recur. The important distinction is that Enigma did not obey a fixed rule such as “A always becomes B.”

Nor did movement make the machine unpredictable to someone who knew its complete starting configuration. Resetting that configuration and repeating the same input reproduced the same sequence. [4, wiring tables; calculated demonstration](#source-4)

### Why decryption could use the same machine

The returning circuit made Enigma **reciprocal**: at a particular rotor position, a connection that transformed A into B also transformed B into A.

For our demonstration, resetting to the original settings and entering **BDZGO** recovers **AAAAA**.

Resetting is essential. Typing B immediately after encrypting the first A would advance the machine again. To reverse a message, the receiving machine had to reproduce the sender’s sequence of positions. [1, original pp. 2–4](#source-1)

## Why Enigma Was So Difficult to Break

The difficulty came from combining changing substitutions with several adjustable settings.

### Many possible starting configurations

An operator could select and arrange rotors, adjust their alphabet rings, set the starting window positions and connect plugboard pairs.

Three windows, each with 26 possible positions, give **17,576 possible window displays**. That is a count of possible displays—not a claim that the stepping mechanism visited every one before repeating.

The plugboard added an especially large number of possibilities. With exactly ten connected pairs, there are about **150 trillion possible pairings**. This figure describes the plugboard alone under that condition; it is not a universal total for every Enigma model or procedure. [10, plugboard combinations and rotor settings](#source-10)

A large collection of possible settings made a straightforward search difficult. It did not prove that every possible attack would have to test them individually.

### The visible letters were not the whole setting

The alphabet ring could be adjusted relative to a rotor’s wired core. This **ring setting** was distinct from turning the assembled wheel to show a chosen letter in its window.

Consequently, a photograph showing three window letters would not, by itself, reveal everything needed to reproduce the machine’s operation. The rotor identities, their order, ring settings and plugboard connections also mattered. [5, “The Ring Setting”](#source-5)

### Settings belonged to operating procedures

German Army and Air Force key sheets prescribed settings for particular networks and dates. Message procedures also established the rotor positions used for individual messages.

Those procedures changed over time and differed between services. It would therefore be misleading to describe Enigma as having one universal password that every German operator used for an entire day.

The receiver needed the appropriate shared settings and the correct message procedure, rather than merely access to an Enigma machine. [11](#source-11)

### Changing substitutions complicated the evidence

In a fixed substitution, the same plaintext letter always contributes to the count of one corresponding ciphertext letter. Enigma spread a repeated plaintext letter across changing outputs.

A reader looking at the ciphertext could not simply make one replacement table and apply it unchanged from beginning to end.

Yet complexity did not mean invulnerability. The machine’s construction imposed rules, and its operators worked within procedures that could introduce weaknesses. The reflector’s prohibition on a letter encrypting to itself is one example of a restriction rather than an extra freedom. [7, weaknesses](#source-7)

Our companion article, [“Was Enigma Really Broken?”](/learn/was-enigma-really-broken/), explains why understanding a machine and gaining continuing access to its messages were different achievements. You can also explore the [Enigma foundations lesson](/learn/enigma/).

## Key Takeaways

- Enigma combined an electrical circuit with a mechanical stepping mechanism.
- The rotors moved before the circuit produced the result of a keypress.
- The plugboard exchanged selected pairs of connections on both the outward and return journeys.
- The signal travelled through the rotors, reached the reflector and returned through the rotors.
- In the standard machine described here, a letter could never encrypt to itself.
- Changing rotor positions prevented one fixed substitution from applying throughout a message; individual ciphertext letters could still repeat.
- Decryption required the appropriate configuration and starting position so the machine reproduced the sender’s sequence.

## What’s Next?

We have followed the complete journey from key to lamp. Next, **“Rotors: The Heart of Enigma”** will examine a single rotor more closely: its internal wiring, its alphabet ring and the changing connections created when it turns.

## Frequently Asked Questions

### Did the rotors move before or after encryption?

They stepped before the electrical circuit produced the output letter. Our first demonstration keypress therefore uses AAB, although the initial display was AAA. [8](#source-8)

### Did a repeated letter always give a different result?

No. The mechanism changed the substitution as the operator typed, but output letters could recur. The five different outputs in AAAAA → BDZGO illustrate one particular starting configuration. [4](#source-4)

### Why did the signal pass through the plugboard twice?

The plugboard connected the keyboard and lamp circuits to the rotor assembly. The signal passed through it on the way to the rotors and again after returning from them. [6](#source-6)

### Could the same machine decrypt a message?

Yes, with the appropriate configuration and starting position. Resetting our demonstration and entering BDZGO gives AAAAA; continuing from the encryption’s final position would not reproduce that sequence. [1](#source-1)

## Bibliography

### Primary sources

<span id="source-1"></span>

1. Alan M. Turing. _Turing’s Treatise on Enigma_, chapter 1, original pp. 1–4. Wartime manuscript; edited by Ralph Erskine, Philip Marks and Frode Weierud, 1999. NARA, RG 457, NSA Historical Collection, Box 201, no. 964. [Transcription](https://cryptocellar.org/turing/turchap1.pdf).

### Academic and government publications

<span id="source-9"></span> 9. David H. Hamer. “Enigma: Actions Involved in the ‘Double Stepping’ of the Middle Rotor.” _Cryptologia_ 21(1), 1997, pp. 47–50. DOI: 10.1080/0161-119791885779. [Author manuscript](https://doranchak.github.io/intelligenia.org/downloads/rotors1.pdf).

<span id="source-10"></span> 10. A. Ray Miller. _The Cryptographic Mathematics of Enigma_. Revised edition, 2019. NSA, Center for Cryptologic History. Sections on plugboard combinations and rotor settings. [Government edition](https://www.govinfo.gov/content/pkg/GOVPUB-D-PURL-gpo252341/pdf/GOVPUB-D-PURL-gpo252341.pdf).

### Institutions and specialist technical studies

<span id="source-2"></span> 2. National Museums Scotland. [“The Role of the Enigma Encoding Machine in World War 2”](https://www.nms.ac.uk/discover-catalogue/the-role-of-the-enigma-encoding-machine-in-world-war-2).

<span id="source-3"></span> 3. Crypto Museum. [“Enigma M4”](https://www.cryptomuseum.com/crypto/enigma/m4/index.htm).

<span id="source-4"></span> 4. Dirk Rijmenants. [“Technical Details of the Enigma Machine”](https://www.ciphermachinesandcryptology.com/en/enigmatech.htm). Wiring diagram, rotor wiring tables and rotor construction.

<span id="source-5"></span> 5. Tony Sale. [“The Components of the Enigma Machine”](https://codesandciphers.org.uk/enigma/enigma2.htm). Circuit and ring setting.

<span id="source-6"></span> 6. Tony Sale. [“The Plug Board”](https://codesandciphers.org.uk/enigma/plugbd.htm).

<span id="source-7"></span> 7. Crypto Museum. [“Enigma Explained”](https://www.cryptomuseum.com/crypto/enigma/working.htm). Circuit diagram, rotor wiring and design restrictions.

<span id="source-8"></span> 8. Frank Carter. [“The Turing Bombe”](https://museum.cs.auckland.ac.nz/rutherfordjournal/article030108.html). _The Rutherford Journal_, vol. 3, 2010. “A Brief Description of the Enigma Machine.”

<span id="source-11"></span> 11. Dirk Rijmenants. [“Enigma Message Procedures”](https://www.ciphermachinesandcryptology.com/en/enigmaproc.htm).

Online sources consulted 10 December 2026. Undated web pages are identified by author or institution and title; no publication date is inferred.
