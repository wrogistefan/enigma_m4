import assert from "node:assert/strict";
import { mock, test } from "node:test";
import worker from "../worker.mjs";

test("diagnostics preserve asset responses and exclude request secrets", async () => {
  const log = mock.method(console, "log", () => {});
  try {
    for (const [path, status] of [
      ["/sitemap.xml", 200],
      ["/robots.txt", 404],
    ]) {
      const request = new Request(
        `https://example.test${path}?secret=synthetic`,
        {
          headers: {
            "user-agent": "Googlebot synthetic-private-value",
            cookie: "secret=synthetic",
          },
        },
      );
      const original = new Response("synthetic asset", {
        status,
        headers: { "content-type": "application/xml", etag: '"synthetic"' },
      });
      const result = await worker.fetch(request, {
        ASSETS: {
          fetch: async (forwarded) => {
            assert.equal(forwarded, request);
            return original;
          },
        },
      });
      assert.equal(result, original);
      assert.equal(await result.text(), "synthetic asset");
      assert.deepEqual(log.mock.calls.at(-1).arguments, [
        {
          event: "crawler_asset_response",
          path,
          status,
          client: "googlebot",
        },
      ]);
    }
    await worker.fetch(new Request("https://example.test/pl/"), {
      ASSETS: { fetch: async () => new Response("page") },
    });
    assert.equal(log.mock.calls.length, 2);
  } finally {
    log.mock.restore();
  }
});

test("asset failures remain failures and emit a minimal error event", async () => {
  const log = mock.method(console, "error", () => {});
  const failure = new Error("synthetic failure");
  try {
    await assert.rejects(
      worker.fetch(new Request("https://example.test/sitemap.xml"), {
        ASSETS: {
          fetch: async () => {
            throw failure;
          },
        },
      }),
      (error) => error === failure,
    );
    assert.deepEqual(log.mock.calls[0].arguments, [
      {
        event: "crawler_asset_error",
        path: "/sitemap.xml",
        client: "other",
      },
    ]);
  } finally {
    log.mock.restore();
  }
});
