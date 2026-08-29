import type { MetadataRoute } from 'next'

// Required so this route is emitted as a static file by output: 'export'.
export const dynamic = 'force-static'

const SITE_URL = 'https://muhammadib.com'

// Nothing is disallowed. Crawlers must be able to fetch
// /projects/ai-matchmaker in order to see its noindex directive.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
