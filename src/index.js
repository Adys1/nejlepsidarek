export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Vynucení HTTPS se zachováním cesty, parametrů i hostname.
    if (url.protocol === "http:") {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  },
};
