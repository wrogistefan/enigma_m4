import assert from "node:assert/strict";
import test from "node:test";
import {
  learningRoutes,
  validateLearningCatalog,
} from "./lib/learning-catalog.mjs";

// Synthetic contract fixtures; these are not reviewed or publishable lessons.
function item(id = "sample-lesson") {
  return {
    id,
    kind: "lesson",
    status: "published",
    level: "beginner",
    durationMinutes: 5,
    revision: 1,
    updated: "2026-12-28",
    authors: ["Synthetic author"],
    reviewers: ["Synthetic reviewer"],
    prerequisites: [],
    steps: [],
    related: [],
    next: null,
    sources: [{ title: "Synthetic reference", url: "https://example.com/" }],
    translations: Object.fromEntries(
      ["en", "pl", "de", "it", "ja"].map((locale) => [
        locale,
        {
          title: `Fixture ${locale}`,
          outcome: "Explain a synthetic observation",
          assessment: "Predict a changed synthetic condition",
          href: `${locale === "en" ? "/" : `/${locale}/`}learn/${id}/`,
        },
      ]),
    ),
  };
}
const catalog = (...items) => ({ schemaVersion: 1, items });

test("complete published item yields five localized route candidates", () => {
  assert.equal(learningRoutes(catalog(item())).length, 5);
});

test("partial draft never leaks routes, even with review translations", () => {
  const draft = item();
  draft.status = "review";
  draft.translations = { pl: draft.translations.pl };
  draft.reviewers = [];
  assert.deepEqual(learningRoutes(catalog(draft)), []);
});

const invalidCases = [
  [
    "missing translation",
    (a) => delete a.translations.ja,
    /missing translation/,
  ],
  [
    "wrong locale route",
    (a) => (a.translations.pl.href = "/learn/sample/"),
    /localized learning route/,
  ],
  [
    "invalid calendar date",
    (a) => (a.updated = "2026-02-30"),
    /invalid updated/,
  ],
  [
    "empty outcome",
    (a) => (a.translations.en.outcome = " "),
    /outcome required/,
  ],
  [
    "missing assessment",
    (a) => delete a.translations.en.assessment,
    /assessment required/,
  ],
  [
    "unknown prerequisite",
    (a) => (a.prerequisites = ["unknown"]),
    /unknown relationship/,
  ],
  ["self reference", (a) => (a.next = a.id), /self relationship/],
  ["missing reviewers", (a) => (a.reviewers = []), /reviewer attribution/],
  [
    "unsafe source",
    (a) => (a.sources[0].url = "javascript:void(0)"),
    /HTTPS URL/,
  ],
  ["fractional duration", (a) => (a.durationMinutes = 0.5), /positive integer/],
  ["empty path", (a) => (a.kind = "path"), /path requires steps/],
];
for (const [name, mutate, pattern] of invalidCases)
  test(`rejects ${name}`, () => {
    const value = item();
    mutate(value);
    assert.throws(() => validateLearningCatalog(catalog(value)), pattern);
  });

test("rejects unknown schema versions and malformed items", () => {
  assert.throws(() => validateLearningCatalog({ schemaVersion: 2, items: [] }));
  assert.throws(() => validateLearningCatalog(catalog(null)), /invalid item/);
});

test("rejects duplicate IDs and routes", () => {
  assert.throws(
    () => validateLearningCatalog(catalog(item(), item())),
    /duplicate id/,
  );
  const second = item("second");
  second.translations = item().translations;
  assert.throws(
    () => validateLearningCatalog(catalog(item(), second)),
    /duplicate route/,
  );
});

test("rejects published links to drafts and prerequisite cycles", () => {
  const first = item();
  const second = item("second");
  first.next = second.id;
  second.status = "draft";
  assert.throws(
    () => validateLearningCatalog(catalog(first, second)),
    /unpublished item/,
  );
  second.status = "published";
  first.prerequisites = [second.id];
  second.prerequisites = [first.id];
  assert.throws(
    () => validateLearningCatalog(catalog(first, second)),
    /prerequisite cycle/,
  );
});

test("allows reciprocal related-reading links without prerequisite cycles", () => {
  const first = item();
  const second = item("second");
  first.related = [second.id];
  second.related = [first.id];
  assert.equal(learningRoutes(catalog(first, second)).length, 10);
});
