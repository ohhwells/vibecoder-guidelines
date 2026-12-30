import { servicesContent } from "@/content/services";
import { ServicesLayouts } from "@/components/sections/Services";
import { Container } from "@/components/layout/Container";
import { buildMetadata } from "@/lib/seo";
import { OhwSections, OhwSlot } from "@ohhwells/bridge";
import { generateSiteMetadata } from "@ohhwells/bridge/site";
export function generateMetadata() {
  return generateSiteMetadata(
    buildMetadata({
      title: "Services",
      description: "What we build with the OhhWells starter template.",
      path: "/services",
    }),
    {
      path: "/services",
      sections: [
        "services-page",
        { id: "services-list", keyPrefix: "services" },
      ],
    },
  );
}
export default function ServicesPage() {
  const Services = ServicesLayouts.grid.component;
  return (
    <OhwSections
      sections={[
        {
          id: "services-page",
          node: (
            <section
              className="page-section"
              data-ohw-section="services-page"
              data-ohw-section-label="Services Page Header"
            >
              <Container>
                {servicesContent.eyebrow && (
                  <p
                    className="eyebrow"
                    data-ohw-editable="plain"
                    data-ohw-key="services-page-eyebrow"
                  >
                    <OhwSlot k="services-page-eyebrow">
                      {servicesContent.eyebrow}
                    </OhwSlot>
                  </p>
                )}
                <h1
                  className="page-section__headline"
                  data-ohw-editable="text"
                  data-ohw-key="services-page-headline"
                  data-ohw-max-length="80"
                >
                  <OhwSlot k="services-page-headline">
                    {servicesContent.headline}
                  </OhwSlot>
                </h1>
                <p
                  className="page-section__body"
                  data-ohw-editable="text"
                  data-ohw-key="services-page-subheadline"
                  data-ohw-max-length="160"
                >
                  <OhwSlot k="services-page-subheadline">
                    {servicesContent.subheadline}
                  </OhwSlot>
                </p>
              </Container>
            </section>
          ),
        },
        {
          id: "services-list",
          node: (
            <Services
              content={{
                heading: "",
                items: servicesContent.services,
              }}
              sectionId="services-list"
            />
          ),
        },
      ]}
    />
  );
}
