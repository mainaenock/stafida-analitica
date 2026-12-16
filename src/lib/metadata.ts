import { subpages } from "../../site-routes.mjs";
import type { Metadata } from "next";
import type { PageKey, SiteContent } from "./content";

export function siteMetadata(page: PageKey, data: SiteContent, section?: string) {
  const content = data.pages[page];
  const topic = subpages.find((item) => item.parent === page && item.slug === section);
  const title = topic ? topic.label + " | Stafida Analytica" : content.title;
  const description =
    section === "academic-support"
      ? data.pages.services.fields[61].value
      : topic
        ? topic.label + " · " + content.description
        : content.description;
  const url =
    "https://www.stafidaanalytica.com/" + (page === "index" ? "" : page) + (section ? "/" + section : "");
  const images = ["https://www.stafidaanalytica.com/assets/og-cover.png"];
  return {
    title,
    description,
    icons: { icon: "/assets/brand/stafida-emblem.webp" },
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description,
      images,
      url,
      siteName: "Stafida Analytica Limited",
      locale: "en_KE",
    },
    twitter: { card: "summary_large_image", title, description, images },
  } satisfies Metadata;
}
