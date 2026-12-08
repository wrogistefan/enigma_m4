import type { EnigmaLesson } from "./types";

export default {
  title: "Enigma: from a keypress to a cipher",
  subtitle:
    "A short history, the electrical journey and the mechanical detail that breaks an odometer simulation.",
  entry: "Read: how Enigma works",
  meta: "Foundations · about 15 minutes · no programming required",
  contents: "On this page",
  goalsTitle: "After reading, you should be able to…",
  goals: [
    "Trace a signal through M3 and explain what M4 adds.",
    "Distinguish rotor order, starting positions and ring settings.",
    "Predict the middle rotor's double step and explain why reversibility alone does not validate a simulator.",
  ],
  headings: {
    history: "01 / A machine with a history",
    signal: "02 / What one keypress does",
    settings: "03 / Settings that are easy to confuse",
    mathematics: "04 / The mathematics needs a state",
    stepping: "05 / Why the rotors are not an odometer",
    practice: "06 / Check your understanding",
    sources: "Sources and further reading",
  },
  history: [
    {
      date: "1918 → 1920s",
      title: "Before the war: a commercial invention",
      body: "Arthur Scherbius filed a German patent application for a cipher apparatus on 23 February 1918. Commercial machines followed in the 1920s; military variants developed later. Enigma was a family of machines, not one unchanging wartime device.",
      refs: [1],
    },
    {
      date: "1932",
      title: "The Polish mathematical breakthrough",
      body: "Marian Rejewski reconstructed the military machine's wiring using permutation theory and material obtained through French intelligence. With Jerzy Różycki and Henryk Zygalski, he developed methods and tools to recover changing keys. Understanding the design and finding a particular message's settings are different achievements.",
      refs: [2, 3],
    },
    {
      date: "July 1939 → WWII",
      title: "Knowledge shared, work continued",
      body: "Polish specialists shared their results with British and French counterparts near Warsaw in July 1939. Wartime work continued across Allied teams. At Bletchley Park, the Turing–Welchman Bombe helped search for settings. There was no single magical solution for every network and every day.",
      refs: [3, 4, 10],
    },
    {
      date: "1942",
      title: "M4 changes the naval problem",
      body: "Four-wheel M4 entered operational U-boat use on 1 February 1942. It added a manually set Greek rotor and a thin reflector, while retaining three moving rotors. This was not a simultaneous replacement of every naval machine.",
      refs: [5],
    },
  ],
  signal: [
    "Enigma is electromechanical. Pressing a key first moves the appropriate rotors; only then does the electrical circuit select a lamp. The illuminated letter is the output, not a printed character. The next press uses a new state.",
    "The plugboard exchanges paired letters in both directions. The entry wheel (ETW) connects the keyboard side to the rotor stack. A rotor is a permutation of 26 contacts. On the way back, the signal follows the inverse wiring, not a second application of the forward mapping.",
    "The reflector pairs contacts and sends the signal back. With the same complete settings and initial positions, the same operation recovers plaintext. You must reset the starting state before a separate decryption; continuing from the encryption's final positions will not do.",
  ],
  diagramTitle: "Signal flow / M3",
  workedExample:
    "Worked example: I–II–III left to right, reflector B, rings AAA, initial windows AAA, no plugs. Press A: the windows become AAB before the signal flows. The two rows below list the successive letter values at the seven boxes in each diagram row; the lamp shows B.",
  diagramCaption:
    "Original logical flow diagram, not a physical wiring drawing. R, M and L mean right, middle and left as seen by the operator. Read both rows from left to right; all rotors are already in their post-step positions. The return row starts at the same reflector.",
  signalLabels: [
    "Key",
    "Plugboard",
    "Entry wheel",
    "Right",
    "Middle",
    "Left",
    "Reflector",
    "Lamp",
  ],
  forward: "1 / Outbound path",
  backward: "2 / Return path",
  m4: "M4 inserts the stationary Beta or Gamma rotor between L and the thin reflector. The signal crosses it outbound and returns through its inverse. It has a position and ring setting, but does not advance when keys are pressed.",
  settingsIntro:
    "A useful key description identifies the model and every relevant setting. Examples below are synthetic. Historical documents usually list rotors from left to right; this project's configuration fields use right to left.",
  settingHeaders: ["Setting", "What it changes", "Example / convention"],
  settings: [
    [
      "Model and rotor selection",
      "M3 has three moving rotors. M4 has three moving rotors plus a separate Greek rotor. Rotor identities select different wiring and turnover positions.",
      "I–V have one turnover position each. Naval VI–VIII have two: M and Z.",
    ],
    [
      "Rotor order / Walzenlage",
      "Changes which permutation occupies each slot. Selecting the same rotors in a different order changes the cipher.",
      "Historical left → right I–II–III corresponds to project input III,II,I.",
    ],
    [
      "Starting windows / Grundstellung",
      "The visible letters before the first keypress. These are state, not the ring offsets.",
      "Historical A–D–U corresponds to project input U,D,A.",
    ],
    [
      "Ring settings / Ringstellung",
      "Offsets the alphabet ring relative to the wired core. For these service rotors the notch is attached to the alphabet ring, so turnover occurs at the same window letter despite a different ring setting.",
      "A / 01 historically = 0 here; B / 02 = 1. Do not copy 01 directly as the value 1.",
    ],
    [
      "Reflector / UKW",
      "Sets the paired return connections. M4 uses a compatible thin reflector rather than an ordinary wide M3 reflector.",
      "M3: B or C in these examples. M4: B-THIN or C-THIN.",
    ],
    [
      "Greek rotor / Zusatzwalze",
      "M4 only: Beta or Gamma, its ring offset and its initial position. It is not a fourth fast rotor.",
      "No Greek rotor setting exists on M3.",
    ],
    [
      "Plugboard and presentation",
      "Plugboard pairs change the cipher. Grouping output into blocks of five only changes presentation; a stepping trace only explains the operation.",
      "A-B swaps A and B; a letter cannot belong to two pairs. The app preserves spaces/punctuation without stepping; this is a software convention, not a physical space key.",
    ],
  ],
  mathematics: [
    "A correct mathematical model can reproduce Enigma. A static substitution or a counter that ignores the pawl mechanism cannot. Separate the state transition T from the substitution E at that state: update the state, then transform the input letter.",
    "Let S be the plugboard; R, M and L the rotor permutations at their current offsets; U the reflector. Composition is evaluated from right to left. The service ETW is an identity mapping in this convention; a different model's entry wiring would need to be included explicitly.",
    "The reflector has no fixed points and pairs contacts. Conjugating it by the rotor path and plugboard preserves both properties: E(E(x)) = x and E(x) ≠ x for the same fixed state. This is a derivation, not a test of the stepping mechanism. A wrong simulator can still decrypt its own output because both directions repeat the same wrong sequence.",
  ],
  formulaCaption:
    "M3, after stepping. Superscript −1 means inverse mapping, not a backward mechanical rotation. For M4 insert G before U and G⁻¹ after it along the signal path.",
  rotorFormula:
    "For a rotor wiring permutation W, letter index x, window position p and ring offset r (all A = 0), the outbound mapping is F(x) = (W((x + p − r) mod 26) − p + r) mod 26. The return mapping replaces W with W⁻¹. Keep all results in 0…25. These equations describe the electrical offset; they do not decide when p changes.",
  stepping: [
    "The service machine uses pawls and ratchets, not ordinary counter gears. A notch allows a pawl to engage the next rotor. When the middle rotor is at its own turnover position, the mechanism advances it together with the left rotor. It can therefore move on two successive keypresses.",
    "Determine all turnover conditions from the windows before any movement. The right rotor always advances. The middle advances if the right is at a notch OR the middle is at a notch. The left advances if the middle is at a notch. Each advances at most once per press, including when both conditions are true.",
  ],
  orderNote:
    "Example convention: operator view, LEFT–MIDDLE–RIGHT = I–II–III, rings A–A–A. Rotor III turns over at V; rotor II at E. The windows below are states before the first press and after each subsequent press. Project input reverses their order.",
  timelineTitle: "Three keypresses across a double step",
  timelineHeaders: ["Keypress", "Windows L–M–R", "Why it moved"],
  timelineReasons: [
    "Initial state. Right U and middle D are not at their turnover positions.",
    "Only the right rotor moves: U → V.",
    "Right starts at V, so it moves the middle D → E as it moves V → W.",
    "Middle starts at E: it moves E → F with left A → B. Right also moves W → X.",
  ],
  odometer:
    "The middle moves D → E → F on two consecutive presses. A naive odometer instead gives ADU → ADV → ADW → ADX, because it waits for Z → A. Even a notch-aware carry-only model gives ADU → ADV → AEW → AEX: it still misses the middle rotor's own-notch action. Double-stepping does not mean E → G in a single press.",
  algorithmTitle: "Decide first. Move second. Encode third.",
  algorithmCaption:
    "This pseudocode models one letter keypress in the service M3/M4 pawl mechanism. A set of turnover windows handles both single- and double-notch rotors. The Greek rotor is not in this transition.",
  decisionLabels: [
    "Read the old windows",
    "Save both notch conditions",
    "Advance each selected rotor once",
    "Pass the electrical signal",
  ],
  pitfallsTitle: "What should a simulator test?",
  pitfalls: [
    "An external known-answer vector, not only an encrypt/decrypt round trip. For M3 I–II–III left to right, reflector B, rings AAA, initial AAA and no plugs: AAAAA → BDZGO. This is a synthetic regression example.",
    "The boundary sequence above and simultaneous notches: AEV → BFW, never BGW. Two reasons to move the middle rotor combine with OR, not two increments.",
    "Non-A ring settings, inverse wiring and explicit order conventions. Naval VI–VIII require both M and Z turnover windows; one stored notch is insufficient.",
    "M4's stationary Greek rotor and compatible thin reflector. Passing a short M3 vector proves neither M4 compatibility nor every turnover boundary.",
  ],
  practiceIntro:
    "Predict first; open the explanation afterwards. These questions work without JavaScript and do not send or save your answers.",
  exercises: [
    {
      question:
        "Starting at ADV in the example, what are the next two window states?",
      answer:
        "AEW, then BFX. On the second press the middle starts at E and advances again while moving the left rotor. An odometer prediction misses this.",
    },
    {
      question:
        "If a program decrypts its own output, must it match a real Enigma?",
      answer:
        "No. A program with a wrong transition can use the same wrong state sequence in both directions. Test against an independent expected cipher and mechanical boundary states.",
    },
    {
      question:
        "Does changing a ring from A to B move the window letter at which rotor II turns over?",
      answer:
        "Not on the service rotors described here: the notch is on the alphabet ring, so the turnover window remains E. The wired core's offset changes. Do not generalize this rule to every rotor machine.",
    },
  ],
  reveal: "Show the explanation",
  sourcesIntro:
    "Sources checked on 8 December 2026. Historical references and technical references serve different purposes. Equations, worked examples and diagrams here are our own explanatory presentation; they are not reproductions of source illustrations.",
  rights:
    "Original text and diagrams; no third-party photographs, screenshots or facsimiles are reproduced. Sources remain under their respective rights. Public access to an archive or PDF is not permission to republish its images. This lesson concerns historical equipment, not modern secure encryption.",
} satisfies EnigmaLesson;
