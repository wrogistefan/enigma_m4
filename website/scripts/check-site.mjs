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
  assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
  assert.ok(
    html.includes('hreflang="x-default"'),
    `${locale} default language link`,
  );
  assert.ok(html.includes(`href="/${locale === "en" ? "" : `${locale}/`}"`));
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
assert.equal(robots, "User-agent: *\nDisallow: /\n");

console.log(
  `Verified localized static pages: ${Object.keys(expectedLocales).join(", ")}`,
);
