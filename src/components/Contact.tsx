import type { SiteProps } from "../lib/content";
import { PackageOptions } from "./Collections";

export function Contact({ data, reportTitle }: SiteProps) {
  const { fields } = data.pages.contact;
  const { settings } = data;
  return (
    <>
      <section id="contact">
        <div className="container">
          <div className="reveal">
            <div className="gold-bar"></div>
            <span className="section-tag">{fields[0].value}</span>
            <h1 className="section-title">{fields[1].value}</h1>
            <p className="section-sub" style={{ color: "rgba(255,255,255,.6)" }}>
              {fields[2].value}
            </p>
          </div>
          <div className="contact-grid reveal">
            <div>
              <div className="contact-info-card">
                <p className="form-note" style={{ marginBottom: "24px" }}>
                  {fields[3].value} <a href={"mailto:" + settings.projects}>email the projects team</a>.
                </p>
                <div className="contact-detail">
                  <div className="cd-icon">
                    <i className="fas fa-phone-alt"></i>
                  </div>
                  <div>
                    <div className="cd-label">{fields[4].value}</div>
                    <div className="cd-value">
                      <a href={"tel:" + settings.phone.replaceAll(" ", "")}>{settings.phone}</a>
                      <br />
                      <a href={"tel:" + settings.alternate.replaceAll(" ", "")}>{settings.alternate}</a>
                    </div>
                  </div>
                </div>
                <div className="contact-detail">
                  <div className="cd-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div>
                    <div className="cd-label">{fields[5].value}</div>
                    <div className="cd-value">
                      <a href={"mailto:" + settings.email}>{settings.email}</a>
                      <br />
                      <a href={"mailto:" + settings.projects}>{settings.projects}</a>
                    </div>
                  </div>
                </div>
                <div className="contact-detail">
                  <div className="cd-icon">
                    <i className="fas fa-globe"></i>
                  </div>
                  <div>
                    <div className="cd-label">{fields[6].value}</div>
                    <div className="cd-value">
                      <a href="https://www.stafidaanalytica.com" target="_blank">
                        www.stafidaanalytica.com
                      </a>
                    </div>
                  </div>
                </div>
                <div className="contact-detail" style={{ marginBottom: "0" }}>
                  <div className="cd-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div>
                    <div className="cd-label">{fields[7].value}</div>
                    <div className="cd-value">
                      {settings.location}
                      <br />
                      P.O. Box 161-00100
                    </div>
                  </div>
                </div>
                <div className="contact-clients">
                  <div className="contact-clients-label">{fields[8].value}</div>
                  <div className="client-tags">
                    <span className="client-tag">{fields[9].value}</span>
                    <span className="client-tag">{fields[10].value}</span>
                    <span className="client-tag">{fields[11].value}</span>
                    <span className="client-tag">{fields[12].value}</span>
                    <span className="client-tag">{fields[13].value}</span>
                    <span className="client-tag">{fields[14].value}</span>
                    <span className="client-tag">{fields[15].value}</span>
                    <span className="client-tag">{fields[16].value}</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <span hidden id="requested-report">
                {reportTitle}
              </span>
              <form className="contact-form-card" id="proposal" method="post" action="/api/enquiries">
                <h3>
                  <i className="fas fa-paper-plane"></i> Request a Proposal
                </h3>
                <p className="form-note">Your name and email are required.</p>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden />
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="f-name">Full Name</label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      id="f-name"
                      name="name"
                      required
                      autoComplete="name"
                      maxLength={100}
                      pattern=".*\S.*"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="f-org">Organization</label>
                    <input
                      type="text"
                      placeholder="Company / Institution"
                      id="f-org"
                      name="org"
                      autoComplete="organization"
                      maxLength={150}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="f-email">Email Address</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      id="f-email"
                      name="email"
                      required
                      autoComplete="email"
                      maxLength={254}
                      pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="f-phone">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+254 ..."
                      id="f-phone"
                      name="phone"
                      autoComplete="tel"
                      maxLength={40}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="f-service">Service of Interest</label>
                  <select id="f-service" name="service">
                    <option value="">Select a service...</option>
                    <option>Market Research &amp; Surveys</option>
                    <option>Public Opinion Polling</option>
                    <option>Monitoring &amp; Evaluation (M&amp;E)</option>
                    <option>Data Analytics &amp; Dashboards</option>
                    <option>Actuarial Consultancy</option>
                    <option>Insurance Advisory</option>
                    <option>Academic Tutoring</option>
                    <option>Research &amp; Thesis Support</option>
                    <option>Custom / Multiple Services</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="f-pkg">Package Interest</label>
                  <select id="f-pkg" name="pkg">
                    <PackageOptions data={data} />
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="f-msg">Project Description</label>
                  <textarea
                    id="f-msg"
                    name="msg"
                    maxLength={3000}
                    placeholder="Briefly describe your project, geographic scope, timeline, and specific requirements..."
                  ></textarea>
                </div>
                <details id="privacy">
                  <summary>How we use your details</summary>
                  <p>
                    Stafida Analytica saves website enquiries to respond to your request and follow up on your
                    project. Please leave out payment details and confidential research data. For questions or
                    to request a correction or deletion, email{" "}
                    <a href={"mailto:" + settings.email}>{settings.email}</a>.
                  </p>
                  <p>
                    We count page views by day without storing visitor profiles. If you choose email or
                    WhatsApp, your details open in that service. Review the message there before sending it.
                  </p>
                </details>
                <button type="submit" className="form-submit" hidden>
                  Send enquiry
                </button>
                <p className="form-status" role="status"></p>
                <p className="form-note">
                  Drafts open in your email or WhatsApp app. Send the message there to finish.
                </p>
                <div className="form-alternatives" hidden>
                  <button type="button" id="draft-email">
                    Open email draft
                  </button>
                  <button type="button" id="draft-chat">
                    Open WhatsApp draft
                  </button>
                </div>
                <noscript>
                  <a href={"mailto:" + settings.projects}>Email the projects team directly</a>
                </noscript>
              </form>
            </div>
          </div>
        </div>
      </section>

      <div className="contact-networks wrap">
        <div className="networks">
          <a
            href={settings.facebook}
            className="footer-social"
            target="_blank"
            rel="noopener"
            aria-label="Facebook"
          >
            <i className="fab fa-facebook-f"></i>
          </a>
          <a
            href={settings.twitter}
            className="footer-social"
            target="_blank"
            rel="noopener"
            aria-label="Twitter/X"
          >
            <i className="fab fa-twitter"></i>
          </a>
          <a
            href={settings.linkedin}
            className="footer-social"
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
          >
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a
            href={settings.instagram}
            className="footer-social"
            target="_blank"
            rel="noopener"
            aria-label="Instagram"
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a
            href={settings.youtube}
            className="footer-social"
            target="_blank"
            rel="noopener"
            aria-label="YouTube"
          >
            <i className="fab fa-youtube"></i>
          </a>
          <a
            href={settings.tiktok}
            className="footer-social"
            target="_blank"
            rel="noopener"
            aria-label="TikTok"
          >
            <i className="fab fa-tiktok"></i>
          </a>
        </div>
      </div>
    </>
  );
}
