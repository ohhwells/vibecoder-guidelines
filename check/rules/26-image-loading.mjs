import {attrValue} from '../lib/scan.mjs'

export const rule = 26
export const title = 'Only the first screen loads eagerly: a plain <img> outside the hero needs loading="lazy"'

// The hero, the navbar and the logo are on the first screen; everything else waits for scroll.
// The bridge keeps a lazy image lazy when it swaps in the owner's photo (OHH-1148), so this
// attribute is what decides whether a published page fetches every photo before it shows.
const FIRST_SCREEN_FILE = /(hero|nav|header|logo|wordmark)[^/]*$|\/(Hero|Navbar|Header)[^/]*\/|\/app\/layout\.tsx$/i

export function check(ctx, report) {
  for (const file of ctx.tsxFiles) {
    if (FIRST_SCREEN_FILE.test(file)) continue
    for (const tag of ctx.tagsFor(file)) {
      if (tag.name !== 'img') continue
      // A spread may carry `loading` itself.
      if (tag.attrs.includes('{...')) continue
      if (attrValue(tag.attrs, 'loading') === null) {
        report('warn', 'plain <img> below the hero with no `loading="lazy"`: it loads before the page shows', file, tag.line)
      }
    }
  }
}
