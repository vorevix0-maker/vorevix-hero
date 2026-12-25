import { useEffect, useRef, useState } from "react";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import "./PortfolioPage.css";

const brandCards = [
  {
    name: "Arshi",
    type: "Natural Products",
    href: "#arshi-portfolio",
    image: "/portfolio/arshi-brand-hero-optimized.jpg",
    theme: "arshi",
  },
  {
    name: "A&S Botanics",
    type: "Perfume Brand",
    href: "#as-botanics-portfolio",
    image: "/portfolio/as-botanics-logo.jpg",
    theme: "botanics",
  },
  {
    name: "Dastaan",
    type: "Perfume Collection",
    href: "#dastaan-portfolio",
    image: "/portfolio/dastaan-dp.jpg",
    theme: "dastaan",
  },
];

const websiteProjects = [
  {
    name: "A&S Botanics",
    type: "Online perfume store",
    theme: "botanics",
    desktop: "/portfolio/as-botanics-site-desktop.webp",
    mobile: "/portfolio/as-botanics-site-mobile.webp",
    summary:
      "A complete online store designed and developed by Vorevix: storefront, product catalogue, cart and checkout, built mobile-first.",
    features: ["Product search", "Cart & checkout", "Order tracking", "WhatsApp chat"],
    url: "https://aandsbotanics.com/",
    urlLabel: "aandsbotanics.com",
  },
  {
    name: "Dastaan",
    type: "Online perfume store",
    theme: "dastaan",
    desktop: "/portfolio/dastaan-site-desktop.webp",
    mobile: "/portfolio/dastaan-mobile-hero.jpg",
    summary:
      "A dark, premium storefront for the Dastaan fragrance collection, designed and developed by Vorevix around the brand's black and white identity.",
    features: ["Product search", "Shop & cart", "Customer accounts", "Order tracking"],
    url: "https://xn--dstaan-ita.com/",
    urlLabel: "dàstaan.com",
  },
  {
    name: "PCS Waterproofing",
    type: "Service business website",
    theme: "pcs",
    desktop: "/portfolio/pcs-waterproofing-site-desktop.webp",
    mobile: "/portfolio/pcs-waterproofing-site-mobile.webp",
    summary:
      "A lead-generation website for a roof waterproofing company in Karachi, designed and developed by Vorevix around service pages and free inspection requests.",
    features: ["Service pages", "Quote & inspection requests", "Blog", "Call & WhatsApp"],
    url: "https://pcswaterproofing.pk/",
    urlLabel: "pcswaterproofing.pk",
  },
];

const arshiLabels = [
  {
    title: "Arshi Mango Jam Label",
    category: "Jar Packaging",
    image: "/portfolio/arshi-mango-jam-optimized.jpg",
    tone: "mango",
  },
  {
    title: "Arshi Strawberry Juice",
    category: "Beverage Label",
    image: "/portfolio/arshi-strawberry-juice-optimized.jpg",
    tone: "berry",
  },
  {
    title: "Arshi Orange Juice",
    category: "Beverage Label",
    image: "/portfolio/arshi-orange-juice-optimized.jpg",
    tone: "orange",
  },
];

const arshiCampaigns = [
  {
    title: "Tomatro Billboard Campaign",
    category: "Outdoor Advertising",
    image: "/portfolio/tomatro-billboard-optimized.jpg",
    span: "wide",
  },
  {
    title: "Tomatro Real Taste Creative",
    category: "Social Media Design",
    image: "/portfolio/tomatro-real-taste-optimized.jpg",
  },
  {
    title: "Tomatro 250g Product Ad",
    category: "Product Campaign",
    image: "/portfolio/tomatro-ad-250-optimized.jpg",
  },
];

const arshiPackaging = [
  { title: "Tomatro 1kg Packaging", image: "/portfolio/tomatro-1kg-packaging-optimized.jpg" },
  { title: "Tomatro 500g Packaging", image: "/portfolio/tomatro-500g-packaging-optimized.jpg" },
  { title: "Tomatro 250g Packaging", image: "/portfolio/tomatro-250g-packaging-optimized.jpg" },
  { title: "Tomatro Sachet Packaging", image: "/portfolio/tomatro-sachet-optimized.jpg" },
];

