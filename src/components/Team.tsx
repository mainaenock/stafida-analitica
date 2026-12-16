import type { SiteProps } from "../lib/content";
import { TeamMembers } from "./Collections";

export function Team({ data }: SiteProps) {
  const { fields } = data.pages.team;
  return (
    <>
      <section id="team" style={{ background: "var(--light)" }}>
        <div className="container">
          <div className="centered reveal">
            <div className="gold-bar centered"></div>
            <span className="section-tag">{fields[0].value}</span>
            <h1 className="section-title">{fields[1].value}</h1>
            <p className="section-sub">{fields[2].value}</p>
          </div>

          <div className="team-grid">
            <TeamMembers data={data} group="Leadership" />
          </div>

          <div className="reveal" style={{ marginTop: "80px", maxWidth: "700px" }}>
            <div className="gold-bar"></div>
            <span className="section-tag">{fields[3].value}</span>
            <h2 id="consultants" className="section-title" style={{ fontSize: "clamp(22px,3vw,32px)" }}>
              {fields[4].value}
            </h2>
            <p className="section-sub">{fields[5].value}</p>
          </div>

          <div className="consultants-grid">
            <TeamMembers data={data} group="Consultants" />
          </div>
        </div>
      </section>
    </>
  );
}
