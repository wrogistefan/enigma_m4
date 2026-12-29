## 1. What will you predict?

After this lesson, you should be able to identify two successive keypresses that move the middle rotor and distinguish them from two moves during a single keypress. You will also explain why simple counter-style carrying does not reproduce this sequence.

Start with the [initial-state lesson](/learn/practice/initial-state/). Use the [Windows application](/projects/) or examine the tables and answers without installation. This page does not yet have an interactive browser simulator. Our text is synthetic; Enigma is not protection for modern data.

The scope is M3 with rotors I–II–III from left to right. Source [1](#source-1) describes the historical pawl mechanism; the exercise's specific states are checked against the project's implementation and tests [2](#source-2). Do not apply these same turnover letters to an arbitrary rotor set.

## 2. Predict first

Start at windows **ADU from left to right**. Write down the next three states for three keypresses. Hint: the first two are ADV and AEW. Would your third state be AEX or BFX? Explain your choice before opening the table. [2](#source-2)

A simple counter analogy might suggest that the middle position stays unchanged for a while after a carry. Treat this as a hypothesis to test, rather than a rule for Enigma.

## 3. Run one continuous trial

Select M3, reflector B, an empty plugboard and rings AAA. Application fields run **right to left**: rotors `III,II,I`, rings `0,0,0`, positions `U,D,A`. Disable grouping and enable the trace. Process `AAA` in one operation. Do not run three independent single-`A` operations: each would start again at ADU. [2](#source-2)

<details>
<summary>Compare the three steps with your prediction</summary>

Windows are written from left to right. “Before” is the state used to decide the next movement. [2](#source-2)

| Keypress | Before | After movement |
| -------- | ------ | -------------- |
| 1        | ADU    | ADV            |
| 2        | ADV    | AEW            |
| 3        | AEW    | BFX            |

The middle rotor changes D to E on the second keypress and E to F on the third. These are successive keypresses, each moving it one position. This trial's letter output is `EQI`, but the task primarily concerns rotor states. [2](#source-2)

</details>

## 4. Explain from the pre-keypress state

In this exercise's model, right rotor III has turnover position V and middle rotor II has E. Check them **before movement**, rather than after advancing the first rotor. For this configuration, the implementation uses these rules: [2](#source-2)

- The right rotor advances on every keypress.
- The left advances if the middle shows E before movement.
- The middle advances if the right shows V **or** the middle shows E before movement. Even when both conditions hold, it advances only once.

At ADU neither turnover condition holds. At ADV the right is at V, so the middle also moves: D → E. The left stays at A because the decision was made with the middle at D. The next keypress starts at AEW: the middle is at E, so left and middle move while the right makes its usual step. The result is BFX. [2](#source-2)

Now explain in your own words why the third state is not AEX. Identify the middle E **before the third keypress**. Copying BFX is insufficient. These rules describe the mechanism's outcome for the selected model; they are not a drawing of its parts.

## 5. Change the start: two conditions together

Keep the configuration but start at **AEV left to right**, or `V,E,A` in the application field. The right now shows V and the middle E. Predict the first two post-movement states. Does the middle advance one position or two on the first keypress? Test with one operation on `AA`. [2](#source-2)

<details>
<summary>Check the changed-condition solution</summary>

The sequence is `AEV → BFW → BFX`. On the first keypress, left moves A → B, middle E → F, right V → W. Two true conditions do not mean two middle-rotor moves: the result is not BGW. On the second keypress from BFW, only the right advances. [2](#source-2)

A complete answer gives both states and explains that all decisions use the pre-movement state, with each rotor advancing at most once per keypress. The earlier double step involved two keypresses, rather than two steps in one.

</details>

## 6. What will you take forward?

- Evaluate conditions before carrying out any movement.
- The middle rotor's double step happens on successive keypresses.
- Two middle-rotor movement conditions do not add up to two advances.
- Do not model the rotors as a simple counter or omit the direction of window notation.
- Compare this with the [rotor article](/learn/enigma-rotors/). Separate changing position from changing the ring; the rings stay fixed throughout this trial.

## Sources and limits

<p id="source-1">[1] Alan M. Turing, <a href="https://cryptocellar.org/turing/turchap1.pdf">Turing’s Treatise on Enigma, Chapter 1</a>, original pp. 3–4, “Turnovers, Ringstellung, Window position, Rod position”. Transcription: Ralph Erskine, Philip Marks and Frode Weierud, 1999; NARA, RG 457, Box 201, Nr. 964. Accessed 2026-12-29. Mechanism description, not the source of our ciphertext.</p>

<p id="source-2">[2] Enigma M4 project, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/core/machine.py">EnigmaMachine.step</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/data/rotors.py">rotor data</a> and <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/tests/test_stepping_fidelity.py">successive-keypress and simultaneous-turnover tests</a>. Accessed and trials reproduced locally on 2026-12-29. The tables record synthetic software trials for the stated settings; they do not prove all variants correct or the cipher secure.</p>

Prepared with AI assistance from the cited sources and reproduced trials. Duration is an estimate; you can also complete the exercise by comparing your predictions with the tables.
