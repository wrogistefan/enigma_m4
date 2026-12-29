import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import metadata from "../src/learning/initial-state/metadata.json" with { type: "json" };

import publication from "../src/learning/practice-publication.json" with { type: "json" };
import navigation from "../src/learning/practice-navigation.json" with { type: "json" };
const published =
  publication.status === "published" && publication.ownerApproved;
const preview = process.argv.includes("--preview");
assert.deepEqual(Object.keys(metadata).sort(), ["de", "en", "it", "ja", "pl"]);
const output = resolve("dist");
const read = (path) => readFileSync(resolve(output, path), "utf8");
const sitemap = read("sitemap.xml");
const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
for (const [locale, copy] of Object.entries(metadata)) {
  const home = locale === "en" ? "/" : `/${locale}/`;
  const route = `${home}learn/practice/${copy.slug}/`;
  for (const [value, limit] of [
    [copy.title, 60],
    [copy.description, 160],
    [copy.ogTitle, 60],
    [copy.ogDescription, 160],
  ])
    assert.ok(value.length > 0 && [...value].length <= limit);
  assert.ok(copy.keywords.length >= 3);
  assert.equal(copy.faq.length, 3);
  assert.equal(
    sitemap.includes(route),
    published,
    `${locale}: sitemap follows publication`,
  );
  assert.equal(
    read(`${home.slice(1)}index.html`).includes(route),
    published,
    `${locale}: home discovery follows publication`,
  );
  const file = `${route.slice(1)}index.html`;
  if (!preview && !published) {
    assert.ok(
      !existsSync(resolve(output, file)),
      `${locale}: draft absent from production build`,
    );
    continue;
  }
  const html = read(file);
  assert.ok(html.includes(`<html lang="${locale}">`));
  const noindex =
    preview || !published || process.env.PUBLIC_SITE_INDEXING !== "true";
  assert.ok(
    html.includes(
      `<meta name="robots" content="${noindex ? "noindex, nofollow" : "index, follow"}">`,
    ),
  );
  assert.ok(html.includes(`<title>${escape(copy.title)}</title>`));
  assert.match(
    html,
    new RegExp(`rel="canonical" href="https?://[^"]+${route}"`),
  );
  for (const value of [copy.description, copy.ogTitle, copy.ogDescription])
    assert.ok(html.includes(`content="${escape(value)}"`));
  assert.equal(html.includes('role="note"'), preview || !published);
  if (preview || !published)
    assert.ok(
      html.includes(
        escape(published ? navigation[locale].preview : copy.notice),
      ),
    );
  const lesson = html.match(/<article[\s\S]*?<\/article>/)?.[0] ?? "";
  assert.ok(
    !lesson.includes("**"),
    `${locale}: no unrendered emphasis markers`,
  );
  assert.equal((lesson.match(/<details(?:\s|>)/g) || []).length, 2);
  for (const text of [
    "HELLOWORLD",
    "ILBDAAMTAZ",
    "BRAFMCNIPN",
    "OBCIWCNHTY",
    "PCDUKQQDPF",
    "LRJRVFWUUQ",
    "A,A,A",
    "K,A,A",
    "B,A,A",
    "III,II,I",
    "0,0,0",
  ])
    assert.ok(lesson.includes(text), `${locale}: experiment ${text}`);
  for (const [start, result] of [
    ["AAA", "HELLOWORLD"],
    ["AAK", "BRAFMCNIPN"],
    ["AAB", "OBCIWCNHTY"],
  ])
    assert.match(lesson, new RegExp(`<td>${start}</td>\\s*<td>${result}</td>`));
  for (const [state, before, after] of [
    ["AAB", "H", "I"],
    ["AAC", "E", "L"],
    ["AAD", "L", "B"],
  ])
    assert.match(
      lesson,
      new RegExp(
        `<td>${state}</td>\\s*<td>${before} → ${after}</td>\\s*<td>${after} → ${before}</td>`,
      ),
    );
  for (const faq of copy.faq) {
    assert.ok(html.includes(escape(faq.question)));
    assert.ok(html.includes(escape(faq.answer)));
    assert.ok(html.includes(`id="${faq.source.slice(1)}"`));
  }
  for (const link of copy.links) {
    assert.ok(html.includes(`href="${link.href}"`));
    assert.ok(existsSync(resolve(output, `${link.href.slice(1)}index.html`)));
  }
  for (const language of Object.keys(metadata)) {
    const prefix = language === "en" ? "/" : `/${language}/`;
    assert.match(
      html,
      new RegExp(
        `hreflang="${language}" href="[^"]*${prefix}learn/practice/initial-state/"`,
      ),
    );
  }
  for (const anchor of html.matchAll(/href="#([^"]+)"/g))
    assert.ok(
      html.includes(`id="${anchor[1]}"`),
      `${locale}: valid local anchor ${anchor[1]}`,
    );
  assert.ok(!html.includes("FAQPage"));
  assert.ok(!/<iframe\b/.test(html));
}
console.log(
  `Initial-state lesson: five-language metadata and ${preview ? "noindexed preview" : published ? "published" : "production exclusion"} checks passed.`,
);
