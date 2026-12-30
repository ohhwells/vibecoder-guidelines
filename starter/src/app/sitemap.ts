import type { MetadataRoute } from "next";
import { siteSitemap } from "@ohhwells/bridge/site";

// The site's own page list (renames, added and deleted pages) on the host serving it.
export default function sitemap(): Promise<MetadataRoute.Sitemap> {
  return siteSitemap(["/", "/about", "/services", "/contact"]);
}
