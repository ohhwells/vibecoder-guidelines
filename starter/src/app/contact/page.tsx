import { OhwSections } from "@ohhwells/bridge";
import { generateSiteMetadata } from "@ohhwells/bridge/site";
import { contactContent } from "@/content/contact";
import { ContactLayouts } from "@/components/sections/Contact";
import { buildMetadata } from "@/lib/seo";

export function generateMetadata() {
  return generateSiteMetadata(
    buildMetadata({
      title: "Contact",
      description: "Let's work together. Tell us about your project.",
      path: "/contact",
    }),
    {
      path: "/contact",
      sections: [{ id: "contact-form", keyPrefix: "contact" }],
    },
  );
}

export default function ContactPage() {
  const Contact = ContactLayouts[contactContent.layout].component;

  return (
    <OhwSections
      sections={[
        {
          id: "contact-form",
          node: (
            <Contact
              sectionId="contact-form"
              content={contactContent.content}
            />
          ),
        },
      ]}
    />
  );
}
