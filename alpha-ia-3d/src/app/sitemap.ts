export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { site, nav } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  const paths = [...nav.map((n) => n.href), "/contact", "/conditions"];
  return paths.map((p) => ({ url: `${site.url}${p === "/" ? "" : p}`, lastModified: new Date() }));
}
