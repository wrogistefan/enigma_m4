const diagnosticPaths = new Set(["/sitemap.xml", "/robots.txt"]);

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (!diagnosticPaths.has(path)) {
      return env.ASSETS.fetch(request);
    }

    // This label is a client claim, not proof that the request came from Google.
    const userAgent = request.headers.get("user-agent") ?? "";
    const client =
      userAgent
        .match(/Google-InspectionTool|Googlebot|GoogleOther/i)?.[0]
        .toLowerCase() ?? "other";

    let response;
    try {
      response = await env.ASSETS.fetch(request);
    } catch (error) {
      console.error({ event: "crawler_asset_error", path, client });
      throw error;
    }
    console.log({
      event: "crawler_asset_response",
      path,
      status: response.status,
      client,
    });
    return response;
  },
};
