import type { Locale } from "../content";
import { homeHref } from "../navigation";
import publication from "./practice-publication.json";
import repeated from "./repeated-letters/metadata.json";
import initial from "./initial-state/metadata.json";
import stepping from "./double-stepping/metadata.json";
import navigation from "./practice-navigation.json";

export const practiceSlugs = [
  "repeated-letters",
  "initial-state",
  "double-stepping",
] as const;
export type PracticeSlug = (typeof practiceSlugs)[number];
export const practicePublished =
  publication.status === "published" && publication.ownerApproved;
export const practicePreview = import.meta.env.PUBLIC_LESSON_PREVIEW === "true";
export const practiceAvailable = practicePublished || practicePreview;
const metadata = {
  "repeated-letters": repeated,
  "initial-state": initial,
  "double-stepping": stepping,
};
export const getPracticeCopy = (slug: PracticeSlug, locale: Locale) =>
  metadata[slug][locale];
export const practiceHref = (slug: PracticeSlug, locale: Locale) =>
  `${homeHref(locale)}learn/practice/${slug}/`;
export const practiceNavigation = navigation;
