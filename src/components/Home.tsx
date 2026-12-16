import type { SiteProps } from "../lib/content";
import { Mission } from "./Collections";

export function Home({ data }: SiteProps) {
  const { fields } = data.pages.index;
  return (
    <>
      <section className="home-hero restored-hero">
        <img className="hero-image" src="/assets/brand/nairobi.webp" fetchPriority="high" alt="" />
        <div className="hero-shade"></div>
        <div className="hero-grid"></div>
        <div className="wrap hero-inner">
          <div className="hero-slides">
            <div className="hero-copy hero-panel" id="hero-panel-0">
              <div className="eyebrow light">{fields[0].value}</div>
              <h1 className="restored-heading">
                {fields[1].value} <em>{fields[2].value}</em>
                <br /> {fields[3].value}
                <br /> {fields[4].value}
              </h1>
              <p className="hero-description">{fields[5].value}</p>
              <div className="actions">
                <a href="/contact#proposal" className="button button-gold">
                  {fields[6].value}
                </a>
                <a href="/services" className="button button-outline-light">
                  {fields[7].value}
                </a>
              </div>
            </div>
            <div className="hero-copy hero-panel" id="hero-panel-1" hidden>
              <div className="eyebrow light">{fields[8].value}</div>
              <h2 className="restored-heading">
                {fields[9].value} <em>{fields[10].value}</em>
                <br /> {fields[11].value}
              </h2>
              <p className="hero-description">{fields[12].value}</p>
              <div className="actions">
                <a href="/packages" className="button button-gold">
                  {fields[13].value}
                </a>
                <a href="/services/research-intelligence" className="button button-outline-light">
                  {fields[14].value}
                </a>
              </div>
            </div>
            <div className="hero-copy hero-panel" id="hero-panel-2" hidden>
              <div className="eyebrow light">{fields[15].value}</div>
              <h2 className="restored-heading">
                {fields[16].value} <em>{fields[17].value}</em>
                <br /> {fields[18].value}
                <br /> {fields[19].value}
              </h2>
              <p className="hero-description">{fields[20].value}</p>
              <div className="actions">
                <a href="/services/our-divisions" className="button button-gold">
                  {fields[21].value}
                </a>
                <a href="/contact" className="button button-outline-light">
                  {fields[22].value}
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-controls" hidden role="group" aria-label="Homepage slides">
          <button className="hero-step" type="button" data-slide-step="-1" aria-label="Previous slide">
            <i className="fas fa-chevron-left" aria-hidden="true"></i>
          </button>
          <div className="hero-indicators">
            <button type="button" data-hero-slide="0" aria-label="Show slide 1" aria-pressed="true"></button>
            <button type="button" data-hero-slide="1" aria-label="Show slide 2" aria-pressed="false"></button>
            <button type="button" data-hero-slide="2" aria-label="Show slide 3" aria-pressed="false"></button>
          </div>
          <button className="hero-step" type="button" data-slide-step="1" aria-label="Next slide">
            <i className="fas fa-chevron-right" aria-hidden="true"></i>
          </button>
          <button
            className="hero-step hero-autoplay"
            type="button"
            data-slide-autoplay
            aria-label="Pause slides"
            hidden
          >
            <i className="fas fa-pause" aria-hidden="true"></i>
            <i className="fas fa-play" aria-hidden="true" hidden></i>
          </button>
        </div>
      </section>
      <div className="about-strip home-original-section">
        <div className="about-strip-inner reveal">
          <div className="strip-item">
            <div className="strip-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <span className="strip-num counter" data-target="47">
              {fields[23].value}
            </span>
            <div className="strip-label">{fields[24].value}</div>
          </div>
          <div className="strip-divider"></div>
          <div className="strip-item">
            <div className="strip-icon">
              <i className="fas fa-users"></i>
            </div>
            <span className="strip-num counter" data-target="500">
              {fields[25].value}
            </span>
            <div className="strip-label">{fields[26].value}</div>
          </div>
          <div className="strip-divider"></div>
          <div className="strip-item">
            <div className="strip-icon">
              <i className="fas fa-layer-group"></i>
            </div>
            <span className="strip-num counter" data-target="3">
              {fields[27].value}
            </span>
            <div className="strip-label">{fields[28].value}</div>
          </div>
          <div className="strip-divider"></div>
          <div className="strip-item">
            <div className="strip-icon">
              <i className="fas fa-percent"></i>
            </div>
            <span className="strip-num counter" data-target="30">
              {fields[29].value}
            </span>
            <div className="strip-label">{fields[30].value}</div>
          </div>
        </div>
      </div>
      <Mission data={data} />
      <div className="container home-original-section" style={{ paddingTop: "64px", paddingBottom: "8px" }}>
        <div
          className="centered reveal"
          style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 40px" }}
        >
          <div className="gold-bar centered"></div>
          <span className="section-tag">{fields[31].value}</span>
          <h2 className="section-title">{fields[32].value}</h2>
          <p className="section-sub">{fields[33].value}</p>
        </div>

        <ol className="process-steps">
          <li>
            <strong>{fields[34].value}</strong>
            {fields[35].value}
          </li>
          <li>
            <strong>{fields[36].value}</strong>
            {fields[37].value}
          </li>
          <li>
            <strong>{fields[38].value}</strong>
            {fields[39].value}
          </li>
          <li>
            <strong>{fields[40].value}</strong>
            {fields[41].value}
          </li>
        </ol>
      </div>
      <details className="home-updates wrap">
        <summary>{fields[42].value}</summary>
        <ul>
          <li>{fields[43].value}</li>
          <li>{fields[44].value}</li>
          <li>{fields[45].value}</li>
          <li>{fields[46].value}</li>
          <li>{fields[47].value}</li>
          <li>{fields[48].value}</li>
        </ul>
      </details>
    </>
  );
}
