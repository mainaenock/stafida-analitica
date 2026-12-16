import type { SiteProps } from "../lib/content";
import { WardOffers, RegionalOffers, Discounts, Extras } from "./Collections";

export function Packages({ data }: SiteProps) {
  const { fields } = data.pages.packages;
  return (
    <>
      <section id="packages">
        <div className="container">
          <div className="reveal">
            <div className="gold-bar"></div>
            <span className="section-tag">{fields[0].value}</span>
            <h1 className="section-title">{fields[1].value}</h1>
            <p className="section-sub">{fields[2].value}</p>
          </div>

          <div id="ward"></div>
          <div className="pkg-tabs reveal" id="scale">
            <button className="pkg-tab active" data-package-tab="ward" aria-controls="pkg-ward">
              Single Ward
            </button>
            <button className="pkg-tab" data-package-tab="scale" aria-controls="pkg-scale">
              County &amp; National Scale
            </button>
          </div>

          <div className="pkg-panel active" id="pkg-ward">
            <WardOffers data={data} />
          </div>
          <div className="pkg-panel" id="pkg-scale">
            <RegionalOffers data={data} />
          </div>
          <div id="discounts">
            <Discounts data={data} />
          </div>
        </div>
      </section>

      <div className="included-strip">
        <div className="container">
          <div className="centered reveal">
            <span className="section-tag" style={{ color: "var(--gold2)" }}>
              {fields[3].value}
            </span>
            <h2 className="section-title" style={{ color: "var(--white)" }}>
              {fields[4].value}
            </h2>
          </div>
          <div className="included-grid reveal">
            <div className="inc-item">
              <i className="fas fa-mobile-alt"></i>
              <p>{fields[5].value}</p>
            </div>
            <div className="inc-item">
              <i className="fas fa-map-pin"></i>
              <p>{fields[6].value}</p>
            </div>
            <div className="inc-item">
              <i className="fas fa-users"></i>
              <p>{fields[7].value}</p>
            </div>
            <div className="inc-item">
              <i className="fas fa-bell"></i>
              <p>{fields[8].value}</p>
            </div>
            <div className="inc-item">
              <i className="fas fa-tachometer-alt"></i>
              <p>{fields[9].value}</p>
            </div>
            <div className="inc-item">
              <i className="fas fa-broom"></i>
              <p>{fields[10].value}</p>
            </div>
            <div className="inc-item">
              <i className="fas fa-file-chart-bar"></i>
              <p>{fields[11].value}</p>
            </div>
            <div className="inc-item">
              <i className="fas fa-sitemap"></i>
              <p>{fields[12].value}</p>
            </div>
          </div>
        </div>
      </div>

      <section id="addons">
        <div className="container">
          <div className="reveal">
            <div className="gold-bar"></div>
            <span className="section-tag">{fields[13].value}</span>
            <h2 className="section-title">{fields[14].value}</h2>
            <p className="section-sub">{fields[15].value}</p>
          </div>
          <div className="addons-grid">
            <Extras data={data} />
          </div>
        </div>
      </section>
    </>
  );
}
