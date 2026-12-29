## 1. Goal and preparation

After this lesson, you should be able to distinguish initial and final positions and explain why recovering a message requires reproducing the complete initial configuration. Start with the [repeated-letter experiment](/learn/practice/repeated-letters/). No programming is required.

Use the [Windows application](/projects/) or examine the tables and hidden answers without installing anything. This exercise does not yet include an interactive browser simulator. All texts are synthetic. Historical Enigma is not protection for modern data.

## 2. Predict before testing

Imagine processing `HELLOWORLD` from windows AAA. After ten letters, the windows show AAK. You want to recover the message from the output. Which start would you choose: original AAA, final AAK or one-step-shifted AAB? [2](#source-2)

Write your choice and reason on paper. Should the machine reproduce the earlier states or continue from where it finished? You do not need to guess the letters of the incorrect outputs: this tests your understanding of state, not your memory for ciphertext.

## 3. Run three comparable trials

Select M3, reflector B, an empty plugboard and disable grouping. From left to right, use rotors I–II–III, rings AAA and positions AAA. Application fields use **right-to-left order**: rotors `III,II,I`, rings `0,0,0`, positions `A,A,A`. Enable the processing trace. [2](#source-2)

1. Process `HELLOWORLD`. Record `ILBDAAMTAZ` and final windows AAK, or `K,A,A` in application order.
2. Enter `ILBDAAMTAZ` as the input of a new operation. **Keep the initial positions `A,A,A`.** This application starts each independent operation from the configured beginning; reported final positions do not replace that field. You do not need to press the button that resets all settings.
3. Reuse the same input but set the start to `K,A,A`. You are deliberately testing the idea of starting from the previous end.
4. For the last trial, set `B,A,A`, meaning windows AAB from left to right. Change nothing except positions. Record all three results. [2](#source-2)

<details>
<summary>Compare the three starting points</summary>

Every row uses input `ILBDAAMTAZ`. Windows in the table are written from left to right. [2](#source-2)

| Start | Output     |
| ----- | ---------- |
| AAA   | HELLOWORLD |
| AAK   | BRAFMCNIPN |
| AAB   | OBCIWCNHTY |

Only reproducing the original start recovered this message. If your results differ, check settings and their direction before changing another variable.

</details>

## 4. Why does it work?

At a fixed position, the connection is reciprocal: if H gives I, I gives H at that same position. [1](#source-1) For a message, reproduce the corresponding sequence of states rather than start after its end. These are the first three steps of our example; windows are left to right, after movement. [2](#source-2)

| Step | Windows | First trial | Recovery |
| ---- | ------- | ----------- | -------- |
| 1    | AAB     | H → I       | I → H    |
| 2    | AAC     | E → L       | L → E    |
| 3    | AAD     | L → B       | B → L    |

Both operations start at AAA and reach matching states for successive letters. Starting at AAK takes the next step from AAK instead of the first step from AAA. You do not automatically reverse the rotors or the text order. [2](#source-2)

Matching windows are insufficient if you change rings, model, rotor types or order, reflector or plugboard. They stay identical throughout this lesson. Results describe these exact settings, not every machine variant.

## 5. Apply the rule to a new start

Someone changed only the start to **AAB left to right** (`B,A,A` in the application) and processed `HELLOWORLD`, obtaining `PCDUKQQDPF`. Before testing, specify the configuration that recovers the message. Should you return to AAA or to the beginning of this new operation? Explain your choice. [2](#source-2)

<details>
<summary>Check the transfer-task solution</summary>

Enter `PCDUKQQDPF` with positions `B,A,A`, keeping every other setting unchanged. The result is `HELLOWORLD`. Returning to AAA here gives `LRJRVFWUUQ`. The rule is “reproduce this operation's beginning”, rather than “always use AAA”. [2](#source-2)

A complete answer identifies the new start, preserves the other settings and explains that successive letters must meet corresponding states. Knowing the text `HELLOWORLD` alone is not enough.

</details>

## 6. What will you take forward?

- The beginning reproduces an operation; the end describes the state after processing.
- A new operation in this application starts at configured positions, rather than automatically continuing from the previous end.
- The same processing operation recovers text with a matching complete initial configuration.
- Change one condition at a time and state the direction of settings.
- Next, read [about rotor movement in the foundations lesson](/learn/enigma/). Compare the state before and after a keypress before moving on to double-stepping.

## Sources and limits

<p id="source-1">[1] Alan M. Turing, <a href="https://cryptocellar.org/turing/turchap1.pdf">Turing’s Treatise on Enigma, Chapter 1</a>, original p. 2, reciprocity at the same position. Transcription: Ralph Erskine, Philip Marks and Frode Weierud, 1999; NARA, RG 457, Box 201, Nr. 964. Accessed 2026-12-29. Not the source for our software outputs.</p>

<p id="source-2">[2] Enigma M4 project, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/service.py">process_message</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/config.py">MachineConfig</a>, <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/src/enigma/desktop/app.py">application handling</a> and <a href="https://github.com/wrogistefan/enigma_m4/blob/f3a46941e0f3ac8ef285f98408b7fac778e29f30/tests/test_service.py">independent-operation test</a>. Accessed and trials reproduced locally on 2026-12-29. Examples describe this simulator, not historical transmission procedures. Recovering one message proves neither complete historical fidelity nor cipher security.</p>

Prepared with AI assistance from the cited sources and reproduced trials. Duration is an estimate; compare your predictions with the tables without installing anything.
