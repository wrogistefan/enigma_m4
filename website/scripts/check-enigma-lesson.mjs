import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const publication = JSON.parse(
  await readFile(
    new URL("../src/articles/publication.json", import.meta.url),
    "utf8",
  ),
);

const locales = ["en", "pl", "de", "it", "ja"];
const sitemap = await readFile(
  new URL("../dist/sitemap.xml", import.meta.url),
  "utf8",
);
const home = (locale) => (locale === "en" ? "/" : `/${locale}/`);
const titles = {
  en: "Enigma: from a keypress to a cipher",
  pl: "Enigma: od klawisza do szyfrogramu",
  de: "Enigma: vom Tastendruck zum Geheimtext",
  it: "Enigma: dal tasto al testo cifrato",
  ja: "Enigma：キー入力から暗号文まで",
};
for (const locale of locales) {
  const path = `${home(locale)}learn/enigma/`;
  const html = await readFile(
    new URL(`../dist${path}index.html`, import.meta.url),
    "utf8",
  );
  assert.ok(html.includes(`<html lang="${locale}">`), `${path} language`);
  assert.ok(
    html.includes(`href="${home(locale)}#reading"`),
    `${path}: return to reading selection`,
  );
  const related = html.match(
    /<nav class="related-reading"[\s\S]*?<\/nav>/,
  )?.[0];
  assert.ok(related, `${path}: onward reading navigation`);
  assert.equal(
    related.includes(`href="${home(locale)}learn/was-enigma-really-broken/"`),
    publication.status === "published" ||
      process.env.PUBLIC_EDITORIAL_PREVIEW === "true",
    `${path}: related article follows publication gate`,
  );
  assert.ok(html.includes(titles[locale]), `${path} translated title`);
  assert.ok(
    html.includes(
      `name="robots" content="${process.env.PUBLIC_SITE_INDEXING === "true" ? "index, follow" : "noindex, nofollow"}"`,
    ),
    `${path} follows the selected indexing policy`,
  );
  assert.ok(
    sitemap.includes(path),
    `${path} published lesson included in sitemap`,
  );
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${path} single h1`);
  assert.equal(
    (html.match(/<main\b[\s\S]*?<\/main>/)?.[0].match(/<details\b/g) ?? [])
      .length,
    3,
    `${path} exercises available without JavaScript`,
  );
  assert.equal(
    (html.match(/<figure\b/g) ?? []).length,
    3,
    `${path} diagrams and equation`,
  );
  assert.equal(
    (html.match(/<script\b/g) ?? []).length,
    1,
    `${path} only shared language picker script`,
  );
  for (const id of [
    "history",
    "signal",
    "settings",
    "mathematics",
    "stepping",
    "practice",
    "historical-message",
    "sources",
  ]) {
    assert.ok(html.includes(`id="${id}"`), `${path} ${id} section`);
  }
  assert.ok(html.includes("Łukasz Perek"), `${path} author copyright`);
  assert.ok(!html.includes("NEAM"), `${path} no misspelled basic setting`);
  for (const setting of [
    "VIII,VI,V",
    "11,4,15,4",
    "M,E,A,N",
    "Z,S,D,C",
    "C-THIN",
    "QEOB",
    "CDSZ",
  ]) {
    assert.ok(html.includes(setting), `${path} historical setting ${setting}`);
  }
  for (const kind of ["ciphertext", "plaintext"]) {
    const block = html.match(
      new RegExp(
        `<pre[^>]*data-historical-${kind}[^>]*><code[^>]*>([\\s\\S]*?)</code></pre>`,
      ),
    );
    assert.ok(block, `${path} copyable historical ${kind}`);
    assert.equal(
      block[1].replace(/\s/g, "").length,
      372,
      `${path} complete historical ${kind}`,
    );
    if (kind === "ciphertext") {
      assert.ok(
        block[1].startsWith("LANO TCTO"),
        `${path} body starts at LANO`,
      );
      assert.ok(block[1].endsWith("QEKT HSJW"), `${path} body ends at HSJW`);
      assert.ok(!block[1].includes("DUHF"), `${path} indicators removed`);
    }
  }
  for (let index = 0; index < 26; index++) {
    const letter = String.fromCharCode(65 + index);
    assert.match(
      html,
      new RegExp(
        `<th scope="row"[^>]*>${letter}</th>\\s*<td[^>]*>${index}</td>`,
      ),
      `${path} ring ${letter}=${index}`,
    );
  }
  for (let number = 1; number <= 10; number++) {
    assert.ok(
      html.includes(`id="source-${number}"`),
      `${path} reference ${number}`,
    );
  }
  for (const match of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(
      html.includes(`id="${match[1]}"`),
      `${path} valid fragment ${match[1]}`,
    );
  }
  for (const alternate of locales) {
    const target = `${home(alternate)}learn/enigma/`;
    assert.ok(
      html.includes(`<option value="${target}"`),
      `${path} equivalent-language selection`,
    );
    assert.ok(
      html.includes(`hreflang="${alternate}"`),
      `${path} alternate metadata`,
    );
  }
  // These are boundary facts, not a simulator implementation in the browser.
  for (const state of ["ADU", "ADV", "AEW", "BFX", "AEV", "BFW", "BGW"]) {
    assert.ok(html.includes(state), `${path} mechanical boundary ${state}`);
  }
  assert.ok(html.includes("AAAAA → BDZGO"), `${path} known-answer example`);
  assert.ok(
    html.includes("move_middle = right_notch or middle_notch"),
    `${path} combines triggers with OR`,
  );
  assert.ok(
    html.includes("A → A → A → C → D → F → S"),
    `${path} outbound worked example`,
  );
  assert.ok(
    html.includes("S → S → E → B → B → B → B"),
    `${path} return worked example`,
  );
  assert.ok(
    !html.includes('https://enigma.edu.pl/learn/enigma/" target'),
    `${path} no external preview jump`,
  );
  const landing = await readFile(
    new URL(`../dist${home(locale)}index.html`, import.meta.url),
    "utf8",
  );
  assert.ok(landing.includes(`href="${path}"`), `${locale} local entry point`);
}
console.log(
  "Verified Enigma lesson: five locales, citations, mechanical examples, no-JS exercises and published metadata.",
);
