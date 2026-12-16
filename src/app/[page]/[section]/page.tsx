import { notFound } from "next/navigation";
import Script from "next/script";
import { Site } from "@/components/Site";
import { siteMetadata } from "@/lib/metadata";
import { subpages } from "../../../../site-routes.mjs";
import data from "../../../../content.json";

export const dynamicParams = false;

export function generateStaticParams() {
  return subpages.map(({ parent, slug }) => ({ page: parent, section: slug }));
}

type Props = { params: Promise<{ page: string; section: string }> };

async function getRoute({ params }: Props) {
  const { page, section } = await params;
  if (
    (page !== "about" && page !== "services") ||
    !subpages.some((item) => item.parent === page && item.slug === section)
  )
    notFound();
  return { page, section } as const;
}

export async function generateMetadata(props: Props) {
  const { page, section } = await getRoute(props);
  return siteMetadata(page, data, section);
}

export default async function SectionPage(props: Props) {
  const { page, section } = await getRoute(props);
  return (
    <>
      <Site page={page} section={section} data={data} />
      <Script src="/main.js" />
    </>
  );
}
