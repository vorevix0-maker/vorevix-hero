// The build-time prerender (scripts/prerender.mjs) renders each route in Node,
// where there is no window. It sets the path here before rendering.
let prerenderPathname = null;

export function setPrerenderPathname(pathname) {
  prerenderPathname = pathname;
}

export function getPathname() {
  if (prerenderPathname !== null) return prerenderPathname;
  // "/about/" and "/about" are the same page.
  return window.location.pathname.replace(/(.)\/+$/, "$1");
}
