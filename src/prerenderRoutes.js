// Every public URL that gets its own HTML file at build time.
// Add a path here when you add a page in App.jsx, otherwise it returns 404.
const countries = ["australia", "new-zealand", "united-arab-emirates"];
const countryServices = [
  "web-design",
  "web-development",
  "ui-ux-design",
  "seo-services",
  "branding-services",
  "digital-marketing",
];

export const prerenderRoutes = [
  "/",
  "/services",
  "/services/web-design",
  "/services/web-development-services",
  "/services/seo-services",
  "/services/ui-ux-design-services",
  "/services/branding",
  "/services/digital-marketing",
  "/about",
  "/portfolio",
  "/contact",
  "/blog",
  "/privacy-policy",
  "/terms-and-conditions",
  ...countries.flatMap((country) =>
    countryServices.map((service) => `/${country}/${service}`),
  ),
];
