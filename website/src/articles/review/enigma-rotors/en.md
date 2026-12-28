---
locale: "en"
title: "Rotors: the heart of Enigma"
subtitle: "What moved, what stayed fixed, and why a window letter did not describe the whole setting."
description: "Understand Enigma's rotor wiring, position, ring setting and notch. Distinguish rotation, Ringstellung and the stationary Greek rotor in M4."
series: "Series B · How Enigma worked · Rotors"
contents: "In this article"
keywords: [Enigma rotors, Ringstellung, rotor position, Enigma M3, Enigma M4]
---

Look at the letters in Enigma's windows. At least one changes when a key is pressed. Those letters describe only part of the configuration: the marked rings' positions relative to the machine. Inside are wired cores, whose relationship to those rings can be adjusted separately. [S1, pp. 3–5](#s1)

Our [step-by-step article](/learn/how-did-enigma-work-step-by-step/) followed the whole circuit. Here we distinguish rotor choice, order, window position and ring setting. The scope is military machines with three stepping rotors and M4, not every member of the Enigma family.

## A rotor combines mechanics and electricity

The moving rotors discussed here have 26 spring contacts on the right and 26 flat contacts on the left. Each contact on one face is internally wired to exactly one on the other. Adjacent components meet through these contacts to form a circuit. **Walze** is the German term for a rotor. [S1, pp. 2–3](#s1); [S2, “The Rotors”](#s2)

The wiring can be described as a **permutation**: an arrangement using each of the 26 output points exactly once. This describes connections, not a computer inside the machine evaluating a formula. Real current passes through wires. A simulator expresses the same relationships through data and program operations. [S1, pp. 2–3](#s1)

Normal rotation does not reconnect the internal wires. It turns the component so that different core contacts meet particular positions on its neighbours. The existing network changes orientation inside the machine; the network within the core remains fixed. [S1, pp. 3–5](#s1)

<div data-review-media="rotor-photo"></div>

## Rotor type, order and window letter

**I, II and III** identify rotor types with different connections. A window letter such as **A** indicates position, not type: rotor III can be set to A or placed elsewhere in the stack. These are separate configuration choices. [S2, “The Rotors”, “Rotor Wiring Tables”](#s2)

Order must have a stated direction. We use **right, middle and left**, viewed from the operator's position. Left-to-right and right-to-left lists describe the same physical stack in opposite orders. Our simulator labels its input convention; check that label before comparing examples.

The written order is also distinct from the signal's journey. Toward the reflector the signal crosses the rotors right to left, then returns left to right. One list of rotor names does not itself describe both passages. [S1, pp. 2–3](#s1); [S2, “Wiring Diagram”](#s2)

<div data-review-media="alphabet-rings"></div>

## What rotation changes

As a geometric analogy, imagine a marked reference circle beside a rotating core. Moving the core one step brings different points opposite the same reference positions. This is a teaching analogy, not an extra Enigma mechanism.

Both ends of the path matter: the contact where current enters the core and the exit's position relative to the next component. Shifting only the input in one's mental picture loses half the geometry. A wire still joins its original two core contacts, but both contacts now occupy a different angle. [S1, pp. 3–5](#s1); [S2, “Rotor Encryption Process”](#s2)

A wiring table therefore does not directly give the complete machine's result for a keyboard letter in every state. It describes one component in a reference orientation. Position, ring setting, surrounding components and the return journey all matter. [S2, “Rotor Wiring Tables”](#s2)

<div data-review-media="rotation"></div>

## Window position and Ringstellung

The **window position** is the visible marking. **Ringstellung**, the ring setting, describes the marked ring's relationship to the wired core. Adjust the ring relative to the core, then turn the whole rotor until the same letter reappears in the window: the visible letter can match while the core orientation differs. [S1, pp. 3–5](#s1)

Turning a rotor during use changes its current position. Adjusting its ring is a separate configuration operation. Neither operation changes the wires themselves. Treating a ring adjustment as rewiring creates a false picture of the mechanism. [S1, pp. 3–5](#s1); [S2, “The Rotors”](#s2)

Historical markings could use letters or numbers. This project's simulator uses zero-based rings: **0 corresponds to A**, 1 to B, and so on. That is our interface convention, not a universal historical form. Check whether a source writes its first setting as A, 01 or 0. [S2, “The Rotors”](#s2)

<div data-review-media="ring"></div>

## The notch and the neighbouring rotor

The marked ring also carries a notch involved in stepping. For these military rotors, ring markings and notch are linked; do not assume every Enigma variant used this construction. Changing the ring setting changes their relationship to the core. It does not simply shift the displayed turnover letter for the same rotor. Turing separates the window position from the core's position and explains the ring's role in turnover. [S1, pp. 3–5](#s1); [S2, “The Rotors”](#s2)

The pawl mechanism is not an ideal counter in which every wheel waits for a complete revolution of its right-hand neighbour. The middle rotor can step on two consecutive keypresses, the **double step**. We identify the effect here to avoid a misleading counter analogy; the full stepping sequence deserves a separate lesson. [S1, pp. 3–4, position examples](#s1)

## The return journey

After the reflector, the signal crosses the same wired rotors in the opposite direction. A single rotor's return path uses its connections in reverse. Applying its forward table a second time would describe the wrong direction. In a program the return passage uses the inverse relationship. [S1, pp. 2–3](#s1); [S2, “Wiring Diagram”](#s2)

A rotor and a reflector are different. A rotor has one output for each input but need not pair A with E and E with A in its directional table. The reflector joins its contacts in pairs. Reciprocity belongs to the complete circuit, not to an assumption that every individual rotor is a collection of reciprocal letter pairs. [S1, pp. 2–3](#s1); [S2, “The Reflector”](#s2)

## M4's fourth rotor

M4 combines three stepping rotors with a thin **Beta** or **Gamma** Greek rotor beside a thin reflector. The Greek rotor is set manually and is not advanced by the key-operated mechanism during a message. “Four-rotor Enigma” does not mean four automatically stepping wheels. [S2, “The Rotors”, “The Stepping Mechanism”](#s2)

Stationary does not mean electrically absent: the signal still passes through that component in both directions. “Rotor” names a component; “stepping while typing” describes its role in a particular model. A full M3/M4 comparison also needs the appropriate reflectors and procedures. [S2, “The Reflector”](#s2)

<div data-review-media="m4-windows"></div>

## An observation exercise

Use the desktop simulator and synthetic text such as `AAAAA`. Record model, rotor types and order, starting positions, rings, reflector and plugboard pairs. Observe the tool's stated order convention. The [foundations lesson](/learn/enigma/) provides background.

Repeat an operation twice, restoring identical initial settings each time. Then change just one ring setting and start again. Compare output and final positions. Changing one parameter helps isolate its role; the output does not replace understanding the mechanism. Do not assume every individual output letter must differ.

Final positions are not a full intermediate trace. The desktop application provides a separate stepping trace. Independent operations in this project start afresh from selected initial settings: processing again does not automatically continue the previous message. This describes our interface, not every historical operating procedure.

## Takeaways

- Wiring stays fixed while its orientation changes.
- Type, order, window position and ring setting are separate data.
- Ringstellung relates the marked ring to the core.
- Pawl stepping is not an ideal counter.
- The return path follows each rotor's connections in reverse.
- M4's fourth rotor remains in the circuit without stepping during typing. [S1](#s1); [S2](#s2)

## Frequently asked questions

### Does rotation rewire a rotor?

No. It changes fixed wiring's orientation relative to neighbouring contacts. [S1, pp. 3–5](#s1)

### Are window A and ring A the same setting?

No. One describes visible position; the other relates ring and core. Both are needed. [S1, pp. 3–5](#s1)

### Do all four M4 rotors step while typing?

No. Three step; the Greek rotor retains its manually selected position. [S2, “The Stepping Mechanism”](#s2)

### Does a single rotor table give Enigma's output?

No. It describes one component in a reference orientation, not the complete circuit and return path. [S1, pp. 2–3](#s1); [S2, “Rotor Wiring Tables”](#s2)

## Further reading

[The history of reading Enigma traffic](/learn/was-enigma-really-broken/) provides the wider historical setting for these components.

## Bibliography

<span id="s1"></span>

**S1.** Alan M. Turing, _Turing’s Treatise on Enigma_, chapter 1, original pp. 2–5. Wartime manuscript; edited by Ralph Erskine, Philip Marks and Frode Weierud, 1999. NARA, RG 457, NSA Historical Collection, Box 201, no. 964. [Transcription](https://cryptocellar.org/turing/turchap1.pdf). Machine description and mechanism only; attack methods are outside this article.

<span id="s2"></span>

**S2.** Dirk Rijmenants, _Technical Details of the Enigma Machine_. Publication date not stated. Sections “The Rotors”, “Rotor Wiring Tables”, “Rotor Encryption Process”, “The Reflector”, “The Stepping Mechanism”. [Author's technical account](https://www.ciphermachinesandcryptology.com/en/enigmatech.htm). Modern technical explanation, not a wartime document.

Online sources accessed 28 December 2026. Scope is the specified military models, not the whole Enigma family. The exercise is a modern illustration, not a reconstruction of a military communications procedure. Enigma is an educational historical tool, not modern data protection.
