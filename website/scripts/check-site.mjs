import assert from "node:assert/strict";
import workedPublication from "../src/articles/how-enigma-worked/publication.json" with { type: "json" };
import reviewPublication from "../src/articles/review/publication.json" with { type: "json" };
import reviewStatus from "../src/articles/review/status.json" with { type: "json" };
import practicePublication from "../src/learning/practice-publication.json" with { type: "json" };
import { readFile } from "node:fs/promises";
const publication = JSON.parse(
  await readFile(
    new URL("../src/articles/publication.json", import.meta.url),
    "utf8",
  ),
);

const expectedLocales = {
  en: {
    skip: "Skip to content",
    navigation: "Main navigation",
    copyright: "Łukasz Perek",
  },
  pl: {
    skip: "Przejdź do treści",
    navigation: "Nawigacja główna",
    copyright: "Łukasz Perek",
  },
  it: {
    skip: "Vai al contenuto",
    navigation: "Navigazione principale",
    copyright: "Łukasz Perek",
  },
  de: {
    skip: "Zum Inhalt springen",
    navigation: "Hauptnavigation",
    copyright: "Łukasz Perek",
  },
  ja: {
    skip: "本文へ移動",
    navigation: "メインナビゲーション",
    copyright: "Łukasz Perek",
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
    html.includes('id="support"'),
    `${locale}: project support section`,
  );
  for (const href of [
    "https://github.com/sponsors/wrogistefan",
    "https://ko-fi.com/lukaszperek",
    "https://buymeacoffee.com/lukaszperek",
  ]) {
    assert.ok(
      html.includes(`href="${href}"`),
      `${locale}: support destination ${href}`,
    );
    assert.ok(
      !html.includes(`src="${href}`),
      `${locale}: no third-party funding widget`,
    );
  }
  const home = locale === "en" ? "/" : `/${locale}/`;
  assert.ok(html.includes('id="reading"'), `${locale}: reading selection`);
  assert.ok(
    html.indexOf('id="reading"') < html.indexOf('id="machine"'),
    `${locale}: educational content precedes simulator presentation`,
  );
  const intro = html.match(
    /<section class="reading-intro[\s\S]*?<\/section>/,
  )?.[0];
  assert.ok(
    intro?.includes(`href="${home}learn/enigma/"`),
    `${locale}: lesson accessible directly from introduction`,
  );
  const mainNav = html.match(/<nav class="main-nav"[\s\S]*?<\/nav>/)?.[0];
  assert.ok(
    mainNav?.includes(`href="${home}#learn"`),
    `${locale}: primary navigation opens the complete learning selection`,
  );
  assert.ok(
    mainNav?.includes('<details class="project-nav"'),
    `${locale}: secondary project links grouped without JavaScript`,
  );
  const editorialPreview =
    publication.status === "published" ||
    process.env.PUBLIC_EDITORIAL_PREVIEW === "true";
  assert.equal(
    html.includes('id="articles"'),
    editorialPreview,
    `${locale}: article selection follows publication gate`,
  );
  if (editorialPreview) {
    assert.ok(
      intro?.includes('href="#reading"'),
      `${locale}: introduction opens the complete reading selection`,
    );
    assert.ok(
      mainNav.indexOf(`${home}#articles`) <
        mainNav.indexOf(`${home}#get-started`),
      `${locale}: articles precede simulator navigation`,
    );
  }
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
  for (const variant of ["m3-light", "m4-dark"]) {
    const screenshot = `/images/enigma-gui-${locale}-${variant}.png`;
    assert.ok(html.includes(`src="${screenshot}"`), `${locale} GUI ${variant}`);
    assert.ok(
      html.includes(`href="${screenshot}"`),
      `${locale} full-size GUI ${variant}`,
    );
    const png = await readFile(
      new URL(`../dist${screenshot}`, import.meta.url),
    );
    assert.equal(png.readUInt32BE(16), 1280, `${locale} screenshot width`);
    assert.equal(png.readUInt32BE(20), 960, `${locale} screenshot height`);
  }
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
      'href="https://github.com/wrogistefan/enigma_m4/releases/tag/v1.1.2"',
    ),
    `${locale} published desktop release link`,
  );
  assert.ok(
    html.includes(
      'href="https://github.com/wrogistefan/enigma_m4/blob/v1.1.2/docs/desktop/WINDOWS_DOWNLOAD.md"',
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
assert.equal(
  sitemapEntries.length,
  Object.keys(expectedLocales).length *
    (6 +
      Number(publication.status === "published") +
      Number(workedPublication.status === "published") +
      (reviewPublication.status === "published"
        ? Object.keys(reviewStatus).length
        : 0) +
      (practicePublication.status === "published" &&
      practicePublication.ownerApproved
        ? 3
        : 0)),
);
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

for (const locale of Object.keys(expectedLocales)) {
  for (const section of ["about", "roadmap", "projects"]) {
    const path = `${locale === "en" ? "/" : `/${locale}/`}${section}/`;
    const html = await readFile(
      new URL(`../dist${path}index.html`, import.meta.url),
      "utf8",
    );
    assert.ok(html.includes(`<html lang="${locale}">`), `${path} language`);
    assert.ok(
      html.includes(`<link rel="canonical" href="${siteOrigin}${path}">`),
      `${path} canonical`,
    );
    assert.ok(html.includes('id="main"'), `${path} main landmark`);
    assert.equal(
      (html.match(/<h1\b/g) ?? []).length,
      1,
      `${path} single main heading`,
    );
    if (locale === "pl") {
      assert.ok(
        html.includes("Strona główna"),
        `${path} Polish characters preserved`,
      );
      assert.doesNotMatch(
        html,
        /<h[12][^>]*>[^<]*\?/,
        `${path} headings are not encoding-corrupted`,
      );
    }
    assert.ok(
      sitemapUrls.includes(`${siteOrigin}${path}`),
      `${path} indexed route`,
    );
    for (const alternate of Object.keys(expectedLocales)) {
      const target = `${alternate === "en" ? "/" : `/${alternate}/`}${section}/`;
      assert.ok(
        html.includes(`hreflang="${alternate}" href="${siteOrigin}${target}"`),
        `${path} equivalent-language URL`,
      );
      assert.ok(
        html.includes(`<option value="${target}"`),
        `${path} language switch preserves section`,
      );
    }
    assert.ok(
      html.includes(expectedLocales[locale].skip),
      `${path} translated shell`,
    );
    if (locale !== "en") {
      assert.ok(
        !html.includes("Understand the system. Test it in practice."),
        `${path} no English content fallback`,
      );
      assert.ok(
        !html.includes("Download Windows release 1.1.2"),
        `${path} translated download action`,
      );
    }
    for (const match of html.matchAll(/href="(\/[^"#]*)(?:#[^"]*)?"/g)) {
      const target = new URL(match[1], siteOrigin).pathname;
      const file = target.endsWith("/") ? `${target}index.html` : target;
      await readFile(new URL(`../dist${file}`, import.meta.url));
    }
  }
}
console.log(
  "Verified platform pages: about, roadmap, projects (all five locales)",
);

for (const locale of Object.keys(expectedLocales)) {
  const prefix = locale === "en" ? "/" : `/${locale}/`;
  const path = `${prefix}privacy/`;
  const html = await readFile(
    new URL(`../dist${path}index.html`, import.meta.url),
    "utf8",
  );
  assert.ok(html.includes(`<html lang="${locale}">`), `${path} language`);
  assert.ok(
    html.includes(`<link rel="canonical" href="${siteOrigin}${path}">`),
    `${path} canonical`,
  );
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${path} one heading`);
  for (const id of [
    "local-processing",
    "preferences",
    "clipboard",
    "choices",
    "external-services",
    "support",
  ]) {
    assert.ok(html.includes(`id="${id}"`), `${path} ${id} disclosure`);
  }
  for (const alternate of Object.keys(expectedLocales)) {
    const alternatePath = `${alternate === "en" ? "/" : `/${alternate}/`}privacy/`;
    assert.ok(
      html.includes(
        `hreflang="${alternate}" href="${siteOrigin}${alternatePath}"`,
      ),
      `${path} privacy language counterpart`,
    );
  }
  assert.ok(
    html.includes('hreflang="x-default" href="' + siteOrigin + '/privacy/"'),
    `${path} default counterpart`,
  );
  assert.ok(
    html.includes('href="https://github.com/wrogistefan/enigma_m4/issues"'),
    `${path} actual support destination`,
  );
  assert.match(html, /<time\b[^>]*datetime="\d{4}-\d{2}-\d{2}"[^>]*>/);
  assert.ok(
    sitemapUrls.includes(`${siteOrigin}${path}`),
    `${path} indexed route registry`,
  );
  const home = await readFile(
    new URL(`../dist${prefix}index.html`, import.meta.url),
    "utf8",
  );
  assert.ok(
    home.includes(`href="${path}"`),
    `${locale} discoverable privacy link`,
  );
}
console.log(
  "Verified desktop privacy routes, disclosures and language counterparts (five locales)",
);
