import { Container } from "@/components/layout/Container";
import type { TestimonialsGridContent } from "./TestimonialsGrid.types";
import "./TestimonialsGrid.styles.css";
import { OhwSlot, OhwImage, OhwBg } from "@ohhwells/bridge";
import { ohwItems } from "@ohhwells/bridge/site";
interface TestimonialsGridProps {
  content: TestimonialsGridContent;
  /** Identity of this placement, unique per page. The editor keys a section's style overrides,
   *  reorder and delete by it, so two pages sharing one id read as a single section (OHH-772). */
  sectionId: string;
}
function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
export async function TestimonialsGrid({
  content,
  sectionId,
}: TestimonialsGridProps) {
  return (
    <section
      className="testimonials-grid"
      data-ohw-section={sectionId}
      data-ohw-section-label="Testimonials"
    >
      <Container>
        <div className="testimonials-grid__header">
          <h2
            className="testimonials-grid__heading"
            data-ohw-editable="text"
            data-ohw-key="testimonials-heading"
            data-ohw-max-length="80"
          >
            <OhwSlot k="testimonials-heading">{content.heading}</OhwSlot>
          </h2>
          {content.subheading && (
            <p
              className="testimonials-grid__sub"
              data-ohw-editable="text"
              data-ohw-key="testimonials-subheading"
              data-ohw-max-length="160"
            >
              <OhwSlot k="testimonials-subheading">
                {content.subheading}
              </OhwSlot>
            </p>
          )}
        </div>

        <div className="testimonials-grid__grid">
          {(
            await ohwItems(sectionId, "testimonials-item", content.items, 0)
          ).map(({ item: item, i }) => (
            <div key={i} className="testimonials-grid__card">
              <p
                className="testimonials-grid__quote"
                data-ohw-editable="text"
                data-ohw-key={`testimonials-item-${i}-quote`}
              >
                <OhwSlot k={`testimonials-item-${i}-quote`}>
                  &ldquo;{item.quote}&rdquo;
                </OhwSlot>
              </p>
              <div className="testimonials-grid__author">
                {item.photoUrl ? (
                  <OhwImage
                    ohwKey={`testimonials-item-${i}-photo`}
                    src={item.photoUrl}
                    alt=""
                    width={36}
                    height={36}
                    className="testimonials-grid__photo"
                    data-ohw-editable="image"
                    data-ohw-key={`testimonials-item-${i}-photo`}
                  />
                ) : (
                  <OhwBg
                    ohwKey={`testimonials-item-${i}-photo`}
                    src=""
                    className="testimonials-grid__avatar"
                    data-ohw-editable="bg-image"
                    data-ohw-key={`testimonials-item-${i}-photo`}
                  >
                    {getInitials(item.author)}
                  </OhwBg>
                )}
                <div>
                  <div
                    className="testimonials-grid__name"
                    data-ohw-editable="plain"
                    data-ohw-key={`testimonials-item-${i}-author`}
                  >
                    <OhwSlot k={`testimonials-item-${i}-author`}>
                      {item.author}
                    </OhwSlot>
                  </div>
                  {item.role && (
                    <div
                      className="testimonials-grid__role"
                      data-ohw-editable="plain"
                      data-ohw-key={`testimonials-item-${i}-role`}
                    >
                      <OhwSlot k={`testimonials-item-${i}-role`}>
                        {item.role}
                      </OhwSlot>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
