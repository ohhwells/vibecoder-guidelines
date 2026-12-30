import {join} from '../lib/paths.mjs'
import {attrValue, elementInner, scanTags} from '../lib/scan.mjs'

export const rule = 18
export const title = 'Root layout loads the bridge styles and mounts <OhhwellsSiteShell> (or <OhhwellsBridge /> in <Suspense>)'

const NEXT_CONFIGS = ['next.config.mjs', 'next.config.js', 'next.config.ts', 'next.config.cjs']

/** Server-render component → [the prop it reads content by, the attribute the editor writes to]. */
const SLOT_PROPS = {
  OhwLink: ['ohwHrefKey', 'data-ohw-href-key'],
  OhwImage: ['ohwKey', 'data-ohw-key'],
  OhwBg: ['ohwKey', 'data-ohw-key'],
}

const literal = (attrs, name) => {
  const v = attrValue(attrs, name)
  return v && v !== '{expr}' ? v : null
}

export function check(ctx, report) {
  if (!ctx.exists(ctx.layoutPath)) {
    report('error', 'no src/app/layout.tsx', null, null)
    return
  }
  const src = ctx.read(ctx.layoutPath)
  // The styles may also arrive as a synced static <link> (serene-oasis: the JS import's
  // Tailwind v4 CSS conflicts with the app's v3 pipeline) — both deliver the same stylesheet.
  if (!src.includes('@ohhwells/bridge/styles') && !src.includes('ohhwells-bridge.css')) {
    report('error', 'root layout does not load the bridge styles (JS import or synced static link)', ctx.layoutPath, null)
  }

  // The server-rendered shell mounts `<Suspense><OhhwellsBridge /></Suspense>` itself and adds
  // the loader only when the server HTML cannot show the site as published.
  const shell = ctx.tagsFor(ctx.layoutPath).find((t) => t.name === 'OhhwellsSiteShell')
  if (shell) {
    checkShell(ctx, report, src, shell)
    return
  }

  if (!/<Suspense[\s>][\s\S]{0,200}<OhhwellsBridge/.test(src)) {
    report('error', 'root layout mounts neither `<OhhwellsSiteShell>` nor `<OhhwellsBridge />` wrapped in `<Suspense>`', ctx.layoutPath, null)
  }
  if (!src.includes('ohw-loader')) {
    report('warn', 'no `#ohw-loader` first-paint loader — visitors flash template defaults', ctx.layoutPath, null)
  }
}

function checkShell(ctx, report, src, shell) {
  const tags = ctx.tagsFor(ctx.layoutPath)
  const legacy = tags.find((t) => t.name === 'OhhwellsBridge')
  if (legacy) {
    report('error', '`<OhhwellsBridge />` next to `<OhhwellsSiteShell>` mounts the bridge twice — the shell already mounts it', ctx.layoutPath, legacy.line)
  }

  // `@ohhwells/bridge/site` ships as source, so Next has to compile it.
  const config = NEXT_CONFIGS.map((f) => join(ctx.base, f)).find((f) => ctx.exists(f))
  if (!config || !/transpilePackages\s*:\s*\[[^\]]*['"]@ohhwells\/bridge['"]/.test(ctx.read(config))) {
    report('error', 'next.config does not list `@ohhwells/bridge` in `transpilePackages` — `@ohhwells/bridge/site` ships as source', config ?? null, null)
  }

  // After a publish the backend calls this route to drop the site's cached content. A 404 is
  // skipped, so a missing route silently leaves visitors on the old content until the cache expires.
  const route = ['route.ts', 'route.js'].map((f) => join(ctx.base, 'src', 'app', 'api', 'revalidate', f)).find((f) => ctx.exists(f))
  if (!route) {
    report('error', 'no src/app/api/revalidate/route.ts exporting `siteContentRevalidatePost` as POST — published changes stay stale', null, null)
  } else {
    const handler = ctx.read(route)
    if (!handler.includes('siteContentRevalidatePost') || !/\bPOST\b/.test(handler)) {
      report('error', 'src/app/api/revalidate does not export `siteContentRevalidatePost` as POST — published changes stay stale', route, null)
    }
  }

  if (!tags.some((t) => t.name === 'OhwSiteHead')) {
    report('warn', 'no `<OhwSiteHead />` in `<head>` — Custom Code is missing from the server HTML', ctx.layoutPath, null)
  }
  // May be wrapped by the template's own SEO helper.
  if (!ctx.tsLikeFiles.some((f) => ctx.read(f).includes('generateSiteMetadata'))) {
    report('warn', 'no `generateSiteMetadata` call — crawlers see the template\'s title and description', ctx.layoutPath, null)
  }
  if (!/(^|\s)serverRendered(\s|=|$|\/)/.test(shell.attrs)) {
    report('warn', '`<OhhwellsSiteShell>` without `serverRendered` — the loader still covers every first paint', ctx.layoutPath, shell.line)
  }

  // The editor saves under the data-ohw key and the server reads the slot's key. When they
  // differ, the server HTML shows another field's content until the client corrects it.
  for (const file of ctx.tsxFiles) {
    for (const tag of ctx.tagsFor(file)) {
      let read = null
      let written = null
      let what = ''
      const pair = SLOT_PROPS[tag.name]
      if (pair) {
        read = literal(tag.attrs, pair[0])
        written = literal(tag.attrs, pair[1])
        what = `\`<${tag.name} ${pair[0]}="${read}">\` differs from \`${pair[1]}="${written}"\``
      } else if (['text', 'plain'].includes(attrValue(tag.attrs, 'data-ohw-editable'))) {
        written = literal(tag.attrs, 'data-ohw-key')
        if (!written) continue
        const inner = (elementInner(ctx.read(file), tag, {exact: true}) ?? '').trim()
        if (!inner.startsWith('<OhwSlot')) continue
        const slots = scanTags(inner).filter((s) => s.name === 'OhwSlot')
        if (slots.length !== 1) continue
        read = literal(slots[0].attrs, 'k')
        what = `\`<OhwSlot k="${read}">\` differs from \`data-ohw-key="${written}"\``
      }
      if (read && written && read !== written) {
        report('error', `${what} — the server renders another field's content`, file, tag.line)
      }
    }
  }
}
