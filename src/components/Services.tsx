import type { SiteProps } from "../lib/content";
import defaults from "../../content.json";

function ServiceStats({ data }: SiteProps) {
  const { fields } = data.pages.services;
  const labels = ["Counties", "Per ward", "Off 10+ wards", "Divisions"];
  return (
    <div className="stats-section">
      <div className="stats-grid">
        {labels.map((label, index) => {
          const offset = 24 + index * 2;
          const value = fields[offset].value;
          const fullLabel = fields[offset + 1].value;
          const discount = index === 2 && !value.endsWith("%") && fullLabel.startsWith("%");
          const shortLabel =
            fullLabel === defaults.pages.services.fields[offset + 1].value
              ? label
              : fullLabel.replace(/^%\s*/, "");
          return (
            <div className="stat-item" key={label}>
              <span className="stat-number counter">{discount ? value + "%" : value}</span>
              <div className="stat-label" title={fullLabel}>
                <span aria-hidden="true">{shortLabel}</span>
                <span className="sr-only">{fullLabel.replace(/^%\s*/, "")}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Services({ data, section }: SiteProps) {
  const { fields } = data.pages.services;
  switch (section) {
    case "our-divisions":
      return (
        <>
          <section id="divisions-intro">
            <div className="container">
              <a href="/about" className="subpage-back">
                <i className="fas fa-arrow-left"></i> {fields[32].value}
              </a>
              <div className="centered reveal">
                <div className="gold-bar centered"></div>
                <span className="section-tag">{fields[33].value}</span>
                <h1 className="section-title">{fields[34].value}</h1>
                <p className="section-sub">{fields[35].value}</p>
              </div>
            </div>
          </section>
          <div id="divisions" style={{ background: "var(--light)", paddingBottom: "36px" }}>
            <div className="divisions-tabs">
              <button className="div-tab active" data-division="research">
                <i className="fas fa-chart-bar" style={{ color: "var(--gold)" }}></i> Research &amp;
                Intelligence
              </button>
              <button className="div-tab" data-division="insurance">
                <i className="fas fa-shield-alt" style={{ color: "var(--gold)" }}></i> Insurance &amp;
                Actuarial
              </button>
              <button className="div-tab" data-division="education">
                <i className="fas fa-graduation-cap" style={{ color: "var(--gold)" }}></i> Education &amp;
                Capacity
              </button>
            </div>

            <div className="container" style={{ paddingTop: "28px" }}>
              <div className="div-panel active" id="div-research">
                <div className="div-visual reveal-left">
                  <div className="div-visual-card dv-research">
                    <div>
                      <div className="div-visual-icon">
                        <svg
                          width="23"
                          height="23"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          fill="none"
                          stroke="currentColor"
                          strokeLinejoin="round"
                          strokeLinecap="round"
                          strokeWidth="1.65"
                        >
                          <path d="M3 20v-4m6 4v-8m6 8v-4m6 4V9M2 11l6-6 5 5 8-8m-5 0h5v5"></path>
                        </svg>
                      </div>
                      <h3>{fields[36].value}</h3>
                      <p>{fields[37].value}</p>
                      <div className="div-sub-badge">{fields[38].value}</div>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "12px",
                        marginTop: "28px",
                      }}
                    >
                      <div
                        style={{
                          background: "rgba(255,255,255,.07)",
                          borderRadius: "10px",
                          padding: "14px",
                          textAlign: "center",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "22px",
                            fontWeight: "800",
                            color: "var(--gold2)",
                            fontFamily: "Montserrat,sans-serif",
                          }}
                        >
                          {fields[39].value}
                        </div>
                        <div style={{ fontSize: "11px", color: "rgba(255,255,255,.55)", marginTop: "3px" }}>
                          {fields[40].value}
                        </div>
                      </div>
                      <div
                        style={{
                          background: "rgba(255,255,255,.07)",
                          borderRadius: "10px",
                          padding: "14px",
                          textAlign: "center",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "22px",
                            fontWeight: "800",
                            color: "var(--gold2)",
                            fontFamily: "Montserrat,sans-serif",
                          }}
                        >
                          {fields[41].value}
                        </div>
                        <div style={{ fontSize: "11px", color: "rgba(255,255,255,.55)", marginTop: "3px" }}>
                          {fields[42].value}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="reveal-right">
                  <h3
                    style={{
                      fontFamily: "Montserrat,sans-serif",
                      fontSize: "20px",
                      fontWeight: "800",
                      color: "var(--navy)",
                      marginBottom: "20px",
                    }}
                  >
                    {fields[43].value}
                  </h3>
                  <ul className="div-summary-list">
                    <li>{fields[44].value}</li>
                    <li>{fields[45].value}</li>
                    <li>{fields[46].value}</li>
                    <li>{fields[47].value}</li>
                    <li>{fields[48].value}</li>
                  </ul>
                  <p className="div-summary-note">
                    {fields[49].value} <a href="/services/research-intelligence">{fields[50].value}</a>.
                  </p>
                  <div className="div-features-grid">
                    <div className="div-feature">
                      <div className="div-feature-icon">
                        <i className="fas fa-poll"></i>
                      </div>
                      <div>
                        <h4>{fields[51].value}</h4>
                        <p>{fields[52].value}</p>
                      </div>
                    </div>
                    <div className="div-feature">
                      <div className="div-feature-icon">
                        <i className="fas fa-store"></i>
                      </div>
                      <div>
                        <h4>{fields[53].value}</h4>
                        <p>{fields[54].value}</p>
                      </div>
                    </div>
                    <div className="div-feature">
                      <div className="div-feature-icon">
                        <i className="fas fa-tasks"></i>
                      </div>
                      <div>
                        <h4>{fields[55].value}</h4>
                        <p>{fields[56].value}</p>
                      </div>
                    </div>
                    <div className="div-feature">
                      <div className="div-feature-icon">
                        <i className="fas fa-satellite-dish"></i>
                      </div>
                      <div>
                        <h4>{fields[57].value}</h4>
                        <p>{fields[58].value}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <a className="topic-forward" href="/services/academic-support">
                  {fields[155].value} <i className="fas fa-arrow-right" />
                </a>
              </div>

              <div className="div-panel" id="div-insurance">
                <div className="div-visual reveal-left">
                  <div className="div-visual-card dv-insurance">
                    <div>
                      <div className="div-visual-icon">
                        <svg
                          width="23"
                          height="23"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          fill="none"
                          stroke="currentColor"
                          strokeLinejoin="round"
                          strokeLinecap="round"
                          strokeWidth="1.65"
                        >
                          <path d="M12 2c4 3 7 3 9 3v6c0 6-5 9-9 11-4-2-9-5-9-11V5c2 0 5 0 9-3ZM8 12l3 3 5-6"></path>
                        </svg>
                      </div>
                      <h3>{fields[92].value}</h3>
                      <p>{fields[93].value}</p>
                      <div className="div-sub-badge">{fields[94].value}</div>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "12px",
                        marginTop: "28px",
                      }}
                    >
                      <div
                        style={{
                          background: "rgba(255,255,255,.07)",
                          borderRadius: "10px",
                          padding: "14px",
                          textAlign: "center",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "20px",
                            fontWeight: "800",
                            color: "var(--gold2)",
                            fontFamily: "Montserrat,sans-serif",
                          }}
                        >
                          {fields[95].value}
                        </div>
                        <div style={{ fontSize: "11px", color: "rgba(255,255,255,.55)", marginTop: "3px" }}>
                          {fields[96].value}
                        </div>
                      </div>
                      <div
                        style={{
                          background: "rgba(255,255,255,.07)",
                          borderRadius: "10px",
                          padding: "14px",
                          textAlign: "center",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "20px",
                            fontWeight: "800",
                            color: "var(--gold2)",
                            fontFamily: "Montserrat,sans-serif",
                          }}
                        >
                          {fields[97].value}
                        </div>
                        <div style={{ fontSize: "11px", color: "rgba(255,255,255,.55)", marginTop: "3px" }}>
                          {fields[98].value}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="reveal-right">
                  <h3
                    style={{
                      fontFamily: "Montserrat,sans-serif",
                      fontSize: "20px",
                      fontWeight: "800",
                      color: "var(--navy)",
                      marginBottom: "20px",
                    }}
                  >
                    {fields[99].value}
                  </h3>
                  <ul className="div-summary-list">
                    <li>{fields[100].value}</li>
                    <li>{fields[101].value}</li>
                    <li>{fields[102].value}</li>
                    <li>{fields[103].value}</li>
                  </ul>
                  <p className="div-summary-note">
                    {fields[104].value} <a href="/services/actuarial-insurance">{fields[105].value}</a>.
                  </p>
                  <div className="div-features-grid">
                    <div className="div-feature">
                      <div className="div-feature-icon">
                        <i className="fas fa-calculator"></i>
                      </div>
                      <div>
                        <h4>{fields[106].value}</h4>
                        <p>{fields[107].value}</p>
                      </div>
                    </div>
                    <div className="div-feature">
                      <div className="div-feature-icon">
                        <i className="fas fa-file-contract"></i>
                      </div>
                      <div>
                        <h4>{fields[108].value}</h4>
                        <p>{fields[109].value}</p>
                      </div>
                    </div>
                    <div className="div-feature">
                      <div className="div-feature-icon">
                        <i className="fas fa-chart-line"></i>
                      </div>
                      <div>
                        <h4>{fields[110].value}</h4>
                        <p>{fields[111].value}</p>
                      </div>
                    </div>
                    <div className="div-feature">
                      <div className="div-feature-icon">
                        <i className="fas fa-project-diagram"></i>
                      </div>
                      <div>
                        <h4>{fields[112].value}</h4>
                        <p>{fields[113].value}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="div-panel" id="div-education">
                <div className="div-visual reveal-left">
                  <div className="div-visual-card dv-education">
                    <div>
                      <div className="div-visual-icon">
                        <svg
                          width="23"
                          height="23"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          fill="none"
                          stroke="currentColor"
                          strokeLinejoin="round"
                          strokeLinecap="round"
                          strokeWidth="1.65"
                        >
                          <path d="M1 9l11-5 11 5-11 5zM6 12v5q6 5 12 0v-5M22 10v7"></path>
                        </svg>
                      </div>
                      <h3>{fields[114].value}</h3>
                      <p>{fields[115].value}</p>
                      <div className="div-sub-badge">{fields[116].value}</div>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "12px",
                        marginTop: "28px",
                      }}
                    >
                      <div
                        style={{
                          background: "rgba(255,255,255,.07)",
                          borderRadius: "10px",
                          padding: "14px",
                          textAlign: "center",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "18px",
                            fontWeight: "800",
                            color: "var(--gold2)",
                            fontFamily: "Montserrat,sans-serif",
                          }}
                        >
                          {fields[117].value}
                        </div>
                        <div style={{ fontSize: "11px", color: "rgba(255,255,255,.55)", marginTop: "3px" }}>
                          {fields[118].value}
                        </div>
                      </div>
                      <div
                        style={{
                          background: "rgba(255,255,255,.07)",
                          borderRadius: "10px",
                          padding: "14px",
                          textAlign: "center",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "20px",
                            fontWeight: "800",
                            color: "var(--gold2)",
                            fontFamily: "Montserrat,sans-serif",
                          }}
                        >
                          {fields[119].value}
                        </div>
                        <div style={{ fontSize: "11px", color: "rgba(255,255,255,.55)", marginTop: "3px" }}>
                          {fields[120].value}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="reveal-right">
                  <h3
                    style={{
                      fontFamily: "Montserrat,sans-serif",
                      fontSize: "20px",
                      fontWeight: "800",
                      color: "var(--navy)",
                      marginBottom: "20px",
                    }}
                  >
                    {fields[121].value}
                  </h3>
                  <ul className="div-summary-list">
                    <li>{fields[122].value}</li>
                    <li>{fields[123].value}</li>
                    <li>{fields[124].value}</li>
                    <li>{fields[125].value}</li>
                  </ul>
                  <p className="div-summary-note">
                    {fields[126].value} <a href="/services/education-training">{fields[127].value}</a>.
                  </p>
                  <div className="div-features-grid">
                    <div className="div-feature">
                      <div className="div-feature-icon">
                        <i className="fas fa-book-open"></i>
                      </div>
                      <div>
                        <h4>{fields[128].value}</h4>
                        <p>{fields[129].value}</p>
                      </div>
                    </div>
                    <div className="div-feature">
                      <div className="div-feature-icon">
                        <i className="fas fa-bullseye"></i>
                      </div>
                      <div>
                        <h4>{fields[130].value}</h4>
                        <p>{fields[131].value}</p>
                      </div>
                    </div>
                    <div className="div-feature">
                      <div className="div-feature-icon">
                        <i className="fas fa-microscope"></i>
                      </div>
                      <div>
                        <h4>{fields[132].value}</h4>
                        <p>{fields[133].value}</p>
                      </div>
                    </div>
                    <div className="div-feature">
                      <div className="div-feature-icon">
                        <i className="fas fa-laptop"></i>
                      </div>
                      <div>
                        <h4>{fields[134].value}</h4>
                        <p>{fields[135].value}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>{" "}
        </>
      );
    case "research-intelligence":
      return (
        <>
          <section id="division-research">
            <div className="container">
              <a href="/services/our-divisions" className="subpage-back">
                <i className="fas fa-arrow-left"></i> {fields[136].value}
              </a>

              <div className="division-hero dv-research">
                <div className="division-hero-icon">
                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="1.65"
                  >
                    <path d="M3 20v-4m6 4v-8m6 8v-4m6 4V9M2 11l6-6 5 5 8-8m-5 0h5v5"></path>
                  </svg>
                </div>
                <span className="division-hero-badge">{fields[137].value}</span>
                <h1 className="division-hero-title">{fields[138].value}</h1>
                <p className="division-hero-text">{fields[139].value}</p>
                <div className="division-hero-stats">
                  <div>
                    <span>{fields[140].value}</span>
                    {fields[141].value}
                  </div>
                  <div>
                    <span>{fields[142].value}</span>
                    {fields[143].value}
                  </div>
                  <div>
                    <span>{fields[144].value}</span>
                    {fields[145].value}
                  </div>
                </div>
              </div>

              <h2 className="division-section-title">{fields[146].value}</h2>
              <div className="division-services-grid">
                <div className="division-service-card" id="polling">
                  <div className="division-service-icon">
                    <i className="fas fa-poll"></i>
                  </div>
                  <h3>{fields[147].value}</h3>
                  <p>{fields[148].value}</p>
                </div>
                <div className="division-service-card" id="market-research">
                  <div className="division-service-icon">
                    <i className="fas fa-store"></i>
                  </div>
                  <h3>{fields[149].value}</h3>
                  <p>{fields[150].value}</p>
                </div>
                <div className="division-service-card" id="monitoring">
                  <div className="division-service-icon">
                    <i className="fas fa-tasks"></i>
                  </div>
                  <h3>{fields[151].value}</h3>
                  <p>{fields[152].value}</p>
                </div>
                <div className="division-service-card" id="analytics">
                  <div className="division-service-icon">
                    <i className="fas fa-satellite-dish"></i>
                  </div>
                  <h3>{fields[153].value}</h3>
                  <p>{fields[154].value}</p>
                </div>
              </div>

              <details className="research-options">
                <summary>{fields[155].value}</summary>
                <a className="topic-forward" href="/services/academic-support">
                  {fields[60].value} <i className="fas fa-arrow-right" />
                </a>
                <p className="division-section-sub">{fields[156].value}</p>

                <div className="academic-support-groups" style={{ marginTop: "28px" }}>
                  <div className="academic-group">
                    <h4>
                      <i className="fas fa-file-signature"></i> {fields[157].value}
                    </h4>
                    <ul>
                      <li>
                        {fields[158].value} <span>{fields[159].value}</span>
                      </li>
                      <li>
                        {fields[160].value} <span>{fields[161].value}</span>
                      </li>
                      <li>
                        {fields[162].value} <span>{fields[163].value}</span>
                      </li>
                      <li>
                        {fields[164].value} <span>{fields[165].value}</span>
                      </li>
                    </ul>
                  </div>
                  <div className="academic-group">
                    <h4>
                      <i className="fas fa-chart-line"></i> {fields[166].value}
                    </h4>
                    <ul>
                      <li>
                        {fields[167].value} <span>{fields[168].value}</span>
                      </li>
                      <li>
                        {fields[169].value} <span>{fields[170].value}</span>
                      </li>
                      <li>
                        {fields[171].value} <span>{fields[172].value}</span>
                      </li>
                      <li>
                        {fields[173].value} <span>{fields[174].value}</span>
                      </li>
                    </ul>
                  </div>
                  <div className="academic-group">
                    <h4>
                      <i className="fas fa-award"></i> {fields[175].value}
                    </h4>
                    <ul>
                      <li>
                        {fields[176].value} <span>{fields[177].value}</span>
                      </li>
                      <li>
                        {fields[178].value} <span>{fields[179].value}</span>
                      </li>
                      <li>
                        {fields[180].value} <span>{fields[181].value}</span>
                      </li>
                      <li>
                        {fields[182].value} <span>{fields[183].value}</span>
                      </li>
                      <li>
                        {fields[184].value} <span>{fields[185].value}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </details>
              <div className="division-cta-band">
                <div>
                  <h3>{fields[186].value}</h3>
                  <p>{fields[187].value}</p>
                </div>
                <div className="division-cta-buttons">
                  <a href="/contact#proposal" className="btn-primary">
                    <i className="fas fa-file-invoice"></i> {fields[188].value}
                  </a>
                  <a href="/packages" className="btn-outline">
                    <i className="fas fa-tags"></i> {fields[189].value}
                  </a>
                </div>
              </div>

              <div className="division-downloads">
                <h3>
                  <i className="fas fa-folder-open"></i> {fields[190].value}
                </h3>
                <p>{fields[191].value}</p>
                <div className="division-downloads-grid">
                  <a href="/contact?document=invoice#proposal" className="division-download-card">
                    <div className="division-download-icon">
                      <i className="fas fa-file-invoice-dollar"></i>
                    </div>
                    <div>
                      <h4>{fields[192].value}</h4>
                      <p>{fields[193].value}</p>
                    </div>
                    <i className="fas fa-arrow-right division-download-arrow"></i>
                  </a>
                  <a href="/contact?document=contract#proposal" className="division-download-card">
                    <div className="division-download-icon">
                      <i className="fas fa-file-contract"></i>
                    </div>
                    <div>
                      <h4>{fields[194].value}</h4>
                      <p>{fields[195].value}</p>
                    </div>
                    <i className="fas fa-arrow-right division-download-arrow"></i>
                  </a>
                </div>
              </div>
            </div>
          </section>{" "}
        </>
      );
    case "actuarial-insurance":
      return (
        <>
          <section id="division-insurance">
            <div className="container">
              <a href="/services/our-divisions" className="subpage-back">
                <i className="fas fa-arrow-left"></i> {fields[196].value}
              </a>

              <div className="division-hero dv-insurance">
                <div className="division-hero-icon">
                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="1.65"
                  >
                    <path d="M12 2c4 3 7 3 9 3v6c0 6-5 9-9 11-4-2-9-5-9-11V5c2 0 5 0 9-3ZM8 12l3 3 5-6"></path>
                  </svg>
                </div>
                <span className="division-hero-badge">{fields[197].value}</span>
                <h1 className="division-hero-title">{fields[198].value}</h1>
                <p className="division-hero-text">{fields[199].value}</p>
                <div className="division-hero-stats">
                  <div>
                    <span>{fields[200].value}</span>
                    {fields[201].value}
                  </div>
                  <div>
                    <span>{fields[202].value}</span>
                    {fields[203].value}
                  </div>
                  <div>
                    <span>{fields[204].value}</span>
                    {fields[205].value}
                  </div>
                </div>
              </div>

              <h2 className="division-section-title">{fields[206].value}</h2>
              <div className="division-services-grid">
                <div className="division-service-card">
                  <div className="division-service-icon">
                    <i className="fas fa-calculator"></i>
                  </div>
                  <h3>{fields[207].value}</h3>
                  <p>{fields[208].value}</p>
                </div>
                <div className="division-service-card">
                  <div className="division-service-icon">
                    <i className="fas fa-file-contract"></i>
                  </div>
                  <h3>{fields[209].value}</h3>
                  <p>{fields[210].value}</p>
                </div>
                <div className="division-service-card">
                  <div className="division-service-icon">
                    <i className="fas fa-chart-line"></i>
                  </div>
                  <h3>{fields[211].value}</h3>
                  <p>{fields[212].value}</p>
                </div>
                <div className="division-service-card">
                  <div className="division-service-icon">
                    <i className="fas fa-project-diagram"></i>
                  </div>
                  <h3>{fields[213].value}</h3>
                  <p>{fields[214].value}</p>
                </div>
              </div>

              <div
                className="division-cta-band"
                style={{ background: "linear-gradient(135deg,#132c46 0%,#0D2B1D 100%)" }}
              >
                <div>
                  <h3>{fields[215].value}</h3>
                  <p>{fields[216].value}</p>
                </div>
                <div className="division-cta-buttons">
                  <a href="/contact#proposal" className="btn-primary">
                    <i className="fas fa-file-invoice"></i> {fields[217].value}
                  </a>
                  <a href="/services" className="btn-outline">
                    <i className="fas fa-list"></i> {fields[218].value}
                  </a>
                </div>
              </div>
            </div>
          </section>{" "}
        </>
      );
    case "education-training":
      return (
        <>
          <section id="division-education">
            <div className="container">
              <a href="/services/our-divisions" className="subpage-back">
                <i className="fas fa-arrow-left"></i> {fields[219].value}
              </a>

              <div className="division-hero dv-education">
                <div className="division-hero-icon">
                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="1.65"
                  >
                    <path d="M1 9l11-5 11 5-11 5zM6 12v5q6 5 12 0v-5M22 10v7"></path>
                  </svg>
                </div>
                <span className="division-hero-badge">{fields[220].value}</span>
                <h1 className="division-hero-title">{fields[221].value}</h1>
                <p className="division-hero-text">{fields[222].value}</p>
                <div className="division-hero-stats">
                  <div>
                    <span>{fields[223].value}</span>
                    {fields[224].value}
                  </div>
                  <div>
                    <span>{fields[225].value}</span>
                    {fields[226].value}
                  </div>
                  <div>
                    <span>{fields[227].value}</span>
                    {fields[228].value}
                  </div>
                </div>
              </div>

              <h2 className="division-section-title">{fields[229].value}</h2>
              <div className="division-services-grid">
                <div className="division-service-card">
                  <div className="division-service-icon">
                    <i className="fas fa-book-open"></i>
                  </div>
                  <h3>{fields[230].value}</h3>
                  <p>{fields[231].value}</p>
                </div>
                <div className="division-service-card">
                  <div className="division-service-icon">
                    <i className="fas fa-bullseye"></i>
                  </div>
                  <h3>{fields[232].value}</h3>
                  <p>{fields[233].value}</p>
                </div>
                <div className="division-service-card">
                  <div className="division-service-icon">
                    <i className="fas fa-microscope"></i>
                  </div>
                  <h3>{fields[234].value}</h3>
                  <p>{fields[235].value}</p>
                </div>
                <div className="division-service-card">
                  <div className="division-service-icon">
                    <i className="fas fa-laptop"></i>
                  </div>
                  <h3>{fields[236].value}</h3>
                  <p>{fields[237].value}</p>
                </div>
              </div>

              <div
                className="division-cta-band"
                style={{ background: "linear-gradient(135deg,#132c46 0%,#132c46 100%)" }}
              >
                <div>
                  <h3>{fields[238].value}</h3>
                  <p>{fields[239].value}</p>
                </div>
                <div className="division-cta-buttons">
                  <a href="/contact#proposal" className="btn-primary">
                    <i className="fas fa-file-invoice"></i> {fields[240].value}
                  </a>
                  <a href="/services" className="btn-outline">
                    <i className="fas fa-list"></i> {fields[241].value}
                  </a>
                </div>
              </div>
            </div>
          </section>{" "}
        </>
      );
    case "academic-support":
      return (
        <section id="academic-support">
          <div className="container">
            <a className="subpage-back" href="/services">
              <i className="fas fa-arrow-left" /> All services
            </a>
            <div className="academic-support reveal">
              <div className="academic-support-header">
                <span className="section-tag">{fields[59].value}</span>
                <h1>{fields[60].value}</h1>
                <p>{fields[61].value}</p>
              </div>

              <div className="academic-support-groups">
                <div className="academic-group">
                  <h4>
                    <i className="fas fa-file-signature"></i> {fields[62].value}
                  </h4>
                  <ul>
                    <li>
                      {fields[63].value} <span>{fields[64].value}</span>
                    </li>
                    <li>
                      {fields[65].value} <span>{fields[66].value}</span>
                    </li>
                    <li>
                      {fields[67].value} <span>{fields[68].value}</span>
                    </li>
                    <li>
                      {fields[69].value} <span>{fields[70].value}</span>
                    </li>
                  </ul>
                </div>
                <div className="academic-group">
                  <h4>
                    <i className="fas fa-chart-line"></i> {fields[71].value}
                  </h4>
                  <ul>
                    <li>
                      {fields[72].value} <span>{fields[73].value}</span>
                    </li>
                    <li>
                      {fields[74].value} <span>{fields[75].value}</span>
                    </li>
                    <li>
                      {fields[76].value} <span>{fields[77].value}</span>
                    </li>
                    <li>
                      {fields[78].value} <span>{fields[79].value}</span>
                    </li>
                  </ul>
                </div>
                <div className="academic-group">
                  <h4>
                    <i className="fas fa-award"></i> {fields[80].value}
                  </h4>
                  <ul>
                    <li>
                      {fields[81].value} <span>{fields[82].value}</span>
                    </li>
                    <li>
                      {fields[83].value} <span>{fields[84].value}</span>
                    </li>
                    <li>
                      {fields[85].value} <span>{fields[86].value}</span>
                    </li>
                    <li>
                      {fields[87].value} <span>{fields[88].value}</span>
                    </li>
                    <li>
                      {fields[89].value} <span>{fields[90].value}</span>
                    </li>
                  </ul>
                </div>
              </div>
              <a href="/contact#proposal" className="academic-support-cta">
                {fields[91].value} <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </section>
      );
  }
  return (
    <>
      <section id="services">
        <div className="container">
          <div className="text-center reveal" style={{ textAlign: "center" }}>
            <div className="gold-bar centered"></div>
            <span className="section-tag">{fields[0].value}</span>
            <h1 className="section-title" style={{ color: "var(--white)" }}>
              {fields[1].value}
            </h1>
            <p className="section-sub" style={{ margin: "0 auto" }}>
              {fields[2].value}
            </p>
          </div>
          <div className="services-grid reveal">
            <a href="/services/our-divisions" className="service-card">
              <div className="sc-icon">
                <i className="fas fa-sitemap" />
              </div>
              <h3>{fields[33].value}</h3>
              <p>{fields[35].value}</p>
              <span className="sc-link">
                Explore divisions <i className="fas fa-arrow-right" />
              </span>
            </a>
            <a className="service-card" href="/services/research-intelligence#polling">
              <div className="sc-icon">
                <i className="fas fa-poll-h"></i>
              </div>
              <h3>{fields[3].value}</h3>
              <p>{fields[4].value}</p>
              <span className="sc-link">
                {fields[5].value} <i className="fas fa-arrow-right"></i>
              </span>
            </a>
            <a className="service-card" href="/services/research-intelligence#market-research">
              <div className="sc-icon">
                <i className="fas fa-search-dollar"></i>
              </div>
              <h3>{fields[6].value}</h3>
              <p>{fields[7].value}</p>
              <span className="sc-link">
                {fields[8].value} <i className="fas fa-arrow-right"></i>
              </span>
            </a>
            <a className="service-card" href="/services/academic-support">
              <div className="sc-icon">
                <i className="fas fa-file-signature"></i>
              </div>
              <h3>{fields[9].value}</h3>
              <p>{fields[10].value}</p>
              <span className="sc-link">
                {fields[11].value} <i className="fas fa-arrow-right"></i>
              </span>
            </a>
            <a className="service-card" href="/services/research-intelligence#monitoring">
              <div className="sc-icon">
                <i className="fas fa-clipboard-check"></i>
              </div>
              <h3>{fields[12].value}</h3>
              <p>{fields[13].value}</p>
              <span className="sc-link">
                {fields[14].value} <i className="fas fa-arrow-right"></i>
              </span>
            </a>
            <a className="service-card" href="/services/research-intelligence#analytics">
              <div className="sc-icon">
                <i className="fas fa-chart-area"></i>
              </div>
              <h3>{fields[15].value}</h3>
              <p>{fields[16].value}</p>
              <span className="sc-link">
                {fields[17].value} <i className="fas fa-arrow-right"></i>
              </span>
            </a>
            <a className="service-card" href="/services/actuarial-insurance">
              <div className="sc-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>{fields[18].value}</h3>
              <p>{fields[19].value}</p>
              <span className="sc-link">
                {fields[20].value} <i className="fas fa-arrow-right"></i>
              </span>
            </a>
            <a className="service-card" href="/services/education-training">
              <div className="sc-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <h3>{fields[21].value}</h3>
              <p>{fields[22].value}</p>
              <span className="sc-link">
                {fields[23].value} <i className="fas fa-arrow-right"></i>
              </span>
            </a>
          </div>
        </div>
      </section>
      <ServiceStats data={data} />
    </>
  );
}
