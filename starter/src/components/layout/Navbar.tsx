"use client";

import { useState, useEffect } from "react";
import {
  OhwLink,
  OhwSlot,
  useOhwNavItems,
  useServerSlot,
} from "@ohhwells/bridge";
import type { NavItem, LogoConfig } from "@/types/content";
import { Wordmark, usePublishedLogo } from "@/components/layout/Wordmark";
import { MobileMenu } from "./MobileMenu";
import { NavDropdownTemplate } from "./NavDropdownTemplate";
import { NavCartButton } from "@ohhwells/bridge";

interface NavbarProps {
  items: NavItem[];
  logo: LogoConfig;
  ctaButton?: { label: string; href: string };
}

export function Navbar({ items, logo, ctaButton }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // The AI backend's navbar styling (mobile drawer background/text colour, OHH-790) only
  // special-cases target.sectionId === "navbar" — the drawer has to report itself under that
  // exact id, not a distinct one. But bridge's selection-outline tracking resolves an id to a
  // rect by re-querying the DOM for `[data-ohw-instance="navbar"]` and just takes the first
  // match in document order — so if both the header and the drawer carried that id at once, the
  // outline would permanently pin to the header (first in the DOM) no matter which one was
  // actually selected. Below, exactly one of the two ever carries the "navbar" id at a time — the
  // header while the drawer is closed, the drawer while it's open — so the id stays shared (AI
  // routing keeps working) while the DOM query used for the outline's rect stays unambiguous.
  useEffect(() => {
    window.dispatchEvent(new Event("resize"));
  }, [mobileOpen]);

  // Published order, nesting, added and deleted items (OHH-1024); template items in the editor.
  const navItems = useOhwNavItems(items);
  const published = usePublishedLogo(logo);
  const logoHref = useServerSlot("nav-logo-href", "/");

  return (
    <header
      className="navbar"
      data-ohw-nav-root=""
      data-ohw-section={mobileOpen ? undefined : "navbar"}
      data-ohw-instance={mobileOpen ? undefined : "navbar"}
      data-ohw-section-label="Navigation"
    >
      <div className="navbar__inner">
        <a
          href={logoHref}
          className="navbar__logo"
          data-ohw-role="logo"
          data-ohw-href-key="nav-logo-href"
          {...(published.isPlaceholder ? { "data-ohw-placeholder": "" } : {})}
        >
          <Wordmark logo={logo} variant="nav" height={28} />
        </a>

        <nav
          className="navbar__nav"
          data-ohw-nav-container=""
          data-ohw-nav-open="click"
        >
          <NavDropdownTemplate
            groupClassName="navbar__group"
            linkClassName="navbar__link"
            dropdownClassName="navbar__dropdown"
            childLinkClassName="navbar__dropdown-link"
          />

          {navItems.map((item) => (
            <div
              key={`nav-group-${item.index}`}
              className="navbar__group"
              data-ohw-nav-group=""
              data-ohw-nav-open="click"
            >
              <OhwLink
                href={item.href}
                ohwHrefKey={item.hrefKey}
                data-ohw-href-key={item.hrefKey}
                className="navbar__link"
              >
                <span data-ohw-editable="text" data-ohw-key={item.labelKey}>
                  <OhwSlot k={item.labelKey}>{item.label}</OhwSlot>
                </span>
                <span
                  className="navbar__caret"
                  data-ohw-nav-caret=""
                  aria-hidden="true"
                />
              </OhwLink>
              <div className="navbar__dropdown" data-ohw-nav-children="">
                {item.children.map((child) => (
                  <OhwLink
                    key={`nav-child-${child.index}`}
                    href={child.href}
                    ohwHrefKey={child.hrefKey}
                    data-ohw-href-key={child.hrefKey}
                    className="navbar__dropdown-link"
                  >
                    <span
                      data-ohw-editable="text"
                      data-ohw-key={child.labelKey}
                    >
                      <OhwSlot k={child.labelKey}>{child.label}</OhwSlot>
                    </span>
                  </OhwLink>
                ))}
              </div>
            </div>
          ))}

          <NavCartButton className="navbar__cart navbar__cart--desktop" />
          {ctaButton && (
            <OhwLink
              href={ctaButton.href}
              ohwHrefKey="nav-cta-href"
              data-ohw-href-key="nav-cta-href"
              data-ohw-role="navbar-button"
              data-ohw-drag-disabled="true"
              className="navbar__cta btn--primary"
            >
              <span data-ohw-editable="text" data-ohw-key="nav-cta-label">
                <OhwSlot k="nav-cta-label">{ctaButton.label}</OhwSlot>
              </span>
            </OhwLink>
          )}
        </nav>

        <NavCartButton className="navbar__cart navbar__cart--mobile" />
        <button
          className="navbar__hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <MobileMenu
        items={items}
        ctaButton={ctaButton}
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </header>
  );
}
