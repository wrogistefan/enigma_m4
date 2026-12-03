import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const expectedLocales = {
  en: {
    skip: "Skip to content",
    navigation: "Main navigation",
    copyright: "Enigma M4 contributors",
  },
  pl: {
    skip: "Przejdź do treści",
    navigation: "Nawigacja główna",
    copyright: "Współtwórcy Enigmy M4",
  },
  it: {
    skip: "Vai al contenuto",
    navigation: "Navigazione principale",
    copyright: "Contributori di Enigma M4",
  },
  de: {
    skip: "Zum Inhalt springen",
    navigation: "Hauptnavigation",
    copyright: "Mitwirkende an Enigma M4",
  },
  ja: {
    skip: "本文へ移動",
    navigation: "メインナビゲーション",
    copyright: "Enigma M4のコントリビューター",
  },
};
const indexed = process.argv.includes("--indexed");
const siteOrigin = new URL(
  process.env.PUBLIC_SITE_URL ??
    "https://enigma-m4-landing.lukasz-perek.workers.dev",
).origin;

for (const [locale, labels] of Object.entries(expectedLocales)) {
  const route = locale === "en" ? "index.html" : `${locale}/index.html`;
  const html = await readFile(
    new URL(`../dist/${route}`, import.meta.url),
    "utf8",
  );

  assert.match(
    html,
    new RegExp(`<html lang="${locale}">`),
    `${locale} route language`,
  );
  assert.ok(html.includes(labels.skip), `${locale} translated skip link`);
  assert.ok(
    html.includes(`aria-label="${labels.navigation}"`),
    `${locale} navigation`,
  );
  assert.ok(html.includes(labels.copyright), `${locale} translated footer`);
  assert.ok(html.includes('href="/favicon.svg"'), `${locale} project favicon`);
  assert.match(
    html,
    indexed
      ? /<meta name="robots" content="index, follow"/
      : /<meta name="robots" content="noindex, nofollow"/,
  );
  assert.ok(
    html.includes(
      `<link rel="canonical" href="${siteOrigin}/${locale === "en" ? "" : `${locale}/`}">`,
    ),
    `${locale} canonical URL`,
  );
  assert.ok(
    html.includes('hreflang="x-default"'),
    `${locale} default language link`,
  );
  assert.ok(
    html.includes(`<option value="${locale === "en" ? "/" : `/${locale}/`}"`),
    `${locale} language switch option`,
  );
  assert.ok(html.includes("M4"), `${locale} machine content`);

  if (locale !== "en") {
    assert.ok(
      !html.includes('aria-label="Main navigation"'),
      `${locale} English nav label`,
    );
    assert.ok(
      !html.includes('aria-label="Project links"'),
      `${locale} footer label`,
    );
    assert.ok(
      !html.includes("Enigma M4 contributors"),
      `${locale} English footer credit`,
    );
  }
}

const robots = await readFile(
  new URL("../dist/robots.txt", import.meta.url),
  "utf8",
);
assert.equal(
  robots,
  indexed
    ? `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n",
);

const sitemap = await readFile(
  new URL("../dist/sitemap.xml", import.meta.url),
  "utf8",
);
assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
assert.match(sitemap, /<urlset\b[^>]*>\n/);
assert.match(sitemap, /<\/url>\n\s*<url>/);
const sitemapEntries = sitemap.match(/<url>[\s\S]*?<\/url>/g) ?? [];
assert.equal(sitemapEntries.length, Object.keys(expectedLocales).length);
for (const [index, locale] of Object.keys(expectedLocales).entries()) {
  const path = locale === "en" ? "/" : `/${locale}/`;
  assert.ok(
    sitemapEntries[index].includes(`<loc>${siteOrigin}${path}</loc>`),
    `${locale} sitemap URL`,
  );
  assert.equal(
    (sitemapEntries[index].match(/<xhtml:link\b/g) ?? []).length,
    Object.keys(expectedLocales).length + 1,
    `${locale} sitemap alternate count`,
  );
  for (const alternateLocale of Object.keys(expectedLocales)) {
    assert.ok(
      sitemapEntries[index].includes(`hreflang="${alternateLocale}"`),
      `${locale} sitemap ${alternateLocale} alternate`,
    );
  }
  assert.ok(
    sitemapEntries[index].includes('hreflang="x-default"'),
    `${locale} sitemap x-default alternate`,
  );
}

console.log(
  `Verified localized static pages: ${Object.keys(expectedLocales).join(", ")}`,
);
