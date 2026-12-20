import { renderToString } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import ScrollToTop from "./components/ScrollToTop";
import WhatsAppButton from "./components/WhatsAppButton";
import { setPrerenderPathname } from "./lib/pathname";

export { prerenderRoutes } from "./prerenderRoutes";

export function render(pathname) {
  setPrerenderPathname(pathname);

  const html = renderToString(
    <HelmetProvider>
      <App />
      <WhatsAppButton />
      <ScrollToTop />
    </HelmetProvider>,
  );

  return { html };
}
