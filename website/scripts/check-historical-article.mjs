import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const media = JSON.parse(
  await readFile(
    new URL("../src/articles/media-licenses.json", import.meta.url),
    "utf8",
  ),
);
assert.equal(media.length, 5, "five cleared photographs");
for (const item of media) {
  const bytes = await readFile(
    new URL(
      `../src/assets/articles/enigma-broken/${item.file}`,
      import.meta.url,
    ),
  );
  assert.equal(
    createHash("sha256").update(bytes).digest("hex"),
    item.sha256,
    `${item.id}: registered original`,
  );
  for (const field of [
    "title",
    "creator",
    "source",
    "license",
    "licenseUrl",
    "checked",
    "deliveryChanges",
  ])
    assert.ok(item[field], `${item.id}: ${field}`);
}

const locales = ["en", "pl", "de", "it", "ja"];
const publication = JSON.parse(
  await readFile(
    new URL("../src/articles/publication.json", import.meta.url),
    "utf8",
  ),
);
const seo = JSON.parse(
  await readFile(new URL("../src/articles/seo.json", import.meta.url), "utf8"),
);
const published = publication.status === "published";
const editorialPreview = process.env.PUBLIC_EDITORIAL_PREVIEW === "true";
const preview = published || editorialPreview;
const origin = new URL(
  process.env.PUBLIC_SITE_URL ??
    "https://enigma-m4-landing.lukasz-perek.workers.dev",
).origin;
const home = (locale) => (locale === "en" ? "/" : `/${locale}/`);
const route = (locale) => `${home(locale)}learn/was-enigma-really-broken/`;
const dist = (path) => new URL(`../dist${path}`, import.meta.url);
const sitemap = await readFile(dist("/sitemap.xml"), "utf8");
let citationOrder;

