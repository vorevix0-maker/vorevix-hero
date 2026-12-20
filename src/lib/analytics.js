// Google Analytics 4 and Meta Pixel. Both stay off until their IDs are set as
// environment variables (see .env.example), locally and in Vercel.
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;
const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID;

function loadScript(src) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function initAnalytics() {
  if (window.location.pathname === "/dashboard") return;

  if (GA_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`);
  }

  if (PIXEL_ID) {
    const fbq = function fbq() {
      if (fbq.callMethod) {
        fbq.callMethod.apply(fbq, arguments);
      } else {
        fbq.queue.push(arguments);
      }
    };
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;
    loadScript("https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", PIXEL_ID);
    fbq("track", "PageView");
  }
}

// A submitted contact form.
export function trackLead(source) {
  window.gtag?.("event", "generate_lead", { lead_source: source });
  window.fbq?.("track", "Lead", { content_name: source });
}

// A click on a direct contact channel such as WhatsApp.
export function trackContactClick(method) {
  window.gtag?.("event", "contact_click", { method });
  window.fbq?.("track", "Contact", { content_name: method });
}
