"use client";

import { useMemo } from "react";
import {
  OhwLink,
  OhwSlot,
  SOCIAL_ICON_PLACEHOLDER_ATTR,
  SOCIAL_PLACEHOLDER_ICON,
  socialItemStyle,
  socialsRowAttrs,
  useOhwFooterColumns,
  useOhwSocials,
  useServerContentMap,
  useServerSlot,
  type OhwSocialItem,
  type OhwSocialsDisplay,
} from "@ohhwells/bridge";
import { Container } from "@/components/layout/Container";
import { Wordmark, usePublishedLogo } from "@/components/layout/Wordmark";
import type { LogoConfig } from "@/types/content";
import type { FooterMinimalContent } from "./FooterMinimal.types";
import "./FooterMinimal.styles.css";

interface FooterMinimalProps {
  content: FooterMinimalContent;
  /** Site-wide logo identity — footer mirrors header (OHH-534). */
  logo?: LogoConfig;
}

const NO_LOGO: LogoConfig = { text: "", isPlaceholder: true };
const NO_SOCIALS: never[] = [];

export function FooterMinimal({ content, logo }: FooterMinimalProps) {
  const logoConfig = logo ?? NO_LOGO;
  const published = usePublishedLogo(logoConfig);
  const logoHref = useServerSlot("footer-logo-href", "/");
  const map = useServerContentMap();

  const templateColumns = useMemo(
    () => [{ heading: content.linksHeading, links: content.links }],
    [content.linksHeading, content.links],
  );
  // Published link order, added/deleted links and columns (OHH-1024); the template's in the editor.
  const columns = useOhwFooterColumns(templateColumns);
  const hasLinks = columns.some((column) => column.links.length > 0);
  // Published socials order, added/deleted items and icon/words display (OHH-1024).
  const socials = useOhwSocials("footer-social", content.socials ?? NO_SOCIALS);

  return (
    <footer
      className="footer-minimal"
      data-ohw-section="footer"
      data-ohw-section-label="Footer"
    >
      <Container>
        <div className="footer-minimal__inner">
          <a
            href={logoHref}
            className="footer-minimal__logo"
            data-ohw-role="logo"
            data-ohw-href-key="footer-logo-href"
            {...(published.isPlaceholder ? { "data-ohw-placeholder": "" } : {})}
          >
            <Wordmark
              logo={logoConfig}
              variant="footer"
              height={24}
              className="footer-minimal__logo-img"
            />
          </a>

          {content.tagline || map["footer-tagline"] ? (
            <p
              className="footer-minimal__tagline"
              data-ohw-editable="plain"
              data-ohw-key="footer-tagline"
            >
              <OhwSlot k="footer-tagline">{content.tagline}</OhwSlot>
            </p>
          ) : null}

          {hasLinks && (
            <nav data-ohw-footer-links="">
              {columns.map((column) => (
                <div
                  key={column.col}
                  className="footer-minimal__nav"
                  data-ohw-footer-col={String(column.col)}
                >
                  {column.heading !== null ? (
                    <p
                      className="footer-minimal__heading"
                      data-ohw-editable="text"
                      data-ohw-key={column.headingKey}
                      // The template's own column shows no heading; one the editor added does.
                      style={
                        column.col === 0 || column.headingHidden
                          ? { display: "none" }
                          : undefined
                      }
                    >
                      <OhwSlot k={column.headingKey}>{column.heading}</OhwSlot>
                    </p>
                  ) : null}
                  {column.links.map((link) => (
                    <OhwLink
                      key={link.hrefKey}
                      href={link.href || "/"}
                      ohwHrefKey={link.hrefKey}
                      data-ohw-href-key={link.hrefKey}
                      className="footer-minimal__link"
                    >
                      <span
                        data-ohw-editable="text"
                        data-ohw-key={link.labelKey}
                      >
                        <OhwSlot k={link.labelKey}>{link.label}</OhwSlot>
                      </span>
                    </OhwLink>
                  ))}
                </div>
              ))}
            </nav>
          )}

          {socials.items.length > 0 ? (
            <div
              className="footer-minimal__socials"
              data-ohw-socials-row=""
              {...socialsRowAttrs(socials.display)}
            >
              {socials.items.map((social) => (
                <SocialLink
                  key={social.keyBase}
                  social={social}
                  display={socials.display}
                />
              ))}
            </div>
          ) : null}

          <p
            className="footer-minimal__copyright"
            data-ohw-editable="plain"
            data-ohw-key="footer-copyright"
          >
            <OhwSlot k="footer-copyright">{content.copyrightText}</OhwSlot>
          </p>
        </div>
      </Container>
    </footer>
  );
}

function SocialLink({
  social,
  display,
}: {
  social: OhwSocialItem;
  display: OhwSocialsDisplay | null;
}) {
  const href = useServerSlot(social.hrefKey, social.url);
  const showIcon = display?.icon === true;
  return (
    <a
      href={href}
      aria-label={social.platform || undefined}
      data-ohw-href-key={social.hrefKey}
      className="footer-minimal__social"
      style={socialItemStyle(display, showIcon)}
    >
      {showIcon && (
        <span
          data-ohw-key={social.keyBase}
          data-ohw-editable="icon"
          style={{ display: "inline-flex" }}
          {...(social.glyph ? {} : { [SOCIAL_ICON_PLACEHOLDER_ATTR]: "" })}
          dangerouslySetInnerHTML={{
            __html: social.glyph ?? SOCIAL_PLACEHOLDER_ICON,
          }}
        />
      )}
      <span
        data-ohw-editable="plain"
        data-ohw-key={social.labelKey}
        style={display?.text ? undefined : { display: "none" }}
      >
        <OhwSlot k={social.labelKey}>{social.platform}</OhwSlot>
      </span>
    </a>
  );
}
