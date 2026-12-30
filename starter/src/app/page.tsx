import { OhwSections } from "@ohhwells/bridge";
import { generateSiteMetadata } from "@ohhwells/bridge/site";
import { homeContent } from "@/content/home";
import { HeroLayouts } from "@/components/sections/Hero";
import { ServicesLayouts } from "@/components/sections/Services";
import { AboutLayouts } from "@/components/sections/About";
import { TestimonialsLayouts } from "@/components/sections/Testimonials";
import { CTALayouts } from "@/components/sections/CTA";
import { buildMetadata } from "@/lib/seo";

export function generateMetadata() {
  return generateSiteMetadata(
    buildMetadata({
      title: "Home",
      description:
        "A minimal base template for every vibe-coded OhhWells site.",
    }),
    {
      path: "/",
      sections: [
        { id: "home-hero", keyPrefix: "hero" },
        { id: "home-services", keyPrefix: "services" },
        { id: "home-about", keyPrefix: "about" },
        { id: "home-testimonials", keyPrefix: "testimonials" },
        { id: "home-cta", keyPrefix: "cta" },
      ],
    },
  );
}

export default function HomePage() {
  const Hero = HeroLayouts[homeContent.hero.layout].component;
  const Services = ServicesLayouts[homeContent.services.layout].component;
  const About = AboutLayouts[homeContent.about.layout].component;
  const Testimonials =
    TestimonialsLayouts[homeContent.testimonials.layout].component;
  const CTA = CTALayouts[homeContent.cta.layout].component;

  // Published AI sections, section order and removals are placed in the server HTML.
  return (
    <OhwSections
      sections={[
        {
          id: "home-hero",
          node: (
            <Hero sectionId="home-hero" content={homeContent.hero.content} />
          ),
        },
        {
          id: "home-services",
          node: (
            <Services
              content={homeContent.services.content}
              sectionId="home-services"
            />
          ),
        },
        {
          id: "home-about",
          node: (
            <About sectionId="home-about" content={homeContent.about.content} />
          ),
        },
        {
          id: "home-testimonials",
          node: (
            <Testimonials
              sectionId="home-testimonials"
              content={homeContent.testimonials.content}
            />
          ),
        },
        {
          id: "home-cta",
          node: <CTA sectionId="home-cta" content={homeContent.cta.content} />,
        },
      ]}
    />
  );
}