const botanicsVisuals = [
  {
    title: "A&S Botanics Hero Collection",
    category: "Website Hero",
    image: "/portfolio/as-botanics-hero.webp",
    span: "wide",
  },
  {
    title: "Two Scents, One Connection",
    category: "Couple Campaign",
    image: "/portfolio/as-botanics-couple-light.webp",
  },
  {
    title: "Nexor Sunset Creative",
    category: "Product Visual",
    image: "/portfolio/as-botanics-nexor.webp",
  },
  {
    title: "Avectus Nature Creative",
    category: "Product Visual",
    image: "/portfolio/as-botanics-avectus.webp",
  },
  {
    title: "Florse Premium Visual",
    category: "Product Visual",
    image: "/portfolio/as-botanics-florse.webp",
  },
  {
    title: "Dark Couple Campaign",
    category: "Social Campaign",
    image: "/portfolio/as-botanics-couple-dark.webp",
  },
  {
    title: "Velora Perfume Visual",
    category: "Product Visual",
    image: "/portfolio/as-botanics-velora.webp",
  },
];

const botanicsSupport = [
  { title: "A&S Botanics Mobile View", image: "/portfolio/as-botanics-mobile-site.webp" },
  { title: "Founder Visiting Card", image: "/portfolio/as-botanics-cards.webp" },
  { title: "Dastaan Mobile View", image: "/portfolio/dastaan-mobile-hero.jpg" },
  { title: "Founder Visiting Card", image: "/portfolio/dastaan-cards.webp" },
];

const dastaanProducts = [
  { title: "Gumaan Bottle Display", image: "/portfolio/dastaan-product-gumaan.jpg" },
  { title: "Nayab Bottle Display", image: "/portfolio/dastaan-product-nayab.jpg" },
  { title: "Sahiba Bottle Display", image: "/portfolio/dastaan-product-sahiba.jpg" },
  { title: "Shah Bottle Display", image: "/portfolio/dastaan-product-shah.jpg" },
  { title: "Andaaz Bottle Display", image: "/portfolio/dastaan-product-andaaz.jpg" },
  { title: "Haya Bottle Display", image: "/portfolio/dastaan-product-haya.jpg" },
  { title: "Saya Bottle Display", image: "/portfolio/dastaan-product-saya.jpg" },
  { title: "Sultan Bottle Display", image: "/portfolio/dastaan-product-sultan.jpg" },
];

const dastaanStickers = [
  { title: "Haya Sticker Label", image: "/portfolio/dastaan-sticker-haya.jpg" },
  { title: "Sahiba Sticker Label", image: "/portfolio/dastaan-sticker-sahiba.jpg" },
  { title: "Shah Sticker Label", image: "/portfolio/dastaan-sticker-shah.jpg" },
  { title: "Sultan Sticker Label", image: "/portfolio/dastaan-sticker-sultan.jpg" },
];

const dastaanPosts = [
  { title: "Haya Fits Everywhere", category: "Social Post", image: "/portfolio/dastaan-post-haya.jpg" },
  { title: "You Set The Trends", category: "Social Post", image: "/portfolio/dastaan-post-shah.jpg" },
  { title: "Rare Fragrance Moment", category: "Social Post", image: "/portfolio/dastaan-post-nayab.jpg" },
  { title: "Gumaan Presence", category: "Social Post", image: "/portfolio/dastaan-post-gumaan.jpg" },
  { title: "Confidence Has A Scent", category: "Social Post", image: "/portfolio/dastaan-post-confidence.jpg" },
  { title: "Sahiba Attraction", category: "Social Post", image: "/portfolio/dastaan-post-sahiba.jpg" },
  { title: "Nayab Buy Now", category: "Social Post", image: "/portfolio/dastaan-post-nayab-buy.jpg" },
  { title: "Room Notice Creative", category: "Social Post", image: "/portfolio/dastaan-post-room.jpg" },
];

const dastaanReels = [
  { title: "Shah Reel", video: "/portfolio/dastaan-reel-shah.mp4" },
  { title: "Saya Reel", video: "/portfolio/dastaan-reel-saya.mp4" },
  { title: "Sahiba Reel", video: "/portfolio/dastaan-reel-sahiba.mp4" },
  { title: "Ad Reel", video: "/portfolio/dastaan-reel-ad.mp4" },
  { title: "Sahiba Perfume Reel", video: "/portfolio/dastaan-reel-sahiba-2.mp4" },
];

