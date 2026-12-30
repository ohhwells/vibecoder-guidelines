"use client";

import { useOhwLogo } from "@ohhwells/bridge";
import type { LogoConfig } from "@/types/content";
import { PLACEHOLDER_BUSINESS_NAME } from "@/types/content";

export function resolveLogoWordmark(logo: LogoConfig): {
  text: string;
  isPlaceholder: boolean;
} {
  const trimmed = logo.text?.trim() ?? "";
  if (!trimmed) {
    return { text: PLACEHOLDER_BUSINESS_NAME, isPlaceholder: true };
  }
  return {
    text: trimmed,
    isPlaceholder:
      logo.isPlaceholder === true || trimmed === PLACEHOLDER_BUSINESS_NAME,
  };
}

/** The published logo (wordmark, uploaded image, placeholder state) over the template's own. */
export function usePublishedLogo(logo: LogoConfig) {
  const wordmark = resolveLogoWordmark(logo);
  return useOhwLogo({
    text: wordmark.text,
    image: logo.image,
    isPlaceholder: wordmark.isPlaceholder,
  });
}

type WordmarkProps = {
  logo: LogoConfig;
  height?: number;
  /** Editor key prefix: nav uses `nav-logo-*`, footer uses `footer-logo*`. */
  variant?: "nav" | "footer";
  className?: string;
};

/**
 * Site logo mark.
 *
 * The published logo is server-rendered; the bridge re-applies the same values after hydration
 * (`nav-logo-image` / `footer-logo`). Visibility is CSS-driven via `:has(img[src])` so React
 * re-renders don't wipe the bridge's show-image / hide-wordmark state.
 */
export function Wordmark({
  logo,
  height = 28,
  variant = "nav",
  className,
}: WordmarkProps) {
  const published = usePublishedLogo(logo);
  const imageKey = variant === "nav" ? "nav-logo-image" : "footer-logo";
  const textKey = variant === "nav" ? "nav-logo-text" : "footer-logo-text";
  const image = variant === "nav" ? published.navImage : published.footerImage;

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- bridge sets src for uploaded logos */}
      <img
        className={className}
        alt={published.alt}
        data-ohw-editable="image"
        data-ohw-key={imageKey}
        {...(image ? { src: image } : {})}
        style={{
          // Size comes from CSS (globals) + bridge vars on the logo root.
          ["--ohw-logo-default" as string]: `${height}px`,
          width: "auto",
          objectFit: "contain",
        }}
      />
      <span
        className={image ? undefined : className}
        data-ohw-editable="plain"
        data-ohw-key={textKey}
        data-ohw-wordmark=""
        style={{
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        {published.text}
      </span>
    </>
  );
}
