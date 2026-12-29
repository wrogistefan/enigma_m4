import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import publication from "../src/learning/practice-publication.json" with { type: "json" };
import navigation from "../src/learning/practice-navigation.json" with { type: "json" };
import repeated from "../src/learning/repeated-letters/metadata.json" with { type: "json" };
import initial from "../src/learning/initial-state/metadata.json" with { type: "json" };
import stepping from "../src/learning/double-stepping/metadata.json" with { type: "json" };

const slugs = ["repeated-letters", "initial-state", "double-stepping"];
const metadata = [repeated, initial, stepping];
const read = (route) =>
  readFileSync(new URL(`../dist${route}index.html`, import.meta.url), "utf8");
if (publication.status !== "published" || !publication.ownerApproved)
  throw new Error(
    "This publication check requires the owner-approved lesson release",
  );
for (const locale of ["en", "pl", "de", "it", "ja"]) {
  const home = locale === "en" ? "/" : `/${locale}/`;
  const html = read(home);
  const intro =
    html.match(/<section class="reading-intro[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.ok(intro.includes('href="#reading"'));
  assert.ok(intro.includes(`href="${home}learn/enigma/"`));
  assert.ok(intro.includes(navigation[locale].foundations));
  assert.ok(html.includes('id="learn"'));
  assert.ok(html.includes('id="practice"'));
  const mainNav = html.match(/<nav class="main-nav"[\s\S]*?<\/nav>/)?.[0] ?? "";
  assert.ok(mainNav.includes(`href="${home}#learn"`));
  const order = slugs.map((slug) =>
    html.indexOf(`data-published-practice="${slug}"`),
  );
  assert.ok(order.every((index) => index >= 0));
  assert.ok(order[0] < order[1] && order[1] < order[2]);
  for (const [index, slug] of slugs.entries()) {
    const route = `${home}learn/practice/${slug}/`;
    const lesson = read(route);
    const nav =
      lesson.match(/<nav class="lesson-navigation"[\s\S]*?<\/nav>/)?.[0] ?? "";
    assert.ok(nav.includes(`href="${home}#learn"`));
    for (const neighbour of [index - 1, index + 1].filter(
      (n) => n >= 0 && n < slugs.length,
    ))
      assert.ok(
        nav.includes(`href="${home}learn/practice/${slugs[neighbour]}/"`),
      );
    assert.ok(!nav.includes(`href="${route}"`));
    assert.ok(html.includes(metadata[index][locale].title));
    if (process.env.PUBLIC_LESSON_PREVIEW !== "true")
      assert.ok(!lesson.includes('role="note"'));
  }
  const roadmap = read(`${home}roadmap/`);
  assert.ok(roadmap.includes("1.2.0") && roadmap.includes("1.1.2"));
  for (const route of [
    "learn/enigma/",
    "learn/enigma-rotors/",
    "learn/why-i-built-enigma/",
  ])
    assert.ok(read(`${home}${route}`).includes(`href="${home}#practice"`));
}

const sitemap = readFileSync(
  new URL("../dist/sitemap.xml", import.meta.url),
  "utf8",
);
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => new URL(match[1]).pathname,
);
assert.equal(paths.length, 70);
assert.equal(new Set(paths).size, 70);
for (const path of paths) {
  const html = read(path);
  for (const match of html.matchAll(/href="(\/[^"\s]*|#[^"\s]+)"/g)) {
    const target = new URL(
      match[1].replaceAll("&amp;", "&"),
      `https://enigma.edu.pl${path}`,
    );
    if (!target.pathname.endsWith("/")) continue;
    const destination = read(target.pathname);
    if (target.hash)
      assert.ok(
        destination.includes(
          `id="${decodeURIComponent(target.hash.slice(1))}"`,
        ),
        `${path}: valid anchor ${target.hash}`,
      );
  }
}
console.log(
  "Verified 70-page reading navigation, ordered practice entries, sequential lesson links and internal anchors.",
);