export default function PortfolioPage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    if (selectedProject && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
      closeButtonRef.current?.focus();
    }
  }, [selectedProject]);

  const openProject = (project, event) => {
    openerRef.current = event.currentTarget;
    setSelectedProject(project);
  };

  const closeProject = () => {
    dialogRef.current?.close();
  };

  const handleDialogClose = () => {
    setSelectedProject(null);
    openerRef.current?.focus();
  };

  return (
    <main className="portfolio-page">
      <section className="portfolio-hero" id="portfolio">
        <div className="portfolio-hero-copy">
          <span className="portfolio-eyebrow">Brand Portfolio</span>
          <h1>Our Portfolio</h1>
          <p>
            Websites, online stores, branding, packaging and campaign visuals.
            See the websites we designed and developed for A&S Botanics, Dastaan
            and PCS Waterproofing, then choose a brand to view its complete
            portfolio.
          </p>

          <div className="portfolio-hero-actions">
            <a className="portfolio-primary-link" href="#websites">
              View Websites <ArrowRight size={18} />
            </a>
            <a className="portfolio-secondary-link" href="#brand-selector">
              Select Brand
            </a>
            <a href="/contact" className="portfolio-secondary-link">
              Start a Project
            </a>
          </div>
        </div>

        <a
          href="#brand-selector"
          className="portfolio-hero-visual dual-hero"
          aria-label="Select a portfolio brand"
        >
          <img src="/portfolio/portfolio-brand-hero.jpg" alt="Arshi, A&S Botanics and Dastaan brand logos" />
        </a>
      </section>

      <section className="website-work" id="websites">
        <div className="portfolio-section-heading">
          <span className="portfolio-kicker">Websites</span>
          <h2>Websites we designed and developed.</h2>
        </div>

        <div className="website-grid">
          {websiteProjects.map((site) => (
            <article className={`website-card ${site.theme}`} key={site.name}>
              <div className={`website-visual${site.desktop ? "" : " phone-only"}`}>
                {site.desktop && (
                  <div className="website-browser">
                    <span className="website-browser-bar" aria-hidden="true">
                      <i /><i /><i />
                    </span>
                    <img
                      src={site.desktop}
                      alt={`${site.name} website on desktop`}
                      width="1440"
                      height="900"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}
                <img
                  className="website-phone"
                  src={site.mobile}
                  alt={`${site.name} website on mobile`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="website-body">
                <span>{site.type}</span>
                <h3>{site.name}</h3>
                <p>{site.summary}</p>
                <ul>
                  {site.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                {site.url && (
                  <a href={site.url} target="_blank" rel="noopener noreferrer">
                    Visit {site.urlLabel} <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="brand-selector" id="brand-selector">
        <div className="portfolio-section-heading">
          <span className="portfolio-kicker">Choose Portfolio</span>
          <h2>Click a brand logo/card to open its visuals.</h2>
        </div>

        <div className="brand-card-grid">
          {brandCards.map((brand) => (
            <a className={`brand-card ${brand.theme}`} href={brand.href} key={brand.name}>
              <img src={brand.image} alt={`${brand.name} portfolio`} />
              <div>
                <span>{brand.type}</span>
                <h3>{brand.name}</h3>
                <strong>
                  View Portfolio <ArrowRight size={17} />
                </strong>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="portfolio-section portfolio-intro" id="arshi-portfolio">
        <div>
          <span className="portfolio-kicker">Arshi Natural Products</span>
          <h2>Food packaging, labels and Tomatro campaign visuals.</h2>
        </div>
        <p>
          Arshi portfolio includes fruit product labels, Tomatro ketchup
          packaging, social creatives and a billboard campaign system.
        </p>
      </section>

      <section className="portfolio-product-grid">
        {arshiLabels.map((project) => (
          <article className={`product-card ${project.tone}`} key={project.title}>
            <div className="product-card-image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="product-card-copy">
              <span>{project.category}</span>
              <h3>{project.title}</h3>
              <button
                className="product-design-button"
                type="button"
                onClick={(event) => openProject(project, event)}
                aria-label={`Open full-size view of ${project.title}`}
              >
                Open Design <ExternalLink size={16} />
              </button>
            </div>
          </article>
        ))}
      </section>

      <dialog
        className="portfolio-lightbox"
        ref={dialogRef}
        onClose={handleDialogClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeProject();
        }}
        aria-labelledby="portfolio-lightbox-title"
      >
        {selectedProject && (
          <div className="portfolio-lightbox-content">
            <div className="portfolio-lightbox-header">
              <h2 id="portfolio-lightbox-title">{selectedProject.title}</h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeProject}
                aria-label="Close full-size design"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <img src={selectedProject.image} alt={selectedProject.title} />
          </div>
        )}
      </dialog>

      <section className="campaign-grid">
        {arshiCampaigns.map((project) => (
          <article className={`campaign-card ${project.span || ""}`} key={project.title}>
            <img src={project.image} alt={project.title} />
            <div>
              <span>{project.category}</span>
              <h3>{project.title}</h3>
            </div>
          </article>
        ))}
      </section>

      <section className="packaging-section">
        <div className="portfolio-section-heading">
          <span className="portfolio-kicker">Packaging Series</span>
          <h2>Multiple pack sizes, one recognizable shelf presence.</h2>
        </div>

        <div className="packaging-grid">
          {arshiPackaging.map((item) => (
            <article className="packaging-card" key={item.title}>
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-section portfolio-intro botanics-intro" id="as-botanics-portfolio">
        <div>
          <span className="portfolio-kicker">A&S Botanics</span>
          <h2>Perfume branding, product photography and campaign visuals.</h2>
        </div>
        <p>
          A&S Botanics portfolio presents premium fragrance visuals with natural
          scenery, couple campaigns, mobile hero art, logo identity and printed
          promotional cards.
        </p>
      </section>

      <section className="botanics-showcase">
        <div className="botanics-logo-panel">
          <img src="/portfolio/as-botanics-logo.jpg" alt="A&S Botanics logo" />
          <h3>Pure by nature. Perfected by science.</h3>
        </div>
        <div className="botanics-hero-panel">
          <img src="/portfolio/as-botanics-mobile-hero.jpg" alt="A&S Botanics mobile hero" />
        </div>
      </section>

      <section className="campaign-grid botanics-grid">
        {botanicsVisuals.map((project) => (
          <article className={`campaign-card botanics-card ${project.span || ""}`} key={project.title}>
            <img src={project.image} alt={project.title} />
            <div>
              <span>{project.category}</span>
              <h3>{project.title}</h3>
            </div>
          </article>
        ))}
      </section>

      <section className="packaging-section botanics-support">
        <div className="portfolio-section-heading">
          <span className="portfolio-kicker">Brand Assets</span>
          <h2>Website and promotional card visuals.</h2>
        </div>

        <div className="packaging-grid botanics-assets">
          {botanicsSupport.map((item) => (
            <article className="packaging-card" key={item.title}>
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="packaging-section dastaan-products" id="dastaan-portfolio">
        <div className="portfolio-section-heading">
          <span className="portfolio-kicker">Product Graphics</span>
          <h2>Bottle displays for the full fragrance lineup.</h2>
        </div>

        <div className="packaging-grid dastaan-product-grid">
          {dastaanProducts.map((item) => (
            <article className="packaging-card dastaan-product-card" key={item.title}>
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="campaign-grid dastaan-post-grid">
        {dastaanPosts.map((project) => (
          <article className="campaign-card dastaan-card" key={project.title}>
            <img src={project.image} alt={project.title} />
            <div>
              <span>{project.category}</span>
              <h3>{project.title}</h3>
            </div>
          </article>
        ))}
      </section>

      <section className="packaging-section dastaan-stickers">
        <div className="portfolio-section-heading">
          <span className="portfolio-kicker">Sticker Labels</span>
          <h2>Fragrance label designs with notes and brand identity.</h2>
        </div>

        <div className="packaging-grid dastaan-sticker-grid">
          {dastaanStickers.map((item) => (
            <article className="packaging-card" key={item.title}>
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="packaging-section dastaan-reels">
        <div className="portfolio-section-heading">
          <span className="portfolio-kicker">Reels</span>
          <h2>Short-form video creatives for perfume campaigns.</h2>
        </div>

        <div className="reel-grid">
          {dastaanReels.map((item) => (
            <article className="reel-card" key={item.title}>
              <video src={item.video} controls muted playsInline preload="none" />
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-cta">
        <span>Need designs like these?</span>
        <h2>Let's make your product look ready for market.</h2>
        <a href="/contact">
          Start Project <ArrowRight size={18} />
        </a>
      </section>
    </main>
  );
}
