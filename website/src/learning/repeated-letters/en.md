## 1. What will you investigate?

After this lesson, you should be able to explain why an input letter alone does not determine the result. You will distinguish five consecutive letters in one message from five separate operations starting in the same state.

It helps to know the keyboard, lamps and rotors from the [foundations lesson](/learn/enigma/). Use the [Windows application](/projects/) or follow the experiment through the table below. This page does not yet contain an interactive browser simulator. All example messages are synthetic. Historical Enigma is not protection for modern data.

## 2. Predict first

Imagine processing `AAAAA` in one operation. Would you expect five identical output letters? Write down your prediction and a short reason on paper before running it.

Then predict a second case: process a single `A` five times, always from the same initial settings. What should stay the same? You do not need to know the actual output letter yet.

## 3. Set up a reproducible experiment

Select M3, reflector B and an empty plugboard. From left to right, use rotors I–II–III, windows AAA and rings AAA. This application's fields use **right-to-left order**: rotors `III,II,I`, positions `A,A,A`, rings `0,0,0` (0 means A). Disable grouping and enable the processing trace. Keep the other settings unchanged between trials. [2](#source-2)

1. Enter `AAAAA` and run one processing operation.
2. Compare the output and trace with the table. If they differ, first check rotor order, model and settings.
3. Replace the message with a single `A` and run five separate operations. In this project, each starts from the configured initial positions; the output field is replaced. Record each result separately. [2](#source-2)

<details>
<summary>Check both results</summary>

One operation: `AAAAA → BDZGO`. Five independent operations: `A → B` each time. Written together, those separate results are `BBBBB`. This compares two ways of running the simulator, not two historical message-transmission procedures. [2](#source-2)

</details>

## 4. Read the trace

The table shows windows **from left to right**, as viewed on the machine. Ring settings and internal wiring stay unchanged in this trial. This is a simulator example, not a historical message. [2](#source-2)

| Step | Before | After movement | Input | Output |
| ---- | ------ | -------------- | ----- | ------ |
| 1    | AAA    | AAB            | A     | B      |
| 2    | AAB    | AAC            | A     | D      |
| 3    | AAC    | AAD            | A     | Z      |
| 4    | AAD    | AAE            | A     | G      |
| 5    | AAE    | AAF            | A     | O      |

On the historical machine, movement preceded the electrical result. [1](#source-1) In our example, the first `A` is therefore processed at AAB, the second at AAC. The rotor's position changes; its internal wires do not. Only the right rotor moves during these five steps. This short interval does not show that the others never move. [2](#source-2)

Explain the difference between the two trials in one sentence using **“initial state”** and **“next step”**. Copying `BDZGO` alone does not explain the result.

## 5. Change a condition

Keep the rotors, rings, reflector and plugboard unchanged. Start with windows **AAB from left to right** — enter **`B,A,A` right to left** in the application. Process `AAAAA` in one operation again. Before running it, predict the first output letter and explain it using the table. [2](#source-2)

<details>
<summary>Compare your reasoning with the answer</summary>

The first letter is `D`: after the first movement, the windows are AAC, the state in the table's second row. The full output is `DZGOW`. You cannot read the final `W` from the five displayed rows; you need another trial or an additional trace step. [2](#source-2)

A complete answer identifies the state after movement and explains why it matches the second row. If you guessed the letter, revisit the distinction between the starting position and the position when the lamp lights.

</details>

## 6. What will you take forward?

- Output depends on input and machine state, rather than the letter alone.
- One message passes through successive states; an independent operation in this project starts at the configured initial position.
- A changed state does not guarantee a different output letter at every step. With 30 input letters `A`, the output contains `B` at positions 1 and 13, among others. [2](#source-2)
- State the direction of settings explicitly: the table and application fields use opposite orders.
- Next, read [about the rotors](/learn/enigma-rotors/) and distinguish rotating a whole rotor from setting its ring. Do not change both in a single experiment.

## Sources and limits

<p id="source-1">[1] Alan M. Turing, <a href="https://cryptocellar.org/turing/turchap1.pdf">Turing’s Treatise on Enigma, Chapter 1</a>, “A description of the machine”, original p. 1. Transcription: Ralph Erskine, Philip Marks and Frode Weierud, 1999; NARA, RG 457, Box 201, Nr. 964. Accessed 2026-12-29. Source for movement before the electrical result, not for the software trials.</p>

<p id="source-2">[2] Enigma M4 project, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/service.py">process_message</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/tests/test_service.py">baseline vector and trace test</a> and <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/docs/USER_MANUAL.md">user manual</a>. Accessed and trials reproduced locally on 2026-12-29. Results describe the stated settings; they do not prove all variants correct or the cipher secure.</p>

Prepared with AI assistance from the cited sources and reproduced trials. Duration is an estimate; you can work without installing anything by comparing predictions with the table and answers.
