import * as path from 'node:path'

/**
 * Forward-slash paths on every OS. The rules match on `components/layout/` and `/page.tsx`, so
 * Windows separators would silently change what they find. On POSIX these are plain node:path.
 */
export const toPosix = (p) => (path.sep === '/' ? p : p.split(path.sep).join('/'))
export const join = (...parts) => toPosix(path.join(...parts))
export const relative = (from, to) => toPosix(path.relative(from, to))
export const dirname = (p) => toPosix(path.dirname(p))
export const {basename} = path
export const sep = '/'
