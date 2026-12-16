import { published, type SiteProps } from "../lib/content";

function lines(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function Mission({ data }: SiteProps) {
  const { fields, sections } = data.pages.about;
  const index = sections.findIndex((section) => section.key === "mission");
  if (index < 0) return null;
  const offset = sections.slice(0, index).reduce((sum, section) => sum + section.count, 0);
  const [, label, title, statement, detailTitle, detail] = fields.slice(offset);
  return (
    <section className="mission-band" id="mission" aria-labelledby="home-mission-heading">
      <div className="wrap mission-layout">
        <div className="reveal-left">
          <p className="section-tag">{label.value}</p>
          <h2 className="section-title" id="home-mission-heading">
            {title.value}
          </h2>
          <p className="section-sub">{statement.value}</p>
        </div>
        <div className="mission-detail reveal-right">
          <h3>{detailTitle.value}</h3>
          <p>{detail.value}</p>
        </div>
      </div>
    </section>
  );
}

export function TeamMembers({ data, group }: SiteProps & { group: "Leadership" | "Consultants" }) {
  return published(data.people)
    .filter((item) => item.group === group)
    .map((item) => (
      <article key={item.id} className="person">
        <div className="portrait">
          {item.image ? (
            <img src={item.image.startsWith("/") ? item.image : "/" + item.image} alt="" loading="lazy" />
          ) : (
            item.name
              .split(/\s+/)
              .slice(0, 2)
              .map((word) => word[0])
              .join("")
          )}
        </div>
        <div>
          <h3>{item.name}</h3>
          <strong>{item.role}</strong>
          <p>{item.bio}</p>
        </div>
      </article>
    ));
}

function RequestLink({ item }: { item: { id: string; name: string } }) {
  return (
    <a className="pkg-cta" href={"/contact?package=" + item.id + "#proposal"}>
      Request {item.name}
    </a>
  );
}

export function WardOffers({ data }: SiteProps) {
  return published(data.tiers).map((item) => (
    <article key={item.id} className={item.featured ? "offer featured" : "offer"}>
      <div className="offer-tier">
        {item.name}
        {item.featured && " · Recommended"}
      </div>
      <h2>{item.headline}</h2>
      <p>{item.summary}</p>
      <strong>
        {item.price} <small>per ward</small>
      </strong>
      <ul>
        {lines(item.details).map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
      <h3>Deliverables</h3>
      <ul>
        {lines(item.deliverables).map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
      <RequestLink item={item} />
    </article>
  ));
}

export function RegionalOffers({ data }: SiteProps) {
  return published(data.regions).map((item) => (
    <article key={item.id} className="offer">
      <h2>{item.name}</h2>
      <p>{item.summary}</p>
      {lines(item.rates).map((line, i) => {
        const [label, price] = line.split("|");
        return (
          <div className="rate" key={i}>
            <span>{label}</span>
            <b>{price}</b>
          </div>
        );
      })}
      <RequestLink item={item} />
    </article>
  ));
}

export function Discounts({ data }: SiteProps) {
  const rows = published(data.discounts);
  if (!rows.length) return null;
  return (
    <div className="discount-wrap">
      <h3>Multi-Ward Volume Discounts</h3>
      <table className="dt">
        <thead>
          <tr>
            <th>Number of wards</th>
            <th>Volume discount</th>
            <th>Silver rate</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.discount}</td>
              <td className="hl">{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Extras({ data }: SiteProps) {
  return published(data.extras).map((item) => (
    <div className="addon-item" key={item.id}>
      <span className="addon-name">{item.name}</span>
      <strong className="addon-price">{item.price}</strong>
    </div>
  ));
}

export function PackageOptions({ data }: SiteProps) {
  return (
    <>
      <option value="">Select a package</option>
      {published([...data.tiers, ...data.regions]).map((item) => (
        <option key={item.id} data-key={item.id}>
          {item.name}
        </option>
      ))}
      <option>Custom Solution</option>
    </>
  );
}

export function Publications({ data }: SiteProps) {
  const items = published(data.reports);
  if (!items.length) return <p>New publications will appear here.</p>;
  return items.map((item) => (
    <article key={item.id} className="publication" id={"post-" + item.id}>
      {item.image && <img className="cover" alt="" loading="lazy" src={item.image.startsWith("/") ? item.image : "/" + item.image} />}
      <div>
        <small>
          {item.category} ·{" "}
          {new Date(item.date + "T00:00:00Z").toLocaleDateString("en-GB", {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          })}
        </small>
        <h2>{item.title}</h2>
        <p>{item.summary}</p>
        {item.body && (
          <details>
            <summary>Read publication</summary>
            <p>{item.body}</p>
          </details>
        )}
        {item.url ? (
          <a href={item.url} rel="noopener" target="_blank">
            Open report ↗
          </a>
        ) : (
          !item.body && <a href={"/contact?report=" + item.id + "#proposal"}>Request this report</a>
        )}
      </div>
    </article>
  ));
}
