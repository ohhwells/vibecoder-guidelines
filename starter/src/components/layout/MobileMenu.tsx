"use client";

import { OhwLink, OhwSlot, useOhwNavItems } from "@ohhwells/bridge";
import type { NavItem } from "@/types/content";
import { NavDropdownTemplate } from "./NavDropdownTemplate";

interface MobileMenuProps {
  items: NavItem[];
  ctaButton?: { label: string; href: string };
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({
  items,
  ctaButton,
  open,
  onClose,
}: MobileMenuProps) {
  const navItems = useOhwNavItems(items);

  return (
    <div
      className="mobile-menu"
      hidden={!open}
      data-ohw-nav-drawer=""
      data-ohw-section={open ? "navbar" : undefined}
      data-ohw-instance={open ? "navbar" : undefined}
      data-ohw-section-label="Navigation"
    >
      <NavDropdownTemplate
        groupClassName="mobile-menu__group"
        linkClassName="mobile-menu__link"
        dropdownClassName="mobile-menu__dropdown"
        childLinkClassName="mobile-menu__dropdown-link"
        caretClassName="mobile-menu__caret"
      />
      <nav className="mobile-menu__nav">
        {navItems.map((item) => (
          <div
            key={`mobile-group-${item.index}`}
            className="mobile-menu__group"
            data-ohw-nav-group=""
            data-ohw-nav-open="click"
          >
            <OhwLink
              href={item.href}
              ohwHrefKey={item.hrefKey}
              data-ohw-href-key={item.hrefKey}
              className="mobile-menu__link"
              onClick={onClose}
            >
              <span data-ohw-editable="text" data-ohw-key={item.labelKey}>
                <OhwSlot k={item.labelKey}>{item.label}</OhwSlot>
              </span>
              <span
                className="mobile-menu__caret"
                data-ohw-nav-caret=""
                aria-hidden="true"
              />
            </OhwLink>
            <div className="mobile-menu__dropdown" data-ohw-nav-children="">
              {item.children.map((child) => (
                <OhwLink
                  key={`mobile-child-${child.index}`}
                  href={child.href}
                  ohwHrefKey={child.hrefKey}
                  data-ohw-href-key={child.hrefKey}
                  className="mobile-menu__dropdown-link"
                  onClick={onClose}
                >
                  <span data-ohw-editable="text" data-ohw-key={child.labelKey}>
                    <OhwSlot k={child.labelKey}>{child.label}</OhwSlot>
                  </span>
                </OhwLink>
              ))}
            </div>
          </div>
        ))}
        {ctaButton && (
          <OhwLink
            href={ctaButton.href}
            ohwHrefKey="nav-cta-href"
            data-ohw-href-key="nav-cta-href"
            data-ohw-role="navbar-button"
            data-ohw-drag-disabled="true"
            className="mobile-menu__cta btn--primary"
            onClick={onClose}
          >
            <span data-ohw-editable="text" data-ohw-key="nav-cta-label">
              <OhwSlot k="nav-cta-label">{ctaButton.label}</OhwSlot>
            </span>
          </OhwLink>
        )}
      </nav>
    </div>
  );
}
