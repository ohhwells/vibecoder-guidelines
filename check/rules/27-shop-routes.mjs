import { join } from 'node:path'

export const rule = 27
export const title = 'Shop routes: /shop renders ShopPage, /shop/[slug] renders ProductPage'

export function check(ctx, report) {
  // Without these the owner's Shop panel products show nowhere on the live site, and nothing
  // fails to say so. Warn, not error: the routes only compile on a bridge pin that exports them.
  const shop = join(ctx.base, 'src', 'app', 'shop', 'page.tsx')
  if (!ctx.exists(shop)) {
    report('warn', 'no src/app/shop/page.tsx: Shop panel products show nowhere. Copy the starter\'s shop routes (§14)', null, null)
    return
  }
  // A genuinely custom shop (no bridge ShopPage) is allowed by §14; leave it alone.
  if (!/import\s*\{[^}]*\bShopPage\b[^}]*\}\s*from\s*['"]@ohhwells\/bridge['"]/.test(ctx.read(shop))) return

  const product = join(ctx.base, 'src', 'app', 'shop', '[slug]', 'page.tsx')
  if (!ctx.exists(product)) {
    report('warn', 'no src/app/shop/[slug]/page.tsx: product cards on /shop link to a 404. Copy it from the starter', null, null)
  } else if (!ctx.read(product).includes('ProductPage')) {
    report('warn', 'src/app/shop/[slug]/page.tsx does not render `ProductPage` from `@ohhwells/bridge`', ctx.rel(product), null)
  } else if (/\bgenerateStaticParams\b|\bdynamicParams\s*=\s*false\b|\bnotFound\s*\(/.test(ctx.read(product))) {
    // The editor previews products, including the unsaved one at /shop/__new, on this route.
    report('warn', 'src/app/shop/[slug]/page.tsx limits its slugs (generateStaticParams, dynamicParams = false or notFound()): new products and the editor preview 404. ProductPage handles unknown slugs itself (§14)', ctx.rel(product), null)
  }

  // Shoppers reach the cart and checkout only through the nav cart button.
  if (!ctx.tsxFiles.some((file) => ctx.read(file).includes('<NavCartButton'))) {
    report('warn', 'no `<NavCartButton />` in the nav: shoppers can\'t open their cart off the shop pages. Add it before the CTA and next to the hamburger, as the starter does (§14)', null, null)
  }
}
