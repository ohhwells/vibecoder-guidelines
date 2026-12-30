import type { MetadataRoute } from "next";
import { siteRobots } from "@ohhwells/bridge/site";

export default function robots(): Promise<MetadataRoute.Robots> {
  return siteRobots();
}
