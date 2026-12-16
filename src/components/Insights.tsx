import type { SiteProps } from "../lib/content";
import { Publications } from "./Collections";

export function Insights({ data }: SiteProps) {
  const { fields } = data.pages.insights;
  return (
    <>
      <section id="insights">
        <div className="container">
          <div
            className="reveal"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: "16px",
              marginBottom: "10px",
            }}
          >
            <div>
              <div className="gold-bar"></div>
              <span className="section-tag">{fields[0].value}</span>
              <h1 className="section-title">{fields[1].value}</h1>
            </div>
            <p className="section-sub">{fields[2].value}</p>
          </div>
          <div className="publications">
            <Publications data={data} />
          </div>
        </div>
      </section>

      <div className="clients-band">
        <div className="clients-inner reveal">
          <p className="clients-label">{fields[3].value}</p>
          <div className="clients-logos">
            <div className="client-logo">
              <i className="fas fa-university"></i> {fields[4].value}
            </div>
            <div className="client-logo">
              <i className="fas fa-hands-helping"></i> {fields[5].value}
            </div>
            <div className="client-logo">
              <i className="fas fa-building"></i> {fields[6].value}
            </div>
            <div className="client-logo">
              <i className="fas fa-landmark"></i> {fields[7].value}
            </div>
            <div className="client-logo">
              <i className="fas fa-vote-yea"></i> {fields[8].value}
            </div>
            <div className="client-logo">
              <i className="fas fa-user-shield"></i> {fields[9].value}
            </div>
          </div>
        </div>
      </div>

      <div className="cta-banner">
        <div className="cta-banner-inner container reveal">
          <h2>{fields[10].value}</h2>
          <p>{fields[11].value}</p>
          <div className="cta-btns">
            <a href="/contact#proposal" className="btn-gold">
              <i className="fas fa-file-alt"></i> {fields[12].value}
            </a>
            <a
              href="/contact"
              className="btn-outline"
              style={{ borderColor: "rgba(255,255,255,.4)", color: "var(--white)" }}
            >
              <i className="fas fa-phone"></i> {fields[13].value}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
