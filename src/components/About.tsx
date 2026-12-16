import type { SiteProps } from "../lib/content";

export function About({ data, section }: SiteProps) {
  const { fields } = data.pages.about;
  switch (section) {
    case "company-overview":
      return (
        <>
          <section id="overview">
            <div className="container">
              <a href="/about" className="subpage-back">
                <i className="fas fa-arrow-left"></i> {fields[17].value}
              </a>
              <div className="about-intro-row">
                <div className="reveal" style={{ maxWidth: "700px" }}>
                  <div className="gold-bar"></div>
                  <span className="section-tag">{fields[18].value}</span>
                  <h1 className="section-title">{fields[19].value}</h1>
                  <p className="section-sub">{fields[20].value}</p>
                  <p className="section-sub" style={{ marginTop: "16px" }}>
                    {fields[21].value}
                  </p>
                </div>
                <div className="about-intro-visual reveal">
                  <svg
                    viewBox="0 0 380 320"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Illustration showing data, decision-making, risk management, and knowledge connected around a central institution node"
                  >
                    <circle cx="190" cy="160" r="150" fill="rgba(13,31,60,.04)"></circle>
                    <line x1="190" y1="160" x2="90" y2="90" stroke="#cbd5e1" strokeWidth="2"></line>
                    <line x1="190" y1="160" x2="290" y2="90" stroke="#cbd5e1" strokeWidth="2"></line>
                    <line x1="190" y1="160" x2="90" y2="230" stroke="#cbd5e1" strokeWidth="2"></line>
                    <line x1="190" y1="160" x2="290" y2="230" stroke="#cbd5e1" strokeWidth="2"></line>
                    <circle cx="190" cy="160" r="46" fill="#0D1F3C"></circle>
                    <text
                      x="190"
                      y="153"
                      textAnchor="middle"
                      fontFamily="Montserrat,sans-serif"
                      fontSize="11"
                      fontWeight="700"
                      fill="#E5AE45"
                    >
                      STAFIDA
                    </text>
                    <text
                      x="190"
                      y="170"
                      textAnchor="middle"
                      fontFamily="Montserrat,sans-serif"
                      fontSize="9"
                      fontWeight="600"
                      fill="#fff"
                    >
                      ANALYTICA
                    </text>
                    <circle cx="90" cy="90" r="34" fill="#fff" stroke="#0D1F3C" strokeWidth="2"></circle>
                    <svg
                      x="79"
                      y="68"
                      width="22"
                      height="22"
                      style={{ color: "#c3e4f4" }}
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
                    <text
                      x="90"
                      y="104"
                      textAnchor="middle"
                      fontFamily="Open Sans,sans-serif"
                      fontSize="9"
                      fill="#2d3748"
                      fontWeight="600"
                    >
                      Data
                    </text>
                    <circle cx="290" cy="90" r="34" fill="#fff" stroke="#132c46" strokeWidth="2"></circle>
                    <svg
                      x="279"
                      y="68"
                      width="22"
                      height="22"
                      style={{ color: "#c3e4f4" }}
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      fill="none"
                      stroke="currentColor"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="1.65"
                    >
                      <path d="M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5m0 5 9-9m-4 0v4h4"></path>
                    </svg>
                    <text
                      x="290"
                      y="104"
                      textAnchor="middle"
                      fontFamily="Open Sans,sans-serif"
                      fontSize="9"
                      fill="#2d3748"
                      fontWeight="600"
                    >
                      Decisions
                    </text>
                    <circle cx="90" cy="230" r="34" fill="#fff" stroke="#C9922A" strokeWidth="2"></circle>
                    <svg
                      x="79"
                      y="208"
                      width="22"
                      height="22"
                      style={{ color: "#c3e4f4" }}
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
                    <text
                      x="90"
                      y="244"
                      textAnchor="middle"
                      fontFamily="Open Sans,sans-serif"
                      fontSize="9"
                      fill="#2d3748"
                      fontWeight="600"
                    >
                      Risk
                    </text>
                    <circle cx="290" cy="230" r="34" fill="#fff" stroke="#0D1F3C" strokeWidth="2"></circle>
                    <svg
                      x="279"
                      y="208"
                      width="22"
                      height="22"
                      style={{ color: "#c3e4f4" }}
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
                    <text
                      x="290"
                      y="244"
                      textAnchor="middle"
                      fontFamily="Open Sans,sans-serif"
                      fontSize="9"
                      fill="#2d3748"
                      fontWeight="600"
                    >
                      Knowledge
                    </text>
                  </svg>
                </div>
              </div>
              <div className="reveal" style={{ marginTop: "36px" }}>
                <svg
                  viewBox="0 0 900 170"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ width: "100%", height: "auto", display: "block", maxWidth: "900px" }}
                  role="img"
                  aria-label="Three integrated divisions: Research and Intelligence, Insurance and Actuarial, Education and Capacity"
                >
                  <g>
                    <rect x="10" y="10" width="280" height="150" rx="12" fill="#0D1F3C"></rect>
                    <circle cx="60" cy="60" r="26" fill="rgba(229,174,69,.15)"></circle>
                    <svg
                      x="49"
                      y="51"
                      width="22"
                      height="22"
                      style={{ color: "#c3e4f4" }}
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
                    <text
                      x="100"
                      y="56"
                      fontFamily="Montserrat,sans-serif"
                      fontSize="15"
                      fill="#fff"
                      fontWeight="700"
                    >
                      Research &amp;
                    </text>
                    <text
                      x="100"
                      y="76"
                      fontFamily="Montserrat,sans-serif"
                      fontSize="15"
                      fill="#fff"
                      fontWeight="700"
                    >
                      Intelligence
                    </text>
                    <text
                      x="40"
                      y="120"
                      fontFamily="Open Sans,sans-serif"
                      fontSize="12"
                      fill="rgba(255,255,255,.65)"
                    >
                      Surveys, polling, M&amp;E,
                    </text>
                    <text
                      x="40"
                      y="138"
                      fontFamily="Open Sans,sans-serif"
                      fontSize="12"
                      fill="rgba(255,255,255,.65)"
                    >
                      data analytics — SARID
                    </text>
                  </g>

                  <g>
                    <rect x="310" y="10" width="280" height="150" rx="12" fill="#132c46"></rect>
                    <circle cx="360" cy="60" r="26" fill="rgba(255,255,255,.15)"></circle>
                    <svg
                      x="349"
                      y="51"
                      width="22"
                      height="22"
                      style={{ color: "#c3e4f4" }}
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
                    <text
                      x="400"
                      y="56"
                      fontFamily="Montserrat,sans-serif"
                      fontSize="15"
                      fill="#fff"
                      fontWeight="700"
                    >
                      Insurance &amp;
                    </text>
                    <text
                      x="400"
                      y="76"
                      fontFamily="Montserrat,sans-serif"
                      fontSize="15"
                      fill="#fff"
                      fontWeight="700"
                    >
                      Actuarial
                    </text>
                    <text
                      x="340"
                      y="120"
                      fontFamily="Open Sans,sans-serif"
                      fontSize="12"
                      fill="rgba(255,255,255,.75)"
                    >
                      Risk modeling, advisory,
                    </text>
                    <text
                      x="340"
                      y="138"
                      fontFamily="Open Sans,sans-serif"
                      fontSize="12"
                      fill="rgba(255,255,255,.75)"
                    >
                      brokerage — Stafida Shield
                    </text>
                  </g>

                  <g>
                    <rect x="610" y="10" width="280" height="150" rx="12" fill="#C9922A"></rect>
                    <circle cx="660" cy="60" r="26" fill="rgba(255,255,255,.2)"></circle>
                    <svg
                      x="649"
                      y="51"
                      width="22"
                      height="22"
                      style={{ color: "#c3e4f4" }}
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
                    <text
                      x="700"
                      y="56"
                      fontFamily="Montserrat,sans-serif"
                      fontSize="15"
                      fill="#fff"
                      fontWeight="700"
                    >
                      Education &amp;
                    </text>
                    <text
                      x="700"
                      y="76"
                      fontFamily="Montserrat,sans-serif"
                      fontSize="15"
                      fill="#fff"
                      fontWeight="700"
                    >
                      Capacity
                    </text>
                    <text
                      x="640"
                      y="120"
                      fontFamily="Open Sans,sans-serif"
                      fontSize="12"
                      fill="rgba(255,255,255,.85)"
                    >
                      Tutoring, mentorship —
                    </text>
                    <text
                      x="640"
                      y="138"
                      fontFamily="Open Sans,sans-serif"
                      fontSize="12"
                      fill="rgba(255,255,255,.85)"
                    >
                      Stafida Student Centre
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </section>
          <div className="container company-details">
            <details className="about-more">
              <summary>About Stafida Analytica</summary>
              <div className="footer-highlights">
                <div>
                  <div className="footer-hl-sub">By the Numbers</div>
                  <div className="footer-hl-stats">
                    <div className="footer-hl-stat">
                      <span className="footer-hl-num">47</span>
                      <span className="footer-hl-label">Counties Covered</span>
                    </div>
                    <div className="footer-hl-stat">
                      <span className="footer-hl-num">500+</span>
                      <span className="footer-hl-label">Max Respondents/Ward</span>
                    </div>
                    <div className="footer-hl-stat">
                      <span className="footer-hl-num">3</span>
                      <span className="footer-hl-label">Core Divisions</span>
                    </div>
                    <div className="footer-hl-stat">
                      <span className="footer-hl-num">30%</span>
                      <span className="footer-hl-label">Max Volume Discount</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4>Every Package Includes</h4>
                  <p className="footer-hl-intro">
                    What's Always Included — every Stafida Analytica engagement comes with our core standards
                    of mobile data collection, quality assurance, and professional reporting as a baseline.
                  </p>
                </div>
                <div>
                  <h4>Our Advantage</h4>
                  <p className="footer-hl-intro">
                    <strong>Why Choose Stafida Analytica?</strong>
                    <br />
                    We deliver not just data — but intelligence, strategy, and impact.
                  </p>
                </div>
              </div>
              <p>Research · Actuarial · Insurance · Education</p>
            </details>
          </div>
        </>
      );
    case "our-foundation":
      return (
        <>
          <section id="foundation">
            <div className="container">
              <a href="/about" className="subpage-back">
                <i className="fas fa-arrow-left"></i> {fields[22].value}
              </a>
              <div className="reveal" style={{ maxWidth: "700px" }}>
                <div className="gold-bar"></div>
                <span className="section-tag">{fields[23].value}</span>
                <h1 className="section-title">{fields[24].value}</h1>
                <p className="section-sub">{fields[25].value}</p>
              </div>

              <div className="foundation-wrap" style={{ gridTemplateColumns: "1fr", maxWidth: "760px" }}>
                <div className="reveal-left">
                  <div className="foundation-visual">
                    <div className="foundation-visual-inner">
                      <div className="foundation-icon">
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
                          <path d="M2 9l10-6 10 6zM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20"></path>
                        </svg>
                      </div>
                      <h3>{fields[26].value}</h3>
                      <p>
                        {fields[27].value}{" "}
                        <strong style={{ color: "var(--gold2)" }}>{fields[28].value}</strong>{" "}
                        {fields[29].value}{" "}
                        <strong style={{ color: "var(--gold2)" }}>{fields[30].value}</strong>{" "}
                        {fields[31].value}
                      </p>
                      <div className="foundation-pillars">
                        <div className="foundation-pillar">
                          <i className="fas fa-university"></i>
                          <span>
                            <strong>{fields[32].value}</strong>
                            {fields[33].value}
                          </span>
                        </div>
                        <div className="foundation-pillar">
                          <i className="fas fa-chart-line"></i>
                          <span>
                            <strong>{fields[34].value}</strong>
                            {fields[35].value}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      );
    case "mission":
      return (
        <>
          <section id="mission">
            <div className="container">
              <a href="/about" className="subpage-back">
                <i className="fas fa-arrow-left"></i> {fields[36].value}
              </a>
              <div className="reveal" style={{ maxWidth: "760px" }}>
                <div className="gold-bar"></div>
                <span className="section-tag">{fields[37].value}</span>
                <h1 className="section-title">{fields[38].value}</h1>
                <p
                  className="section-sub"
                  style={{ fontSize: "19px", color: "var(--text)", lineHeight: "1.8" }}
                >
                  {fields[39].value}
                </p>
              </div>

              <div className="reveal" style={{ maxWidth: "760px", marginTop: "36px" }}>
                <div
                  className="foundation-item"
                  style={{
                    background: "var(--white)",
                    border: "1px solid var(--border)",
                    borderRadius: "14px",
                    padding: "24px",
                  }}
                >
                  <div className="foundation-item-icon">
                    <i className="fas fa-bullseye"></i>
                  </div>
                  <div>
                    <h4>{fields[40].value}</h4>
                    <p>{fields[41].value}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      );
    case "objective":
      return (
        <>
          <section id="objective">
            <div className="container">
              <a href="/about" className="subpage-back">
                <i className="fas fa-arrow-left"></i> {fields[42].value}
              </a>
              <div className="reveal" style={{ maxWidth: "760px" }}>
                <div className="gold-bar"></div>
                <span className="section-tag">{fields[43].value}</span>
                <h1 className="section-title">{fields[44].value}</h1>
                <p
                  className="section-sub"
                  style={{ fontSize: "19px", color: "var(--text)", lineHeight: "1.8" }}
                >
                  {fields[45].value}
                </p>
              </div>

              <div className="reveal" style={{ maxWidth: "760px", marginTop: "36px" }}>
                <div
                  className="foundation-item"
                  style={{
                    background: "var(--white)",
                    border: "1px solid var(--border)",
                    borderRadius: "14px",
                    padding: "24px",
                  }}
                >
                  <div className="foundation-item-icon">
                    <i className="fas fa-globe-africa"></i>
                  </div>
                  <div>
                    <h4>{fields[46].value}</h4>
                    <p>{fields[47].value}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      );
    case "core-values":
      return (
        <>
          <section id="core-values">
            <div className="container">
              <a href="/about" className="subpage-back">
                <i className="fas fa-arrow-left"></i> {fields[48].value}
              </a>
              <div className="centered reveal">
                <div className="gold-bar centered"></div>
                <span className="section-tag">{fields[49].value}</span>
                <h1 className="section-title">{fields[50].value}</h1>
                <p className="section-sub">{fields[51].value}</p>
              </div>
              <div className="why-grid reveal">
                <div className="why-card">
                  <div className="wc-icon">
                    <i className="fas fa-check-double"></i>
                  </div>
                  <div className="wc-title">{fields[52].value}</div>
                  <p className="wc-text">{fields[53].value}</p>
                </div>
                <div className="why-card">
                  <div className="wc-icon">
                    <i className="fas fa-bullseye"></i>
                  </div>
                  <div className="wc-title">{fields[54].value}</div>
                  <p className="wc-text">{fields[55].value}</p>
                </div>
                <div className="why-card">
                  <div className="wc-icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <div className="wc-title">{fields[56].value}</div>
                  <p className="wc-text">{fields[57].value}</p>
                </div>
                <div className="why-card">
                  <div className="wc-icon">
                    <i className="fas fa-lightbulb"></i>
                  </div>
                  <div className="wc-title">{fields[58].value}</div>
                  <p className="wc-text">{fields[59].value}</p>
                </div>
                <div className="why-card">
                  <div className="wc-icon">
                    <i className="fas fa-handshake"></i>
                  </div>
                  <div className="wc-title">{fields[60].value}</div>
                  <p className="wc-text">{fields[61].value}</p>
                </div>
                <div className="why-card">
                  <div className="wc-icon">
                    <i className="fas fa-graduation-cap"></i>
                  </div>
                  <div className="wc-title">{fields[62].value}</div>
                  <p className="wc-text">{fields[63].value}</p>
                </div>
              </div>
            </div>
          </section>
        </>
      );
    case "our-advantage":
      return (
        <>
          <section id="why">
            <div className="container">
              <a href="/about" className="subpage-back">
                <i className="fas fa-arrow-left"></i> {fields[64].value}
              </a>
              <div className="centered reveal">
                <div className="gold-bar centered"></div>
                <span className="section-tag">{fields[65].value}</span>
                <h1 className="section-title">{fields[66].value}</h1>
                <p className="section-sub">{fields[67].value}</p>
              </div>
              <div className="why-grid reveal">
                <div className="why-card">
                  <div className="wc-icon">
                    <i className="fas fa-network-wired"></i>
                  </div>
                  <div className="wc-title">{fields[68].value}</div>
                  <p className="wc-text">{fields[69].value}</p>
                </div>
                <div className="why-card">
                  <div className="wc-icon">
                    <i className="fas fa-layer-group"></i>
                  </div>
                  <div className="wc-title">{fields[70].value}</div>
                  <p className="wc-text">{fields[71].value}</p>
                </div>
                <div className="why-card">
                  <div className="wc-icon">
                    <i className="fas fa-check-double"></i>
                  </div>
                  <div className="wc-title">{fields[72].value}</div>
                  <p className="wc-text">{fields[73].value}</p>
                </div>
                <div className="why-card">
                  <div className="wc-icon">
                    <i className="fas fa-satellite-dish"></i>
                  </div>
                  <div className="wc-title">{fields[74].value}</div>
                  <p className="wc-text">{fields[75].value}</p>
                </div>
                <div className="why-card">
                  <div className="wc-icon">
                    <i className="fas fa-expand-arrows-alt"></i>
                  </div>
                  <div className="wc-title">{fields[76].value}</div>
                  <p className="wc-text">{fields[77].value}</p>
                </div>
                <div className="why-card">
                  <div className="wc-icon">
                    <i className="fas fa-lightbulb"></i>
                  </div>
                  <div className="wc-title">{fields[78].value}</div>
                  <p className="wc-text">{fields[79].value}</p>
                </div>
              </div>
            </div>
          </section>
        </>
      );
  }
  return (
    <>
      <section id="about-hub">
        <div className="container">
          <div className="centered reveal">
            <div className="gold-bar centered"></div>
            <span className="section-tag">{fields[0].value}</span>
            <h1 className="section-title">{fields[1].value}</h1>
            <p className="section-sub">{fields[2].value}</p>
          </div>
          <div className="about-hub-grid reveal">
            <a href="/about/company-overview" className="about-hub-card">
              <div className="about-hub-icon">
                <i className="fas fa-building"></i>
              </div>
              <h3>{fields[3].value}</h3>
              <p>{fields[4].value}</p>
            </a>
            <a href="/about/our-foundation" className="about-hub-card">
              <div className="about-hub-icon">
                <i className="fas fa-university"></i>
              </div>
              <h3>{fields[5].value}</h3>
              <p>{fields[6].value}</p>
            </a>
            <a href="/about/mission" className="about-hub-card">
              <div className="about-hub-icon">
                <i className="fas fa-bullseye"></i>
              </div>
              <h3>{fields[7].value}</h3>
              <p>{fields[8].value}</p>
            </a>
            <a href="/about/objective" className="about-hub-card">
              <div className="about-hub-icon">
                <i className="fas fa-globe-africa"></i>
              </div>
              <h3>{fields[9].value}</h3>
              <p>{fields[10].value}</p>
            </a>
            <a href="/about/core-values" className="about-hub-card">
              <div className="about-hub-icon">
                <i className="fas fa-star"></i>
              </div>
              <h3>{fields[11].value}</h3>
              <p>{fields[12].value}</p>
            </a>
            <a href="/services/our-divisions" className="about-hub-card">
              <div className="about-hub-icon">
                <i className="fas fa-sitemap"></i>
              </div>
              <h3>{fields[13].value}</h3>
              <p>{fields[14].value}</p>
            </a>
            <a href="/about/our-advantage" className="about-hub-card">
              <div className="about-hub-icon">
                <i className="fas fa-award"></i>
              </div>
              <h3>{fields[15].value}</h3>
              <p>{fields[16].value}</p>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
