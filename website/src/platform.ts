import polishPlatform from "./platform-pl";
import publication from "./articles/publication.json";
import workedPublication from "./articles/how-enigma-worked/publication.json";
import reviewPublication from "./articles/review/publication.json";
import { reviewSlugs } from "./articles/review";
import { desktopRelease, getContent, locales, type Locale } from "./content";
import {
  translations,
  type PlatformTranslation,
} from "./platform-translations";
import { homeHref, type LanguageLink } from "./navigation";
import { privacyHref, privacyUpdated } from "./privacy";
import {
  practicePublished,
  practiceSlugs,
  practiceHref,
} from "./learning/practice";
import practicePublication from "./learning/practice-publication.json";

export const sections = ["about", "roadmap", "projects"] as const;
export type Section = (typeof sections)[number];
export const platformLocales = locales;
export type PlatformLocale = (typeof platformLocales)[number];
interface SectionContent {
  title: string;
  intro: string;
  blocks: { title: string; body: string; href?: string; action?: string }[];
}
interface PlatformContent {
  eyebrow: string;
  home: string;
  nav: Record<Section, string>;
  pages: Record<Section, SectionContent>;
}
const basePlatform = {
  en: {
    eyebrow: "ENIGMA / OPEN LEARNING",
    home: "Home",
    nav: { about: "About", roadmap: "Roadmap", projects: "Projects" },
    pages: {
      about: {
        title: "Understand the system. Test it in practice.",
        intro:
          "Enigma is growing into an open educational platform for cryptography, cybersecurity, networks and computer systems. Our starting point is a working historical simulator; our direction is learning through experiments.",
        blocks: [
          {
            title: "From curiosity to understanding",
            body: "Predict what will happen, change one setting, observe the result and explain it. We want every learning experience to end with something you can demonstrate independently.",
          },
          {
            title: "History as a starting point",
            body: "The Enigma M3/M4 simulator connects computer history with hands-on investigation. It remains a supported project within a wider platform, with source code and offline tools available today.",
            href: "/projects/",
            action: "Explore the project",
          },
          {
            title: "An open approach",
            body: "Read the code, reproduce an experiment or improve an explanation. The project is open source. Contributions to code, accessibility, teaching and translations are welcome.",
            href: "https://github.com/wrogistefan/enigma_m4",
            action: "Source and contributions",
          },
          {
            title: "Clear boundaries",
            body: "Historical Enigma is an educational model, not protection for modern data. New lessons and browser experiments are in development; we show available tools separately from future plans.",
            href: "/roadmap/",
            action: "See what comes next",
          },
        ],
      },
      roadmap: {
        title: "A platform built one useful experience at a time.",
        intro:
          "Our priorities are the educational website and maintaining the offline Windows app. Available materials are listed separately from planned browser activities.",
        blocks: [
          {
            title: "Available now / Enigma M3 & M4",
            body: "Use the Python library, terminal interface or offline Windows app. Windows release 1.2.0 includes the improved settings layout and shows the Greek rotor only for M4. Version 1.1.2 corrects simultaneous-notch stepping and restores both M and Z turnover windows for rotors VI–VIII. Ciphertext produced with earlier erroneous stepping may require the original version for recovery.",
            href: "/projects/",
            action: "Use the available tools",
          },
          {
            title: "Available / Reading and practice",
            body: "Foundations, five articles and three practice lessons are available in all five languages. Use the desktop simulator or follow the lesson tables without installation.",
          },
          {
            title: "Next / A browser experiment",
            body: "Prepare a bounded, reference-tested browser activity, then connect the journey and test it with learners. The interactive browser activity is not available yet.",
          },
          {
            title: "Alongside / Windows usability",
            body: "Delivered in 1.1.1: larger settings fields, clearer translated labels and all applicable machine settings available without opening Advanced settings. Microsoft Store now offers 1.2.0 alongside the separate EXE download.",
          },
          {
            title: "Later / Beyond the historical machine",
            body: "Extend into authentication, networking, Linux, operating systems and security fundamentals. Add useful projects and classroom materials as complete learning paths become ready.",
          },
          {
            title: "Follow the work",
            body: "The public tracker records scope and dependencies. Enigma M4 1.2.0 is available in Microsoft Store and as an accepted Windows EXE. Python package 1.2.1 corrects the PyPI description and Textual screenshots.",
            href: "https://github.com/wrogistefan/enigma_m4/issues/43",
            action: "Open the development tracker",
          },
        ],
      },
      projects: {
        title: "Tools you can explore, inspect and build on.",
        intro:
          "Start with Enigma M3/M4: a historical simulator available as a Python library, a keyboard-first terminal app and an offline Windows application. Browser labs are planned, not available yet.",
        blocks: [
          {
            title: "Windows / Enigma M3 & M4",
            body: "Version 1.2.0 runs offline on Windows 11 x64 and includes five interface languages. The installer is unsigned. Read the verification guide and check SHA-256 before running it.",
            href: desktopRelease.url,
            action: "Download Windows release 1.2.0",
          },
          {
            title: "Before installing",
            body: "Find checksum verification, installation, update and uninstall instructions, plus an explanation of Windows signing warnings.",
            href: desktopRelease.guideUrl,
            action: "Read the download guide",
          },
          {
            title: "Python library",
            body: "Install enigma-m4 to configure machines and process messages in your own Python project. Every independent operation starts from the configured initial positions.",
            href: "https://github.com/wrogistefan/enigma_m4/blob/main/docs/API_REFERENCE.md",
            action: "Explore the API",
          },
          {
            title: "Terminal / Textual",
            body: "Install the optional enigma-m4[ui] package and launch enigma. Configure the machine, process a message and inspect rotor stepping from the keyboard.",
            href: "https://github.com/wrogistefan/enigma_m4/blob/main/docs/USER_MANUAL.md",
            action: "Read the user manual",
          },
          {
            title: "Experiment responsibly",
            body: "Enigma is not modern secure encryption. Use synthetic example messages. Matching settings and starting positions let you explore its reciprocal operation.",
          },
        ],
      },
    },
  },
  pl: polishPlatform,
};

