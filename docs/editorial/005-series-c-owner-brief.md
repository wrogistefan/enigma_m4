# C01: owner's account and follow-up brief

Status: source brief, not an article or a publication approval. Supplied by
the owner on 2026-12-28 in response to the C01 interview questions. English
paraphrase below; do not manufacture direct quotations, precise dates or
additional motivations.

## Owner testimony

1. The project began as an assignment for an introductory programming course.
   The first version was written in C++, approximately in 2004–2005. The owner
   wrote a simple simulator from a publicly available mathematical
   model of Enigma. He later found that the model was heavily simplified.
2. The assignment passed, but reading about Enigma and testing the simulator
   revealed failures in standard tests. The project then lay aside for about
   twenty years. The account does not identify those tests or establish which
   behaviour caused each failure.
3. On returning to programming and learning Python, Enigma immediately came
   to mind as a project to revisit.
4. Testing with historical message examples brought further failures and led
   to learning about double-stepping, eventually reaching the present version,
   which the owner considers apparently historically accurate.
5. The owner explicitly requested first-person narration and asked for the
   current project's start date and relevant tests to be found on GitHub.

## Repository evidence checked on GitHub

- The earliest commit reachable from the current `main` history is
  [016a9c0116c09d05f3167fef38430f033b9bd5ae](https://github.com/wrogistefan/enigma_m4/commit/016a9c0116c09d05f3167fef38430f033b9bd5ae),
  **2025-12-20**, initial structure and README. GitHub's commit API confirms
  author and committer timestamps. This dates the recorded repository, not the
  first private experiment or the exact day the owner resumed programming.
- [4baf986d41398d34aabdf1abcbd2253c0c9fe371](https://github.com/wrogistefan/enigma_m4/commit/4baf986d41398d34aabdf1abcbd2253c0c9fe371),
  **2025-12-21**, contains actual stepping code and tests, including
  `test_forced_double_step` in `tests/test_machine.py`. The nearby `dd08d36`
  commit with the same subject changes only README/CHANGELOG; do not cite its
  title alone as proof that implementation was added in that commit.
- The current
  [mechanical regression tests](https://github.com/wrogistefan/enigma_m4/blob/240eb9c/tests/test_stepping_fidelity.py)
  include `test_successive_keypress_double_step`, checking literal successive
  window states rather than merely whether a rotor moved. The test file was
  introduced on **2026-12-08**. The associated
  [analysis](https://github.com/wrogistefan/enigma_m4/blob/240eb9c/docs/engineering/ENIGMA_STEPPING_ANALYSIS.md)
  distinguishes normal double-stepping from the later simultaneous-notch bug.
- `tests/test_integration_m4_historical.py` also contains a public U-534 reference
  test. Its presence does not establish that it was the owner's first failing
  example or the cause of the personal double-stepping discovery. Do not copy
  a historical message into the personal essay unnecessarily.

The original course program and its failing tests are not verified by the
current Git history. Do not merge the 2004–2005 memories, the December 2025
implementation and the December 2026 corrective regression into one event.
The old forced test and both current successive-keypress cases were run locally
on 2026-12-28: **3 passed**. Pytest also reported a cache-write permission warning;
no functional test failed. This narrow run is not a full-suite result.

## Proposed narrative

Working title: **From a course assignment to an Enigma simulator: returning
to a problem after twenty years**. Keep the existing Series C umbrella question
(_Why I wrote an Enigma simulator_) in the introduction or subtitle.

Structure: a passing grade versus failing compatibility tests; the long pause;
learning Python through a familiar unfinished problem; historical examples
and double-stepping as a turning point; what has been verified today and what
remains open. Explain functional compatibility rather than claiming perfect
historical accuracy or modern security. Do not imply that testing a simulator
means breaking encrypted communications.

## Narration and remaining limits

- First-person narration is authorized. The course dates remain approximate;
  the current repository starts on 2025-12-20.
- The relevant tests are now located. They may illustrate what the project
  checks; do not invent which one the owner remembers most vividly or make
  any single case the documented cause of all earlier failures.
- No further date/test question is necessary to draft the article. The exact
  early model, old source files, private restart date and future commitments
  are unspecified and should be omitted.

Repo history may establish the current implementation and test coverage; it
cannot verify the owner's earlier personal memories. Both evidence types are
separated in [the C01 draft record](005-review.md). Complete EN/PL/DE/IT/JA
reader drafts and the SEO/FAQ package now exist under `why-i-built-enigma`;
owner narrative and human factual/language approval remain pending.
