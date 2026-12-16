import type defaults from "../../content.json";
export type SiteContent = typeof defaults;
export type PageKey = keyof SiteContent["pages"];
export type SiteProps = { data: SiteContent; reportTitle?: string; section?: string };
export function published<T extends { published: boolean }>(items: T[]) {
  return items.filter((item) => item.published);
}
