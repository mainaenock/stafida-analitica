import { Site } from "@/components/Site";
import { siteMetadata } from "@/lib/metadata";
import data from "../../content.json";
import Script from "next/script";

export const metadata = siteMetadata("index", data);

export default function HomePage() {
  return (
    <>
      <Site page="index" data={data} />
      <Script src="/main.js" />
    </>
  );
}