function translatePlatform(
  locale: Locale,
  translation: PlatformTranslation,
): PlatformContent {
  if (translation.pages.length !== sections.length) {
    throw new Error(`${locale}: incomplete platform sections`);
  }
  return {
    eyebrow: translation.eyebrow,
    home: translation.home,
    nav: Object.fromEntries(
      sections.map((section, index) => [section, translation.nav[index]]),
    ) as Record<Section, string>,
    pages: Object.fromEntries(
      sections.map((section, index) => {
        const source = basePlatform.en.pages[section];
        const page = translation.pages[index];
        if (page.blocks.length !== source.blocks.length) {
          throw new Error(`${locale}/${section}: incomplete translated blocks`);
        }
        return [
          section,
          {
            title: page.title,
            intro: page.intro,
            blocks: source.blocks.map((block, blockIndex) => {
              const original = block as SectionContent["blocks"][number];
              const [title, body, action] = page.blocks[blockIndex];
              if (
                !title ||
                !body ||
                Boolean(original.action) !== Boolean(action)
              ) {
                throw new Error(
                  `${locale}/${section}/${blockIndex}: incomplete translation`,
                );
              }
              return {
                title,
                body,
                ...(original.href
                  ? {
                      href: original.href.startsWith("/")
                        ? `${homeHref(locale)}${original.href.slice(1)}`
                        : original.href,
                      action,
                    }
                  : {}),
              };
            }),
          },
        ];
      }),
    ) as Record<Section, SectionContent>,
  };
}

export const platform: Record<PlatformLocale, PlatformContent> = {
  ...basePlatform,
  de: translatePlatform("de", translations.de),
  it: translatePlatform("it", translations.it),
  ja: translatePlatform("ja", translations.ja),
};
export function isPlatformLocale(locale: Locale): locale is PlatformLocale {
  return platformLocales.some((supported) => supported === locale);
}
export function sectionHref(locale: PlatformLocale, section: Section): string {
  return `${homeHref(locale)}${section}/`;
}
export function sectionLanguages(section: Section): LanguageLink[] {
  return platformLocales.map((code) => ({
    code,
    label: getContent(code).languageName,
    href: sectionHref(code, section),
  }));
}
export const publishedPages = [
  ...locales.map((locale) => ({
    locale,
    href: homeHref(locale),
    modified: "2026-12-30",
  })),
  ...(practicePublished
    ? locales.flatMap((locale) =>
        practiceSlugs.map((slug) => ({
          locale,
          href: practiceHref(slug, locale),
          modified: practicePublication.modified,
        })),
      )
    : []),
  ...platformLocales.flatMap((locale) =>
    sections.map((section) => ({
      locale,
      href: sectionHref(locale, section),
      modified: section === "about" ? "2026-12-10" : "2026-12-30",
    })),
  ),
  ...locales.map((locale) => ({
    locale,
    href: `${homeHref(locale)}learn/enigma/`,
    modified: "2026-12-10",
  })),
  ...locales.map((locale) => ({
    locale,
    href: privacyHref(locale),
    modified: privacyUpdated,
  })),
  ...(publication.status === "published"
    ? locales.map((locale) => ({
        locale,
        href: `${homeHref(locale)}learn/${publication.slug}/`,
        modified: publication.modified,
      }))
    : []),
  ...(workedPublication.status === "published"
    ? locales.map((locale) => ({
        locale,
        href: `${homeHref(locale)}learn/${workedPublication.slug}/`,
        modified: workedPublication.modified,
      }))
    : []),
  ...(reviewPublication.status === "published"
    ? locales.flatMap((locale) =>
        reviewSlugs.map((slug) => ({
          locale,
          href: `${homeHref(locale)}learn/${slug}/`,
          modified: reviewPublication.modified,
        })),
      )
    : []),
];
