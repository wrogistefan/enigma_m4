import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const preview = process.env.PUBLIC_READER_PREVIEW === "true";
const publication = JSON.parse(
  await readFile(
    new URL(
      "../src/articles/how-enigma-worked/publication.json",
      import.meta.url,
    ),
    "utf8",
  ),
);
const published = publication.status === "published";
const available = published || preview;
const locales = ["en", "pl", "de", "it", "ja"];
const slug = "how-did-enigma-work-step-by-step";
const dist = (path) => new URL(`../dist${path}`, import.meta.url);
const sitemap = await readFile(dist("/sitemap.xml"), "utf8");
assert.equal(
  sitemap.includes(slug),
  published,
  "article sitemap follows publication status",
);
let citations;
for (const locale of locales) {
  const home = locale === "en" ? "/" : `/${locale}/`;
  const route = `${home}learn/${slug}/`;
  const landing = await readFile(dist(`${home}index.html`), "utf8");
  assert.equal(
    landing.includes(`href="${route}"`),
    available,
    `${locale}: homepage gate`,
  );
  if (!available) {
    await assert.rejects(readFile(dist(`${route}index.html`)), {
      code: "ENOENT",
    });
    continue;
  }
  const html = await readFile(dist(`${route}index.html`), "utf8");
  assert.ok(html.includes(`<html lang="${locale}">`));
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(
    /<meta name="description" content="([^"]*)"/,
  )?.[1];
  assert.ok(title && [...title].length <= 60, `${locale}: SEO title`);
  assert.ok(
    description && [...description].length <= 155,
    `${locale}: description`,
  );
  const indexed =
    published && !preview && process.env.PUBLIC_SITE_INDEXING === "true";
  assert.ok(
    html.includes(
      `name="robots" content="${indexed ? "index, follow" : "noindex, nofollow"}"`,
    ),
    `${locale}: indexing gate`,
  );
  const origin =
    process.env.PUBLIC_SITE_URL ??
    "https://enigma-m4-landing.lukasz-perek.workers.dev";
  assert.ok(
    html.includes(`rel="canonical" href="${origin}${route}"`),
    `${locale}: canonical`,
  );
  assert.ok(html.includes('property="og:type" content="article"'));
  assert.ok(html.includes('property="og:title"'));
  assert.ok(html.includes('property="og:description"'));
  const article = html.match(/<article\b[\s\S]*?<\/article>/)?.[0];
  assert.ok(article?.includes("AAAAA") && article.includes("BDZGO"));
  assert.equal((article.match(/id="source-\d+"/g) ?? []).length, 11);
  assert.equal(
    (article.match(/<tbody>[\s\S]*?<\/tbody>/)?.[0].match(/<tr>/g) ?? [])
      .length,
    5,
  );
  const order = [...article.matchAll(/href="#source-(\d+)"/g)].map(
    (match) => match[1],
  );
  if (citations)
    assert.deepEqual(order, citations, `${locale}: citation parity`);
  else citations = order;
  const ids = new Set(
    [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
  );
  for (const match of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.has(match[1]), `${locale}: anchor ${match[1]}`);
  }
  for (const language of locales) {
    const prefix = language === "en" ? "/" : `/${language}/`;
    assert.match(
      html,
      new RegExp(`hreflang="${language}" href="[^"]*${prefix}learn/${slug}/"`),
    );
  }
  assert.ok(article.includes(`href="${home}learn/was-enigma-really-broken/"`));
  assert.ok(article.includes(`href="${home}learn/enigma/"`));
  assert.ok(
    !/data-editorial-only|type="checkbox"|article-review|Self.review|Publication Checklist|Suggested Illustrations|Enigma.edu.pl Article Workflow/i.test(
      html,
    ),
    `${locale}: reader-only page`,
  );
}
console.log(
  `Verified step-by-step article: ${published ? "five published routes with SEO" : preview ? "five clean reader previews" : "excluded from production build"}.`,
);