for (const locale of locales) {
  const path = route(locale);
  const landing = await readFile(dist(`${home(locale)}index.html`), "utf8");
  assert.equal(
    sitemap.includes(path),
    published,
    `${locale}: sitemap reflects publication status`,
  );
  assert.equal(
    landing.includes(`href="${path}"`),
    preview,
    `${locale}: preview entry gate`,
  );
  if (!preview) {
    await assert.rejects(readFile(dist(`${path}index.html`)), {
      code: "ENOENT",
    });
    continue;
  }
  const html = await readFile(dist(`${path}index.html`), "utf8");
  const related = html.match(
    /<nav class="related-reading"[\s\S]*?<\/nav>/,
  )?.[0];
  assert.ok(
    related?.includes(`href="${home(locale)}learn/enigma/"`),
    `${locale}: continue to foundations lesson`,
  );
  assert.ok(
    html.includes(`href="${home(locale)}#reading"`),
    `${locale}: return to reading selection`,
  );
  assert.ok(
    html.includes(`<html lang="${locale}">`),
    `${locale}: document language`,
  );
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${locale}: single h1`);
  assert.ok(
    html.includes(
      `name="robots" content="${published && !editorialPreview && process.env.PUBLIC_SITE_INDEXING === "true" ? "index, follow" : "noindex, nofollow"}"`,
    ),
    `${locale}: publication indexing`,
  );
  assert.ok(
    html.includes(`rel="canonical" href="${origin}${path}"`),
    `${locale}: canonical`,
  );
  assert.equal(
    html.includes('role="note"'),
    !published,
    `${locale}: review notice only for candidates`,
  );
  const metadata = seo[locale];
  assert.ok([...metadata.seoTitle].length <= 60, `${locale}: SEO title length`);
  assert.ok(
    [...metadata.metaDescription].length <= 160,
    `${locale}: meta description length`,
  );
  assert.equal(
    metadata.slug,
    publication.slug,
    `${locale}: stable suggested slug`,
  );
  assert.ok(metadata.keywords.length >= 3, `${locale}: editorial keywords`);
  const escape = (value) =>
    value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
  assert.ok(
    html.includes(`<title>${metadata.seoTitle}</title>`),
    `${locale}: SEO title rendered`,
  );
  for (const [attribute, name, value] of [
    ["name", "description", metadata.metaDescription],
    ["property", "og:title", metadata.ogTitle],
    ["property", "og:description", metadata.ogDescription],
  ]) {
    assert.ok(
      html.includes(`${attribute}="${name}" content="${escape(value)}"`),
      `${locale}: ${name}`,
    );
  }
  assert.ok(
    html.includes('property="og:type" content="article"'),
    `${locale}: article sharing type`,
  );
  const faq = html.match(/<section id="faq"[\s\S]*?<\/section>/)?.[0];
  assert.ok(faq, `${locale}: visible FAQ section`);
  assert.equal(
    (faq.match(/<details\b/g) ?? []).length,
    metadata.faq.length,
    `${locale}: complete FAQ`,
  );
  for (const item of metadata.faq)
    assert.ok(faq.includes(item.question), `${locale}: localized FAQ question`);
  for (const link of metadata.internalLinks) {
    assert.ok(
      html.includes(`href="${link.href}"`),
      `${locale}: suggested internal link implemented`,
    );
    const [target, anchor] = link.href.split("#");
    const targetHtml = await readFile(dist(`${target}index.html`), "utf8");
    if (anchor)
      assert.ok(
        targetHtml.includes(`id="${anchor}"`),
        `${locale}: internal link anchor exists`,
      );
  }
  for (const alternate of locales) {
    assert.ok(
      html.includes(
        `hreflang="${alternate}" href="${origin}${route(alternate)}"`,
      ),
      `${locale}: equivalent ${alternate}`,
    );
    assert.ok(
      html.includes(`<option value="${route(alternate)}"`),
      `${locale}: picker ${alternate}`,
    );
  }
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, `${locale}: unique ids`);
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(
      ids.includes(decodeURIComponent(target)),
      `${locale}: anchor ${target}`,
    );
  }
  for (const id of [
    "p1",
    "p2",
    "b1",
    "a2",
    "i1",
    "i2",
    "i3",
    "i4",
    "i5",
    "i6",
    "i7",
  ]) {
    assert.ok(ids.includes(id), `${locale}: bibliography ${id}`);
  }
  assert.equal(
    (html.match(/type="checkbox"/g) ?? []).length,
    editorialPreview ? 10 : 0,
    `${locale}: editorial checklists are preview-only`,
  );
  assert.equal(
    html.includes("data-editorial-only"),
    editorialPreview,
    `${locale}: editorial appendix is preview-only`,
  );
  const appendix = await readFile(
    new URL(`../src/articles/appendix-${locale}.md`, import.meta.url),
    "utf8",
  );
  for (const [, heading] of appendix.matchAll(/^## (.+)$/gm)) {
    assert.equal(
      html.includes(heading.trim()),
      editorialPreview,
      `${locale}: editorial heading and TOC entry excluded from production`,
    );
  }
  const firstEditorialParagraph = appendix
    .split(/\r?\n/)
    .find((line) => line && !line.startsWith("#"));
  assert.equal(
    html
      .replace(/['’]/g, "")
      .includes(firstEditorialParagraph.replace(/['’]/g, "")),
    editorialPreview,
    `${locale}: review instructions are not hidden in public HTML`,
  );
  const articleHtml = html.match(/<article\b[\s\S]*?<\/article>/)?.[0];
  assert.ok(articleHtml, `${locale}: article exists`);
  assert.equal(
    (articleHtml.match(/<img\b/g) ?? []).length,
    5,
    `${locale}: five photographs`,
  );
  for (const item of media) {
    assert.ok(
      articleHtml.includes(`data-media-id="${item.id}"`),
      `${locale}: registered photo ${item.id}`,
    );
    assert.ok(
      articleHtml.includes(`href="${item.licenseUrl}"`),
      `${locale}: license ${item.id}`,
    );
  }
  for (const id of ["cryptologists", "machines", "sheets", "bombe", "timeline"])
    assert.ok(ids.includes(`media-${id}`), `${locale}: illustration ${id}`);
  for (const [, attributes] of articleHtml.matchAll(/<img\b([^>]+)>/g)) {
    assert.ok(
      /alt="[^"]+"/.test(attributes),
      `${locale}: meaningful alternative text`,
    );
    assert.ok(
      /src="\/_astro\//.test(attributes),
      `${locale}: locally hosted image`,
    );
  }
  const markdown = await readFile(
    new URL(`../src/articles/${locale}.md`, import.meta.url),
    "utf8",
  );
  const citations = [...markdown.matchAll(/\]\(#([pbia]\d)\)/g)].map(
    (match) => match[1],
  );
  if (citationOrder)
    assert.deepEqual(
      citations,
      citationOrder,
      `${locale}: claim citations match English`,
    );
  else citationOrder = citations;
  if (locale === "en") {
    const body = markdown.split("---")[2].split("## Key Takeaways")[0];
    const words =
      body
        .replace(/<[^>]*>/g, "")
        .replace(/\[[^\]]+\]\([^)]*\)/g, "")
        .match(/\b[\w’'-]+\b/g) ?? [];
    assert.ok(
      words.length >= 2500 && words.length <= 3500,
      `English article length: ${words.length}`,
    );
    console.log(
      `English article: ${words.length} words before takeaways and supplements.`,
    );
  } else {
    assert.ok(
      !html.includes("Editorial preview —"),
      `${locale}: translated review notice`,
    );
    assert.ok(
      !html.includes("This workflow applies"),
      `${locale}: translated workflow`,
    );
  }
}
console.log(
  preview
    ? "Verified historical article: five complete routes, sourced FAQ, SEO metadata, media, publication indexing and preview-only editorial materials."
    : "Verified publication gate: unapproved article routes and navigation are absent from ordinary builds.",
);
