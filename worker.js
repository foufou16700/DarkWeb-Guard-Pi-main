export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/validation-key.txt") {
      return new Response("5f37e882ff104e2d5d4bf4a33ce59054c014b\n", {
        headers: { "content-type": "text/plain; charset=utf-8" }
      });
    }
    return env.ASSETS.fetch(request);
  }
};
