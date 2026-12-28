import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";

const preview = process.argv.includes("--preview");
const publication = JSON.parse(
  readFileSync(
    new URL("../src/articles/review/publication.json", import.meta.url),
    "utf8",
  ),
);
const published = publication.status === "published";
const available = published || preview;
const approval = JSON.parse(
  readFileSync(
    new URL("../src/articles/review/status.json", import.meta.url),
    "utf8",
  ),
);
if (published)
  assert.ok(
    Object.values(approval).every((item) => item.ownerApproved),
    "Published articles require owner acceptance",
  );
const locales = ["en", "pl", "de", "it", "ja"];
const slugs = [
  "rejewski-rozycki-zygalski",
  "enigma-rotors",
  "why-i-built-enigma",
];
const media = JSON.parse(
  readFileSync(
    new URL("../src/articles/review/media-licenses.json", import.meta.url),
    "utf8",
  ),
);
for (const item of media) {
  assert.ok(
    item.creator && item.source && item.license && item.checked,
    `${item.id}: provenance`,
  );
  if (item.sha256) {
    const bytes = readFileSync(new URL(`../../${item.file}`, import.meta.url));
    assert.equal(
      createHash("sha256").update(bytes).digest("hex"),
      item.sha256,
      `${item.id}: source integrity`,
    );
  }
}
const seo = {
  ...JSON.parse(
    readFileSync(
      new URL("../../docs/editorial/003-004-seo.json", import.meta.url),
      "utf8",
    ),
  ),
  ...JSON.parse(
    readFileSync(
      new URL("../../docs/editorial/005-seo.json", import.meta.url),
      "utf8",
    ),
  ),
};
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
    assert.equal(metadata.faq.length, slug === "why-i-built-enigma" ? 0 : 4);
    assert.ok(metadata.faq.every((item) => item.source_ids.length > 0));
    const file = new URL(`../dist/${route}index.html`, import.meta.url);
    assert.equal(existsSync(file), available, `${route}: publication gate`);
    assert.equal(
      sitemap.includes(`/${route}`),
      published,
      `${route}: sitemap publication`,
    );
    if (!available) continue;
    const html = readFileSync(file, "utf8");
    const indexed =
      published && !preview && process.env.PUBLIC_SITE_INDEXING === "true";
    assert.ok(
      html.includes(
        `name="robots" content="${indexed ? "index, follow" : "noindex, nofollow"}"`,
      ),
      `${route}: indexing`,
    );
    assert.equal(
      /<p role="note" class="source-note"/.test(html),
      false,
      `${route}: owner approval notice`,
    );
    if (slug === "why-i-built-enigma") {
      assert.ok(metadata.faq_policy.includes("explicit owner request"));
      assert.ok(!html.includes("FAQPage"), `${route}: no hidden FAQ schema`);
      assert.ok(!/<h3\b/.test(html), `${route}: no FAQ headings`);
      assert.ok(
        !/Series C|Seria C|Serie C|シリーズC/.test(html),
        `${route}: natural collection name`,
      );
    }
    assert.match(html, /<html[^>]+lang="/);
    assert.match(html, /class="article-toc"/);
    assert.match(html, /id="s1"/);
    assert.match(html, /id="s2"/);
    assert.ok(!html.includes("<iframe"), "No unreviewed video embeds");
    const home = readFileSync(
      new URL(`../dist/${prefix}index.html`, import.meta.url),
      "utf8",
    );
    assert.equal(
      home.includes(`data-published-article="${slug}"`),
      published,
      `${route}: homepage selection`,
    );
    if (published) {
      assert.ok(home.includes(`href="/${route}"`), `${route}: homepage link`);
      const related = html.match(
        /<nav class="related-reading"[\s\S]*?<\/nav>/,
      )?.[0];
      for (const other of slugs.filter((value) => value !== slug)) {
        assert.ok(
          related?.includes(`href="/${prefix}learn/${other}/"`),
          `${route}: onward reading ${other}`,
        );
      }
    }
    const expectedMedia =
      slug === "enigma-rotors"
        ? ["rotor-photo", "rotation", "ring", "alphabet-rings", "m4-windows"]
        : slug === "rejewski-rozycki-zygalski"
          ? ["rejewski-portrait"]
          : [];
    assert.equal(
      [...html.matchAll(/<figure\b/g)].length,
      expectedMedia.length,
      `${route}: media count`,
    );
    for (const id of expectedMedia) {
      assert.ok(
        html.includes(`data-review-media="${id}"`),
        `${route}: media ${id}`,
      );
      const rights = media.find((item) => item.id === id);
      assert.ok(
        html.includes(rights.licenseUrl.replaceAll("&", "&amp;")),
        `${route}: license ${id}`,
      );
    }
    const articleHtml = html
      .split('<article class="article-prose"')[1]
      .split("</article>")[0];
    const photoTags = [...articleHtml.matchAll(/<img\b[^>]*>/g)].map(
      ([tag]) => tag,
    );
    assert.equal(
      photoTags.length,
      slug === "enigma-rotors"
        ? 3
        : slug === "rejewski-rozycki-zygalski"
          ? 1
          : 0,
      `${route}: contextual photographs`,
    );
    for (const tag of photoTags) {
      assert.match(
        tag,
        /alt="[^"]{30,}"/,
        `${route}: meaningful alternative text`,
      );
      assert.match(tag, /width="\d+"/, `${route}: reserved image width`);
      assert.match(tag, /height="\d+"/, `${route}: reserved image height`);
      assert.ok(!/src="https?:/.test(tag), `${route}: locally served media`);
    }
    assert.equal(
      [...html.matchAll(/role="img" aria-label="[^"]{30,}"/g)].length,
      slug === "enigma-rotors" ? 2 : 0,
      `${route}: accessible diagrams`,
    );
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
  `Article ${preview ? "preview" : published ? "publication" : "production exclusion"} checks passed (${slugs.length * locales.length} routes).`,
);
