import ReactDOM from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import ScrollToTop from "./components/ScrollToTop";
import WhatsAppButton from "./components/WhatsAppButton";
import { initAnalytics } from "./lib/analytics";
import "./App.css";

// Build-time prerendering puts each page's title and meta tags in <head>.
// React renders its own on mount, so drop the static copies first.
document.head.querySelectorAll("[data-prerendered]").forEach((tag) => tag.remove());

initAnalytics();

ReactDOM.createRoot(document.getElementById("root")).render(
  <HelmetProvider>
    <App />
    <WhatsAppButton />
    <ScrollToTop />
  </HelmetProvider>
);
