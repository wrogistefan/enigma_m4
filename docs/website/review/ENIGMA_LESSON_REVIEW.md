# Enigma foundations lesson: review and publication record

Status: owner approved the article for publication on 2026-12-08. The approved
content is being promoted through the existing Website workflow. Cipher fidelity
findings remain open for joint analysis; no cipher behavior is changed here.

## Preview

The existing local Astro server serves the current source at port 4322:

- [Polish](http://127.0.0.1:4322/pl/learn/enigma/)
- [English](http://127.0.0.1:4322/learn/enigma/)
- [German](http://127.0.0.1:4322/de/learn/enigma/)
- [Italian](http://127.0.0.1:4322/it/learn/enigma/)
- [Japanese](http://127.0.0.1:4322/ja/learn/enigma/)

A homepage entry appears in the existing Learn section in each language.
After approval, the draft banner is removed, all five lesson routes enter the
published sitemap and the lesson follows the build's indexing policy. The
corresponding public routes use `https://enigma.edu.pl` with the same paths.

## Educational scope

- A short chronology distinguishes Scherbius' 1918 patent application,
  commercial development, the Polish breakthrough, Allied cooperation and M4.
- Original responsive diagrams separate the electrical outbound/return paths
  from the mechanical decision sequence. They are semantic HTML/CSS figures,
  not downloaded images; each has a textual explanation.
- A worked first-key example follows A through every stage to lamp B after
  stepping from AAA to AAB, with all settings stated.
- Seven settings rows distinguish rotor selection/order, starting windows,
  ring offset, reflector, stationary Greek rotor, plugs and output presentation.
- The mathematical section separates state transition from substitution,
  explains inverse wiring, gives the offset equation and derives reciprocity.
- The double-step example uses left-to-right I–II–III, rings AAA:
  `ADU → ADV → AEW → BFX`. It contrasts both a naive odometer and a
  notch-aware carry-only model. Pseudocode snapshots conditions before movement
  and combines middle-rotor triggers with OR.
- Three prediction/explanation exercises use native details/summary and work
  without JavaScript, storage, accounts or message uploads.

The article deliberately corrects the premise that mathematics cannot reproduce
Enigma: a complete stateful model can; a static substitution or incomplete
stepping model cannot. It does not claim that self-decryption proves historical
fidelity or that historical Enigma protects modern data.

## Sources and rights

The rendered article ends with ten numbered references, linked near the claims
they support. Full metadata and URLs live in `website/src/learning/enigma.ts`.
Sources were consulted on 2026-12-08:

1. DPMA, *Enigma*: institutional account of the patent application.
2. NSA / National Cryptologic Museum, Polish Enigma exhibit announcement (2007).
3. GCHQ, Sir Iain Lobban's commemoration speech (2014).
4. Bombe Rebuild Project Team-approved guide, *The Turing Bombe*.
5. Crypto Museum's collection documentation of M4.
6. Alan Turing, *Treatise on Enigma*, chapter 1: wartime primary text in the
   Erskine/Marks/Weierud edited transcription (1999), with archival provenance.
7. David H. Hamer, *Cryptologia* 21(1), 1997, pp. 47–50,
   DOI `10.1080/0161-119791885779`: primary mechanical analysis.
8. Dirk Rijmenants' technical documentation and hardware explanations.
9. A. Ray Miller, *The Cryptographic Mathematics of Enigma*, NSA, revised 2019.
10. Gill Bennett, Foreign Office Historians, July 1939 meeting context (2019).

Historical institutional retrospectives are distinguished from wartime primary
material and hardware research. The GCHQ speech's exact July meeting dates
conflict with Bennett's account; the lesson uses July 1939 without those disputed
day numbers and includes Bennett for chronology. It does not rely on simplified
claims that one person alone broke all Enigma traffic.

Text is independently written in all five languages, without translated extracts
or reproduced source diagrams. The wiring/state examples are factual calculations
and our own presentation. Bibliographic source titles and citation metadata retain
their original language. No historical photograph is included: the optional image
adds less instructional value than the original diagrams, and no third-party image
license is needed. No archive facsimile or source PDF is bundled. A public download
or a museum credit is not treated as permission to reproduce illustrations.

## Existing simulator discrepancies discovered during research

No cipher implementation or cryptographic data was changed in this task.
The following are reproduced findings, not fixes or passing release claims:

1. **Simultaneous notches:** M3 left-to-right I–II–III, rings AAA, initial AEV
   should step to BFW. Current `EnigmaMachine.step()` produces BGW because it
   increments the middle rotor independently for both conditions. This is not
   historical double-stepping: a rotor advances at most once in one keypress.
2. **Naval double notches:** VI–VIII are represented with only Z in
   `src/enigma/data/rotors.py`, while the service rotors also turn over at M.
   For left-to-right I–II–VI at AAM, current output state is AAN; it should be ABN.

Reproduce without real message data:

```python
from enigma import MachineConfig

for names, positions in [
    (("III", "II", "I"), ("V", "E", "A")),
    (("VI", "II", "I"), ("M", "A", "A")),
]:
    machine = MachineConfig(rotor_names=names, positions=positions).create_machine()
    machine.step()
    print("".join(rotor.position for rotor in reversed(machine.rotors)))
```

The normal lesson sequence and A-to-B signal example agree with the current
implementation; the edge cases above do not. Before using the installed app as
the reference for every exercise, address these findings in a separate focused
change with independently expected boundary tests. Extending the public `Rotor`
notch representation needs compatibility analysis. Avoid deriving expected results
solely from the implementation under test. These are fidelity defects, not evidence
that the historical cipher should be used for security.

## Initial local validation and review limits

- Astro check: no diagnostics.
- Default static build and existing 20-route/Worker checks passed, with five
  additional local lesson routes (25 built pages, 20 public sitemap entries).
- New lesson checks cover all five locales, equivalent-page language options,
  complete reference anchors, worked examples, mechanical boundary examples,
  native exercise markup and forced draft noindex, including an indexed build.
- Chrome: EN/PL/DE/IT/JA at 320, 390 and 1280 px showed no page overflow.
- A 200% CSS-zoom reflow check found a shared-footer minimum-width issue;
  setting `min-width: 0` and allowing word wrapping fixes it. This is a layout
  proxy, not a complete native browser-zoom or screen-reader assessment.
- With scripts disabled, five language fallback links and keyboard opening
  of an exercise explanation passed in Chrome.
- No full Python suite was needed or claimed: cipher source is untouched.
- Technical source research is recorded, but independent historian review,
  native-speaker review and full assistive-technology testing remain outstanding.

Screenshots are real pre-approval local browser renders, not design mockups.
They retain the historical draft banner:

- [Polish desktop](enigma-pl-desktop.png)
- [Signal diagram](enigma-pl-signal.png)
- [Stepping section](enigma-pl-stepping.png)
- [Polish mobile](enigma-pl-mobile.png)
- [Japanese mobile](enigma-ja-mobile.png)

## Publication preparation after owner approval

Owner approval is recorded. Promote the routes into the published registry,
remove draft-only indexing/UI, update all five metadata variants and run the
existing checks before publication through the existing Website workflow.
The core fidelity findings require their own tested fix; this lesson does not
silently ship a change to the Windows application.

For joint investigation, see [the stepping analysis](../../engineering/ENIGMA_STEPPING_ANALYSIS.md).
