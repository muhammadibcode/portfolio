import type { MetadataRoute } from 'next'

// Required so this route is emitted as a static file by output: 'export'.
export const dynamic = 'force-static'

const SITE_URL = 'https://muhammadib.com'

// Indexable routes only. /projects/ai-matchmaker is deliberately omitted: it
// carries a noindex directive, so listing it here would be contradictory.
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/projects/shroomy', '/projects/bumble'].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }))
}
