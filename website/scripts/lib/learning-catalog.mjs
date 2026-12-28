const locales = ["en", "pl", "de", "it", "ja"];
const kinds = ["lesson", "path", "project", "article"];
const levels = ["beginner", "intermediate", "advanced"];
const statuses = ["draft", "review", "published"];
const text = (value) => typeof value === "string" && value.trim().length > 0;
const list = (value) => Array.isArray(value) && value.every(text);
const date = (value) =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  Number.isFinite(Date.parse(value)) &&
  new Date(value).toISOString().slice(0, 10) === value;

/** Validate catalog v1 without rendering routes or storing learner data. */
export function validateLearningCatalog(catalog) {
  const errors = [];
  const fail = (id, message) => errors.push(`${id}: ${message}`);
  if (catalog?.schemaVersion !== 1 || !Array.isArray(catalog?.items)) {
    throw new Error(
      "Learning catalog requires schemaVersion 1 and items array",
    );
  }
  const ids = new Map();
  const routes = new Set();
  for (const item of catalog.items) {
    if (!item || typeof item !== "object") {
      fail("catalog", "invalid item");
      continue;
    }
    const id = item.id;
    if (typeof id !== "string" || !/^[a-z][a-z0-9-]*$/.test(id))
      fail("catalog", "invalid stable id");
    if (ids.has(id)) fail(id, "duplicate id");
    ids.set(id, item);
    if (!kinds.includes(item.kind)) fail(id, "invalid kind");
    if (!statuses.includes(item.status)) fail(id, "invalid status");
    if (!levels.includes(item.level)) fail(id, "invalid level");
    if (!Number.isInteger(item.durationMinutes) || item.durationMinutes < 1)
      fail(id, "durationMinutes must be a positive integer");
    if (!Number.isInteger(item.revision) || item.revision < 1)
      fail(id, "revision must be a positive integer");
    if (!date(item.updated)) fail(id, "invalid updated date");
    if (!list(item.authors) || item.authors.length === 0)
      fail(id, "authors required");
    if (!list(item.reviewers)) fail(id, "reviewers must be a text array");
    if (item.status === "published" && !item.reviewers?.length)
      fail(id, "published item requires reviewer attribution");
    for (const field of ["prerequisites", "steps", "related"])
      if (
        !list(item[field]) ||
        new Set(item[field]).size !== item[field].length
      )
        fail(id, `${field} must be a unique id array`);
    if (item.kind === "path" && !item.steps?.length)
      fail(id, "path requires steps");
    if (item.next !== null && !text(item.next))
      fail(id, "next must be an id or null");
    if (!Array.isArray(item.sources) || item.sources.length === 0) {
      fail(id, "sources required");
    } else {
      for (const source of item.sources) {
        try {
          if (!text(source.title) || new URL(source.url).protocol !== "https:")
            fail(id, "source requires title and HTTPS URL");
        } catch {
          fail(id, "invalid source");
        }
      }
    }
    const translations = item.translations;
    if (!translations || typeof translations !== "object") {
      fail(id, "translations required");
      continue;
    }
    if (item.status === "published")
      for (const locale of locales)
        if (!translations[locale]) fail(id, `missing translation ${locale}`);
    for (const [locale, copy] of Object.entries(translations)) {
      if (!locales.includes(locale)) fail(id, `unsupported locale ${locale}`);
      if (!copy || typeof copy !== "object") {
        fail(id, `invalid translation ${locale}`);
        continue;
      }
      for (const field of ["title", "outcome", "assessment"])
        if (!text(copy[field])) fail(id, `${locale}: ${field} required`);
      const prefix = locale === "en" ? "/" : `/${locale}/`;
      if (
        typeof copy.href !== "string" ||
        !copy.href.startsWith(`${prefix}learn/`) ||
        !/^\/(?:[a-z0-9-]+\/)+$/.test(copy.href)
      )
        fail(id, `${locale}: invalid localized learning route`);
      if (routes.has(copy.href)) fail(id, "duplicate route");
      routes.add(copy.href);
    }
  }
  for (const item of ids.values()) {
    const relations = [
      ...(Array.isArray(item.prerequisites) ? item.prerequisites : []),
      ...(Array.isArray(item.steps) ? item.steps : []),
      ...(Array.isArray(item.related) ? item.related : []),
      ...(text(item.next) ? [item.next] : []),
    ];
    for (const target of relations) {
      if (!ids.has(target)) fail(item.id, `unknown relationship ${target}`);
      else if (target === item.id) fail(item.id, "self relationship");
      else if (
        item.status === "published" &&
        ids.get(target).status !== "published"
      )
        fail(item.id, "published item references unpublished item");
    }
  }
  // Related-reading cycles are useful; prerequisite cycles block a learner.
  const visiting = new Set();
  const visited = new Set();
  function visit(id) {
    if (visiting.has(id)) {
      fail(id, "prerequisite cycle");
      return;
    }
    if (visited.has(id)) return;
    visiting.add(id);
    const item = ids.get(id);
    if (Array.isArray(item?.prerequisites))
      for (const target of item.prerequisites)
        if (ids.has(target)) visit(target);
    visiting.delete(id);
    visited.add(id);
  }
  for (const id of ids.keys()) visit(id);
  if (errors.length) throw new Error(errors.join("\n"));
  return catalog;
}

/** Only complete published translations can become public route candidates. */
export function learningRoutes(catalog) {
  validateLearningCatalog(catalog);
  return catalog.items
    .filter((item) => item.status === "published")
    .flatMap((item) =>
      locales.map((locale) => ({
        id: item.id,
        locale,
        href: item.translations[locale].href,
        modified: item.updated,
      })),
    );
}
