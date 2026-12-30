import { Container } from "@/components/layout/Container";
import type { ServicesGridContent } from "./ServicesGrid.types";
import "./ServicesGrid.styles.css";
import { OhwSlot, OhwImage } from "@ohhwells/bridge";
import { ohwItems } from "@ohhwells/bridge/site";
interface ServicesGridProps {
  content: ServicesGridContent;
  /** Identity of this placement, unique per page. The editor keys a section's style overrides,
   *  reorder and delete by it, so two pages sharing one id read as a single section (OHH-772). */
  sectionId: string;
}
export async function ServicesGrid({ content, sectionId }: ServicesGridProps) {
  return (
    <section
      className="services-grid"
      data-ohw-section={sectionId}
      data-ohw-section-label="Services"
    >
      <Container>
        <div className="services-grid__header">
          <div>
            {content.eyebrow && (
              <p
                className="services-grid__eyebrow"
                data-ohw-editable="plain"
                data-ohw-key="services-eyebrow"
              >
                <OhwSlot k="services-eyebrow">{content.eyebrow}</OhwSlot>
              </p>
            )}
            {content.heading && (
              <h2
                className="services-grid__heading"
                data-ohw-editable="text"
                data-ohw-key="services-heading"
                data-ohw-max-length="80"
              >
                <OhwSlot k="services-heading">{content.heading}</OhwSlot>
              </h2>
            )}
          </div>
          {content.subheading && (
            <p
              className="services-grid__sub"
              data-ohw-editable="text"
              data-ohw-key="services-subheading"
              data-ohw-max-length="160"
            >
              <OhwSlot k="services-subheading">{content.subheading}</OhwSlot>
            </p>
          )}
        </div>

        <div className="services-grid__grid" data-ohw-cards>
          {(await ohwItems(sectionId, "services-item", content.items, 0)).map(
            ({ item: item, i }) => (
              <div key={i} className="services-grid__card">
                {item.iconUrl && (
                  <OhwImage
                    ohwKey={`services-item-${i}-icon`}
                    src={item.iconUrl}
                    alt=""
                    width={32}
                    height={32}
                    className="services-grid__icon"
                    data-ohw-editable="image"
                    data-ohw-key={`services-item-${i}-icon`}
                  />
                )}
                <h3
                  className="services-grid__title"
                  data-ohw-editable="plain"
                  data-ohw-key={`services-item-${i}-title`}
                >
                  <OhwSlot k={`services-item-${i}-title`}>{item.title}</OhwSlot>
                </h3>
                <p
                  className="services-grid__desc"
                  data-ohw-editable="text"
                  data-ohw-key={`services-item-${i}-desc`}
                >
                  <OhwSlot k={`services-item-${i}-desc`}>
                    {item.description}
                  </OhwSlot>
                </p>
              </div>
            ),
          )}
        </div>
      </Container>
    </section>
  );
}
