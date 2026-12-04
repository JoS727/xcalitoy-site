// calitoy.com edge routing.
// 1) author.calitoy.com serves the Author section (/author/) of this site.
// 2) Anything this deployment does not carry (the /api/contact handler, merch
//    catalog images, etc.) is served from the frozen 2026-12-02 "Four Doors"
//    production deployment, so no existing feature is lost.
const FROZEN = 'https://a7dbcb41.calitoy.pages.dev';

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);

  if (url.hostname === 'author.calitoy.com') {
    if (url.pathname === '/' || url.pathname === '/index.html') {
      return env.ASSETS.fetch(new Request(new URL('/author/', url), request));
    }
  }

  if (url.pathname.startsWith('/api/')) {
    return fetch(new Request(FROZEN + url.pathname + url.search, request));
  }

  const res = await next();
  const isFile = /\.[a-z0-9]{2,5}$/i.test(url.pathname) && !/\.html?$/i.test(url.pathname);
  const spaFallback = isFile && (res.headers.get('content-type') || '').includes('text/html');
  if ((res.status === 404 || spaFallback) && (request.method === 'GET' || request.method === 'HEAD')) {
    const alt = await fetch(FROZEN + url.pathname + url.search, { method: request.method });
    if (alt.ok) return alt;
  }
  return res;
}
