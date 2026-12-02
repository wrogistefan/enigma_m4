const value = process.env.PUBLIC_SITE_URL;

if (!value) {
  throw new Error("Provide site_url before enabling search indexing.");
}

let url;
try {
  url = new URL(value);
} catch {
  throw new Error("site_url must be a valid HTTPS origin.");
}

if (
  url.protocol !== "https:" ||
  url.pathname !== "/" ||
  url.search ||
  url.hash
) {
  throw new Error(
    "site_url must be an HTTPS origin without a path, query, or fragment.",
  );
}

console.log(`Search indexing enabled for ${url.origin}`);
