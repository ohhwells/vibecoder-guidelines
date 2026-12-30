import type { Metadata } from "next";
import { SITE_NAME } from "./constants";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

// URLs stay relative: `generateSiteMetadata` sets `metadataBase` to the host actually serving the
// site (its *.ohhwells.site or custom domain), so canonical and og:url never point at the template.
export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/og-image.jpg",
}: SEOProps): Metadata {
  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    openGraph: { title, description, url: path, images: [{ url: image }] },
    twitter: { card: "summary_large_image", title, description },
    alternates: { canonical: path },
  };
}
