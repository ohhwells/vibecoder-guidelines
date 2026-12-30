import { aboutContent } from "@/content/about";
import { Container } from "@/components/layout/Container";
import { buildMetadata } from "@/lib/seo";
import { OhwSections, OhwSlot } from "@ohhwells/bridge";
import { generateSiteMetadata } from "@ohhwells/bridge/site";
export function generateMetadata() {
  return generateSiteMetadata(
    buildMetadata({
      title: "About",
      description: "The story behind the OhhWells starter template.",
      path: "/about",
    }),
    { path: "/about", sections: ["about-page"] },
  );
}
export default function AboutPage() {
  return (
    <OhwSections
      sections={[
        {
          id: "about-page",
          node: (
            <section
              className="page-section"
              data-ohw-section="about-page"
              data-ohw-section-label="About Page Header"
            >
              <Container>
                {aboutContent.eyebrow && (
                  <p
                    className="eyebrow"
                    data-ohw-editable="plain"
                    data-ohw-key="about-page-eyebrow"
                  >
                    <OhwSlot k="about-page-eyebrow">
                      {aboutContent.eyebrow}
                    </OhwSlot>
                  </p>
                )}
                <h1
                  className="page-section__headline"
                  data-ohw-editable="text"
                  data-ohw-key="about-page-headline"
                  data-ohw-max-length="80"
                >
                  <OhwSlot k="about-page-headline">
                    {aboutContent.headline}
                  </OhwSlot>
                </h1>
                <div data-ohw-editable="text" data-ohw-key="about-page-body">
                  <OhwSlot k="about-page-body">
                    {aboutContent.body.map((paragraph, i) => (
                      <p key={i} className="page-section__body">
                        {paragraph}
                      </p>
                    ))}
                  </OhwSlot>
                </div>
              </Container>
            </section>
          ),
        },
      ]}
    />
  );
}
