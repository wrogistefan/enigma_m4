---
locale: "en"
title: "Why I wrote an Enigma simulator"
subtitle: "From a C++ course assignment around 2004–2005 to returning with Python twenty years later."
description: "My Enigma simulator began as a C++ assignment. After twenty years I returned with Python, historical examples and tests that demanded a more accurate model."
series: "Series C · Building a simulator · C01"
contents: "In this article"
keywords:
  [Enigma simulator, learning Python, C++, compatibility tests, double-stepping]
---

My first Enigma simulator was an introductory programming assignment. It was around 2004–2005, and I wrote it in C++. I used a publicly available mathematical model of the machine. I passed the assignment. Only later, after reading more about Enigma and checking results, did I discover how heavily simplified that model was. [S1](#s1)

This is the beginning of a project, not the story of a finished product. About twenty years separated the first program from the present project. When I decided to return to programming and learn Python, Enigma immediately came to mind as an unfinished subject to revisit. [S1](#s1)

## Passing an assignment was not a compatibility test

The first program met the assignment requirements but failed standard tests that I subsequently tried. Those are different criteria: completing an exercise and reproducing a particular machine's behaviour. Transforming letters according to a chosen formula was not sufficient. [S1](#s1)

I will not name the exact early model or first failing test here. The present project history does not verify them. I remember the discrepancy and leaving the program aside; I cannot responsibly reconstruct a more precise chronology after so long. [S1](#s1)

For someone learning programming, this distinction matters. A correct implementation of a simplification can still fail to represent the device. Looking for a typo is then insufficient: the description of what the program should reproduce needs another look.

## Returning with Python

About twenty years later I wanted to program again and learn Python. I returned to Enigma, revisiting a problem I had left with inconsistent results. [S1](#s1)

The current repository's first recorded commit is dated **20 December 2025**. It contains the initial structure and README. It does not prove that I wrote the first line of the new version on that exact day. Separating a memory from a repository record makes the account more accurate. [S2](#s2)

The project supplied a concrete learning subject: describe a component, represent it in Python and compare its behaviour with an expected result. For the machine itself, start with the [Enigma foundations](/learn/enigma/) and the [step-by-step signal journey](/learn/how-did-enigma-work-step-by-step/).

## Historical examples and the double step

Tests with historical message examples brought further failures. Along that path I learned about **double-stepping**, the middle rotor's double step. That is part of my recollection; I am not identifying one test found today as the exact moment of discovery. [S1](#s1)

The repository does establish a specific point: on **21 December 2025**, stepping code and `test_forced_double_step` were added. The test checks behaviour with the middle rotor at its own notch. That conclusion comes from the actual change, not merely its commit title. [S3](#s3)

Double-stepping does not mean moving the middle rotor twice during one keypress. It means that the middle rotor can advance on two successive keypresses. Today's `test_successive_keypress_double_step` checks the exact successive positions. Merely checking that a rotor moved would be weaker. [S4](#s4)

A full mechanical explanation belongs in a separate lesson. Here the lesson for implementation is that wiring tables alone do not describe the machine: the model also needs the correct stepping behaviour.

## Why I will not call it perfectly accurate

The first double-stepping implementation did not end verification. In December 2026, more precise regressions accompanied corrections for simultaneous neighbouring notches and both turnover notches of naval rotors. This was a later stage than the 2025 implementation; they should not be collapsed into one event. [S4](#s4)

The present version seems historically accurate to me. A project description should nevertheless say which behaviour has been checked and what the results cannot establish. Exact position tests and comparisons with an independent simulator provide stronger evidence than recovering text through the reverse operation alone. They do not prove equivalence to every surviving machine, variant or operating procedure. [S4](#s4)

Nor does building a simulator mean breaking historical ciphers. Reproducing a machine with known settings is a different task. The [history of reading Enigma traffic](/learn/was-enigma-really-broken/) provides the broader context.

## Why tell this story?

The story began with learning programming and returns to it. The language changed and years passed, but the question remains concrete: does my program's result correspond to what I am trying to reproduce?

I am opening Series C with this journey before moving into code. Later articles can explain rotor modelling, stepping and compatibility tests. They concern an educational historical simulator, not protection for modern data.

## Takeaways

- The first version was C++, around 2004–2005. [S1](#s1)
- Passing an assignment and matching a device are different criteria.
- The present repository's first recorded commit is 20 December 2025. [S2](#s2)
- Stepping needs more than a wiring table.
- Tests should check exact results and state, not just a change. [S4](#s4)
- Tested compatibility has a defined scope.

## Frequently asked questions

### Was the first version written in Python?

No. I wrote it in C++ around 2004–2005 and returned while learning Python. [S1](#s1)

### When did the current repository begin?

Its first recorded commit is dated 20 December 2025; this does not date earlier private experiments. [S2](#s2)

### Does double-stepping mean two moves in one keypress?

No. The middle rotor can move on successive keypresses. The repository checks literal successive positions. [S4](#s4)

### Do passing tests establish perfect historical accuracy?

No. They verify the tested cases and configurations, not every machine or procedure. [S4](#s4)

## Sources

<span id="s1"></span>

**S1.** Łukasz Perek, author's account supplied 28 December 2026. Personal recollections of C++, approximate dates, the pause, Python and discovering double-stepping; not documentation of the old program.

<span id="s2"></span>

**S2.** Enigma M4 repository, [initial commit](https://github.com/wrogistefan/enigma_m4/commit/016a9c0116c09d05f3167fef38430f033b9bd5ae), 20 December 2025. Primary evidence for the repository's history.

<span id="s3"></span>

**S3.** Enigma M4 repository, [stepping code and test](https://github.com/wrogistefan/enigma_m4/commit/4baf986d41398d34aabdf1abcbd2253c0c9fe371), 21 December 2025; `tests/test_machine.py`, `test_forced_double_step`.

<span id="s4"></span>

**S4.** Enigma M4 repository, 8 December 2026: [mechanical regressions](https://github.com/wrogistefan/enigma_m4/blob/240eb9c/tests/test_stepping_fidelity.py), `test_successive_keypress_double_step`, and [analysis and verification limits](https://github.com/wrogistefan/enigma_m4/blob/240eb9c/docs/engineering/ENIGMA_STEPPING_ANALYSIS.md). Evidence about the project; mechanical references are identified in the analysis.

Repository sources checked 28 December 2026. Personal memories and Git records are different kinds of evidence. This article was editorially prepared with AI assistance from the author's account; it is not a verbatim transcript.
