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
  const home = locale === "en" ? "/" : `/${locale}/`;
  assert.ok(
    html.includes(`class="brand" href="${home}"`),
    `${locale} header brand preserves language`,
  );
  assert.ok(
    html.includes(`class="footer-brand" href="${home}"`),
    `${locale} footer brand preserves language`,
  );
  for (const section of ["machine", "learn", "get-started"]) {
    assert.ok(
      html.includes(`href="${home}#${section}"`),
      `${locale} navigation targets its localized home`,
    );
    assert.ok(html.includes(`id="${section}"`), `${locale} section exists`);
  }
  assert.match(
    html,
    /<noscript>[\s\S]*class="language-fallback"[\s\S]*<\/noscript>/,
    `${locale} language navigation works without JavaScript`,
  );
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
  for (const alternateLocale of Object.keys(expectedLocales)) {
    assert.ok(
      html.includes(`hreflang="${alternateLocale}"`),
      `${locale} ${alternateLocale} alternate link`,
    );
  }
  assert.ok(
    html.includes(`<option value="${locale === "en" ? "/" : `/${locale}/`}"`),
    `${locale} language switch option`,
  );
  assert.ok(html.includes("M4"), `${locale} machine content`);
  assert.ok(
    html.includes(
      'href="https://github.com/wrogistefan/enigma_m4/releases/tag/v1.1.0"',
    ),
    `${locale} published desktop release link`,
  );
  assert.ok(
    html.includes(
      'href="https://github.com/wrogistefan/enigma_m4/blob/v1.1.0/docs/desktop/WINDOWS_DOWNLOAD.md"',
    ),
    `${locale} release-matched verification guide`,
  );
  assert.ok(html.includes("Windows 11 x64"), `${locale} supported platform`);
  assert.ok(
    html.includes("SHA-256"),
    `${locale} installer verification guidance`,
  );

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
assert.match(
  sitemap,
  /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">\r?\n/,
);
assert.doesNotMatch(sitemap, /<xhtml:link\b/);
assert.match(sitemap, /<\/url>\r?\n\s*<url>/);
const sitemapEntries = sitemap.match(/<url>[\s\S]*?<\/url>/g) ?? [];
assert.equal(sitemapEntries.length, Object.keys(expectedLocales).length);
const sitemapUrls = sitemapEntries.map((entry) => {
  const match = entry.match(/<loc>([^<]+)<\/loc>/);
  assert.ok(match, "sitemap entry has a URL");
  assert.match(entry, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
  assert.match(entry, /<changefreq>weekly<\/changefreq>/);
  assert.match(entry, /<priority>1\.0<\/priority>/);
  return match[1];
});
assert.equal(
  new Set(sitemapUrls).size,
  sitemapUrls.length,
  "unique sitemap URLs",
);
for (const [index, locale] of Object.keys(expectedLocales).entries()) {
  const path = locale === "en" ? "/" : `/${locale}/`;
  assert.ok(
    sitemapEntries[index].includes(`<loc>${siteOrigin}${path}</loc>`),
    `${locale} sitemap URL`,
  );
}

console.log(
  `Verified localized static pages: ${Object.keys(expectedLocales).join(", ")}`,
);
