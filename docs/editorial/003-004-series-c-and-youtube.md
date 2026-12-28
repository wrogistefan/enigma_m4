# Series C and the proposed YouTube material

Status: editorial decisions for owner review, not published content.

## Series C: development and learning

Series C remains active in the proposed curriculum; no C article is currently
published. It should connect the historical/technical articles to a reproducible
software project without blocking those articles or the Store process.

C01 now has full five-language first-person reader drafts at
`/learn/why-i-built-enigma/` and equivalent language-prefixed routes, gated by
`PUBLIC_READER_PREVIEW=true`. See [the C01 review record](005-review.md).
The author supplied the missing personal account; owner text approval remains
pending. This is a draft availability update, not publication.

Proposed next sequence: A02 biographies, B rotor article, C01 motivation and scope,
then C02 modelling a rotor. This is a proposal, not a fixed publication calendar.
Later C articles can cover stepping, plugboard modelling, historical test
fixtures, supported variants, implementation mistakes and verification. Describe
functional correctness and limits without presenting Enigma as modern security.

C01, _Why I wrote an Enigma simulator_, needs the owner's actual perspective.
Do not invent first-person motivation, chronology, memories or quotations.
Questions for that later brief: What first prompted the project? Who was the
first intended user? Which implementation problem changed the owner's thinking?
Source-supported project facts may come from Git history, README and existing
tests; distinguish those facts from personal testimony.

C02 can follow once the rotor article is approved: connect a fixed wiring
permutation and inverse traversal to the current UI-independent core, preserving
right-to-left input, zero-based rings and fresh state for independent operations.
Use synthetic examples and functional tests. Keep personal narrative separate
from code review and avoid unsupported safety claims.

## YouTube question: general position

The owner supplied `https://www.youtube.com/watch?v=ybkkiGtJmkM`.
The public oEmbed endpoint checked on 2026-12-28 returned:

- Title: _How did the Enigma Machine work?_
- Author: Jared Owen.
- Channel: `https://www.youtube.com/@JaredOwen`.
- An official `youtube.com/embed/ybkkiGtJmkM` iframe.

This verifies the supplied link's metadata and exposed embedding function. It
does not establish item-level clearance of all audiovisual elements, availability
in every region, absence of age restrictions or uninterrupted future playback.
Only metadata was retrieved; the video/audio was not downloaded or reviewed.
The video is not used as checked historical evidence for either draft article.

YouTube's [Terms](https://www.youtube.com/static?template=terms), under Permissions
and Restrictions, allow showing videos through its embeddable player. Its
[embedding help](https://support.google.com/youtube/answer/171780?hl=pl) explains
the player and the uploader's embedding toggle. A separate email permission is
not inherently required for every lawful use of that authorized feature.
Public accessibility alone is insufficient: the upload must be authorized and
applicable restrictions must be respected. Silence from an author is not itself
a new permission.

The CJEU's [VG Bild-Kunst judgment summary, C-392/19](https://curia.europa.eu/jcms/upload/docs/application/pdf/2021-03/cp210036en.pdf)
distinguishes framing with restrictions from unrestricted authorized publication:
circumventing anti-framing measures requires authorization. Do not treat a
technical oEmbed success as a legal guarantee or bypass a disabled player,
paywall, access control or other restriction. This is an informational summary,
not an item-specific legal conclusion.

No embed has been added in this change. If a reviewed embed is requested later,
first clear the actual audiovisual content and applicable rights, then use an
official player with creator attribution and a direct watch-page link. Do not
download/rehost, extract frames or substitute copied thumbnails. Do not embed
protected music. Platform permission does not override this content restriction.

Review privacy before adding third-party requests. Prefer a local, accessible
click-to-load explanation that makes no YouTube request before activation,
with a normal link alternative. The `youtube-nocookie.com` mode is not proof
that no personal data is processed. Preserve a suitable referrer (the official
help documents playback error 153) and review localized privacy disclosures.
No iframe, remote thumbnail or third-party request is introduced by these drafts.
