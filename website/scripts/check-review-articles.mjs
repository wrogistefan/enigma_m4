import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const preview = process.argv.includes("--preview");
const locales = ["en", "pl", "de", "it", "ja"];
const slugs = ["rejewski-rozycki-zygalski", "enigma-rotors"];
const seo = JSON.parse(
  readFileSync(
    new URL("../../docs/editorial/003-004-seo.json", import.meta.url),
    "utf8",
  ),
);
const decode = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#(?:39|x27);/g, "'");
const sitemap = readFileSync(
  new URL("../dist/sitemap.xml", import.meta.url),
  "utf8",
);
for (const slug of slugs) {
  for (const locale of locales) {
    const prefix = locale === "en" ? "" : `${locale}/`;
    const route = `${prefix}learn/${slug}/`;
    const metadata = seo[slug][locale];
    assert.ok(metadata.keywords.length > 0);
    assert.equal(metadata.faq.length, 4);
    assert.ok(metadata.faq.every((item) => item.source_ids.length > 0));
    const file = new URL(`../dist/${route}index.html`, import.meta.url);
    assert.equal(existsSync(file), preview, `${route}: preview isolation`);
    assert.ok(
      !sitemap.includes(`/learn/${slug}/`),
      `${route}: sitemap isolation`,
    );
    if (!preview) continue;
    const html = readFileSync(file, "utf8");
    assert.match(html, /name="robots" content="[^"]*noindex/);
    assert.match(html, /<html[^>]+lang="/);
    assert.match(html, /class="article-toc"/);
    assert.match(html, /id="s1"/);
    assert.match(html, /id="s2"/);
    assert.ok(!html.includes("<iframe"), "No unreviewed video embeds");
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
    const description = html.match(/name="description" content="([^"]*)"/)?.[1];
    assert.equal(decode(title), metadata.title, `${route}: exported title`);
    assert.equal(
      decode(description),
      metadata.description,
      `${route}: exported description`,
    );
    assert.ok(title && [...title].length <= 60, `${route}: title length`);
    assert.ok(
      description && [...description].length <= 160,
      `${route}: description length`,
    );
    assert.match(html, /property="og:title"/);
    assert.match(html, /property="og:description"/);
    for (const language of locales) {
      assert.ok(
        html.includes(`hreflang="${language}"`),
        `${route}: ${language}`,
      );
    }
    for (const target of [
      "enigma",
      "was-enigma-really-broken",
      "how-did-enigma-work-step-by-step",
    ]) {
      assert.ok(
        html.includes(`href="/${prefix}learn/${target}/"`),
        `${route}: ${target}`,
      );
    }
    const anchorLinks = [...html.matchAll(/href="#([^"]+)"/g)];
    for (const [, id] of anchorLinks) {
      assert.ok(html.includes(`id="${id}"`), `${route}: anchor ${id}`);
    }
  }
}
console.log(
  `Review article ${preview ? "preview" : "production exclusion"} checks passed (10 routes).`,
);
