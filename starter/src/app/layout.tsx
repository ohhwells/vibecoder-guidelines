import {
  OhhwellsSiteShell,
  OhwSiteHead,
  generateSiteMetadata,
} from "@ohhwells/bridge/site";
import { BrandProvider } from "@/components/layout/BrandProvider";
import { Navbar } from "@/components/layout/Navbar";
import { FooterLayouts } from "@/components/layout/Footer";
import { globalContent } from "@/content/global";
import { fontClasses } from "@/lib/fonts";
import { buildMetadata } from "@/lib/seo";
import "@/styles/globals.css";
import "@ohhwells/bridge/styles";

export function generateMetadata() {
  // No canonical at the root: pages set their own, and one here would leak into pages that don't.
  const { alternates: _canonical, ...base } = buildMetadata({
    title: "Home",
    description: "A minimal base template for every vibe-coded OhhWells site.",
  });
  return generateSiteMetadata(base);
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const Footer = FooterLayouts[globalContent.footer.layout].component;

  return (
    <html lang="en" className={fontClasses}>
      <head>
        <OhwSiteHead />
      </head>
      <body>
        <OhhwellsSiteShell serverRendered>
          <BrandProvider>
            <Navbar
              items={globalContent.navItems}
              logo={globalContent.logo}
              ctaButton={globalContent.ctaButton}
            />
            <main>{children}</main>
            <Footer
              content={globalContent.footer.content}
              logo={globalContent.logo}
            />
          </BrandProvider>
        </OhhwellsSiteShell>
      </body>
    </html>
  );
}
