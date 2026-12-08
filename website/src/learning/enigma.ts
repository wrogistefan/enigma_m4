import { getContent, locales, type Locale } from "../content";
import { homeHref } from "../navigation";
import en from "./en";
import pl from "./pl";
import de from "./de";
import it from "./it";
import ja from "./ja";
import type { EnigmaLesson } from "./types";

export const enigmaLessons: Record<Locale, EnigmaLesson> = {
  en,
  pl,
  de,
  it,
  ja,
};
export const lessonHref = (locale: Locale) =>
  `${homeHref(locale)}learn/enigma/`;
export const lessonLanguages = locales.map((code) => ({
  code,
  label: getContent(code).languageName,
  href: lessonHref(code),
}));

export const sources = [
  {
    author: "German Patent and Trade Mark Office (DPMA)",
    title: "Enigma",
    url: "https://www.dpma.de/en/explore/milestones/computer-pioneers/enigma",
    detail:
      "Patent application DE416219, 23 February 1918; institutional historical account.",
  },
  {
    author: "NSA / National Cryptologic Museum",
    title:
      "NSA/CSS National Cryptologic Museum Unveils New Polish Enigma Exhibit",
    url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/1632427/nsacss-national-cryptologic-museum-unveils-new-polish-enigma-exhibit/",
    detail: "11 December 2007.",
  },
  {
    author: "GCHQ / Sir Iain Lobban",
    title:
      "Director GCHQ commemorates crucial pre-war Enigma information-sharing meeting in Poland",
    url: "https://www.gchq.gov.uk/news/director-gchq-commemorates-crucial-pre-war-enigma-information-sharing-meeting-poland",
    detail:
      "Speech, 3 July 2014. Consult [10] for the July 1939 meeting chronology.",
  },
  {
    author: "The Turing Bombe / Bombe Rebuild Project Team",
    title: "A guide to Britain’s wartime top secret codebreaking machine",
    url: "https://bombe.org.uk/top-secret-codebreaking-machine/",
    detail: "Guide approved by the reconstruction team.",
  },
  {
    author: "Crypto Museum",
    title: "Enigma M4",
    url: "https://www.cryptomuseum.com/crypto/enigma/m4/index.htm",
    detail:
      "Collection documentation, construction and operational introduction.",
  },
  {
    author:
      "Alan M. Turing; edited by Ralph Erskine, Philip Marks and Frode Weierud",
    title: "Turing’s Treatise on Enigma, Chapter 1",
    url: "https://cryptocellar.org/turing/turchap1.pdf",
    detail:
      "Wartime primary text; edited transcription, 1999. Original: NARA RG 457, Box 201, No. 964. PDF.",
  },
  {
    author: "David H. Hamer",
    title:
      "Enigma: Actions Involved in the ‘Double Stepping’ of the Middle Rotor",
    url: "https://www.cryptomuseum.com/people/hamer/files/double_stepping.pdf",
    detail:
      "Cryptologia 21(1), 1997, pp. 47–50. DOI: 10.1080/0161-119791885779. Author manuscript, PDF.",
  },
  {
    author: "Dirk Rijmenants",
    title: "Technical Details of the Enigma Machine",
    url: "https://www.ciphermachinesandcryptology.com/en/enigmatech.htm",
    detail:
      "Technical descriptions, wiring and pawl mechanism; credited original diagrams remain on the source site.",
  },
  {
    author: "A. Ray Miller / NSA Center for Cryptologic History",
    title: "The Cryptographic Mathematics of Enigma",
    url: "https://www.govinfo.gov/content/pkg/GOVPUB-D-PURL-gpo252341/pdf/GOVPUB-D-PURL-gpo252341.pdf",
    detail:
      "Revised edition, 2019. Mathematical background and key-space analysis. PDF.",
  },
  {
    author: "Gill Bennett / Foreign Office Historians",
    title:
      "What’s the context? Polish cryptologists reveal they have cracked the Enigma code, 26 July 1939",
    url: "https://history.blog.gov.uk/2019/07/26/whats-the-context-polish-cryptologists-reveal-they-have-cracked-the-enigma-code-26-july-1939/",
    detail: "26 July 2019. Historical context and bibliography.",
  },
];

export const steppingRows = ["ADU", "ADV", "AEW", "BFX"] as const;
export const steppingPseudocode = `right_notch = right.window in right.turnover_windows
middle_notch = middle.window in middle.turnover_windows

move_left = middle_notch
move_middle = right_notch or middle_notch

if move_left: left.advance_once()
if move_middle: middle.advance_once()
right.advance_once()

output = electrical_path(input_letter, new_state)`;
