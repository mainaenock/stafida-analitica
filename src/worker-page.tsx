import { Site } from "./components/Site";
import { published, type PageKey, type SiteContent } from "./lib/content";
import { siteMetadata } from "./lib/metadata";

// Render edited pages with the same components as the static Next export.
// There is no static React payload here that could overwrite a saved edit.
export function documentFor(
  page: PageKey,
  data: SiteContent,
  params: URLSearchParams,
  styles: string[],
  section?: string,
) {
  const { title, description, icons, openGraph: og, twitter } = siteMetadata(page, data, section);
  const report = published(data.reports).find((item) => item.id === params.get("report"));
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={og.url} />
        <link rel="icon" href={icons.icon} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={og.images[0]} />
        <meta property="og:type" content={og.type} />
        <meta property="og:locale" content={og.locale} />
        <meta property="og:site_name" content={og.siteName} />
        <meta property="og:url" content={og.url} />
        <meta name="twitter:card" content={twitter.card} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={twitter.images[0]} />
        {styles.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body>
        <Site page={page} section={section} data={data} reportTitle={report?.title} />
        <script src="/main.js" defer />
        {page === "contact" && <script src="/contact.js" defer />}
      </body>
    </html>
  );
}
