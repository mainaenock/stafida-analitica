import { subpages } from "../../site-routes.mjs";
import { ChevronDown, ChevronLeft, ChevronRight, Mail, Phone } from "lucide-react";
import { Home } from "./Home";
import { About } from "./About";
import { Services } from "./Services";
import { Packages } from "./Packages";
import { Team } from "./Team";
import { Insights } from "./Insights";
import { Contact } from "./Contact";
import { type PageKey, type SiteProps } from "../lib/content";
import business from "../lib/business.json";

const pages = {
  index: Home,
  about: About,
  services: Services,
  packages: Packages,
  team: Team,
  insights: Insights,
  contact: Contact,
};
const labels = {
  index: "Home",
  services: "Services",
  about: "About Us",
  packages: "Packages",
  team: "Our Team",
  insights: "Insights",
  contact: "Contact",
};
const navigation = Object.keys(labels) as PageKey[];

function Brand() {
  return (
    <a className="brand" href="/" aria-label="Stafida Analytica home">
      <span className="brand-mark">
        <img src="/assets/brand/stafida-emblem.webp" width="256" height="188" alt="" />
      </span>
      <span className="brand-name">
        <span className="brand-primary">Stafida</span>
        <span className="brand-secondary">Analytica</span>
        <span className="brand-legal">Limited</span>
      </span>
    </a>
  );
}

type NavigationProps = { page: PageKey; section?: string };

function SectionNavigation({ page, section }: NavigationProps) {
  const topics = subpages.filter((item) => item.parent === page);
  if (!topics.length) return null;

  const overview = { slug: "", label: page === "about" ? "About Us" : "All Services" };
  return (
    <nav className="section-nav" aria-label={labels[page] + " sections"}>
      <button type="button" aria-label="Show previous sections" hidden>
        <ChevronLeft size={18} />
      </button>
      <div className="section-links">
        {[overview, ...topics].map(({ slug, label }) => {
          const current = slug === (section ?? "");
          return (
            <a
              key={slug}
              href={slug ? `/${page}/${slug}` : `/${page}`}
              aria-current={current ? "page" : undefined}
            >
              {current && <span className="section-curve" aria-hidden="true" />}
              <span className="section-label">{label}</span>
            </a>
          );
        })}
      </div>
      <button type="button" aria-label="Show next sections" hidden>
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}

function Header({ page, section }: NavigationProps) {
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Brand />
        <button
          type="button"
          className="menu-toggle"
          aria-label="Open menu"
          aria-controls="main-navigation"
          aria-expanded="false"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path className="menu-line menu-line-top" d="M3 5h18" />
            <path className="menu-line menu-line-middle" d="M3 12h18" />
            <path className="menu-line menu-line-bottom" d="M3 19h18" />
          </svg>
        </button>
        <nav id="main-navigation" aria-label="Main navigation" className="navigation">
          {navigation.map((key) => {
            const topics = subpages.filter((item) => item.parent === key);
            const link = (
              <a
                key={key}
                className="nav-link"
                aria-current={key === page ? (section ? "location" : "page") : undefined}
                href={key === "index" ? "/" : "/" + key}
              >
                {labels[key]}
              </a>
            );
            if (!topics.length) return link;
            return (
              <div className="nav-group" key={key}>
                {link}
                <details name="topics" className="nav-topics">
                  <summary aria-label={labels[key] + " categories"}>
                    <ChevronDown size={16} />
                  </summary>
                  <div className="topic-list">
                    {topics.map(({ slug, anchor, label }) => (
                      <a
                        key={slug}
                        href={"/" + key + "/" + slug}
                        data-former-anchor={key === page && !section ? anchor : undefined}
                        aria-current={slug === section ? "page" : undefined}
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                </details>
              </div>
            );
          })}
          <a className="button button-dark mobile-action" href="/contact#proposal">
            Get a Proposal
          </a>
        </nav>
        <a className="button button-dark header-action" href="/contact#proposal">
          Get a Proposal
        </a>
      </div>
      <SectionNavigation page={page} section={section} />
    </header>
  );
}

export function Site({ page, data, reportTitle, section }: SiteProps & { page: PageKey }) {
  const Body = pages[page];
  const s = data.settings;
  const copyrightYear = new Intl.DateTimeFormat("en", {
    timeZone: "Africa/Nairobi",
    year: "numeric",
  }).format(new Date());
  const telephone = s.phone.replaceAll(" ", "");
  const schema = {
    ...business,
    telephone,
    email: s.email,
    description: data.pages.index.description,
    sameAs: [s.facebook, s.twitter, s.linkedin, s.instagram, s.youtube, s.tiktok],
  };
  return (
    <>
      {page === "index" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<", "\\u003c") }}
        />
      )}
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header page={page} section={section} />
      <main id="main-content" tabIndex={-1}>
        <Body section={section} data={data} reportTitle={reportTitle} />
      </main>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-intro">
              <Brand />
              <p className="footer-desc">{s.tagline}</p>
              <p className="footer-tagline">"Insights. Analytics. Impact."</p>
            </div>
            <details className="footer-group" open>
              <summary>Explore</summary>
              <ul>
                {navigation.slice(1, -1).map((key) => (
                  <li key={key}>
                    <a href={"/" + key}>{labels[key]}</a>
                  </li>
                ))}
              </ul>
            </details>
            <details className="footer-group" open>
              <summary>Contact</summary>
              <ul>
                <li>
                  <a href="/contact#proposal">Request a Proposal</a>
                </li>
                <li>
                  <a href={"tel:" + telephone}>
                    <Phone size={15} /> {s.phone}
                  </a>
                </li>
                <li>
                  <a href={"mailto:" + s.email}>
                    <Mail size={15} /> {s.email}
                  </a>
                </li>
                <li>
                  <a href={"https://wa.me/" + s.whatsapp} target="_blank" rel="noopener">
                    Chat on WhatsApp
                  </a>
                </li>
              </ul>
            </details>
          </div>
          <div className="footer-base">
            <span>
              © <span data-copyright-year="">{copyrightYear}</span> Stafida Analytica Limited. All rights reserved. |
              P.O. Box 161-00100, {s.location}
            </span>
            <a href="/contact#privacy">Privacy</a>
          </div>
        </div>
      </footer>
    </>
  );
}
