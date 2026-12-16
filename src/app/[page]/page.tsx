import { notFound } from "next/navigation";
import Script from "next/script";
import { Site } from "@/components/Site";
import { siteMetadata } from "@/lib/metadata";
import type { PageKey } from "@/lib/content";
import data from "../../../content.json";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(data.pages)
    .filter((page) => page !== "index")
    .map((page) => ({ page }));
}

type Props = { params: Promise<{ page: string }> };
async function pageName({ params }: Props) {
  const { page } = await params;
  if (!Object.hasOwn(data.pages, page) || page === "index") notFound();
  return page as PageKey;
}

export async function generateMetadata(props: Props) {
  return siteMetadata(await pageName(props), data);
}

export default async function PublicPage(props: Props) {
  const page = await pageName(props);
  return (
    <>
      <Site page={page} data={data} />
      <Script src="/main.js" />
      {page === "contact" && <Script src="/contact.js" />}
    </>
  );
}
