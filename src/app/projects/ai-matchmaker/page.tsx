import type { Metadata } from 'next'
import CaseStudy from './CaseStudy'

// This case study names the product, so it is deliberately kept out of search.
// Crawlers are still allowed to reach it (see robots.ts) so they can read this
// directive, and it is excluded from sitemap.ts.
export const metadata: Metadata = {
  title: 'AI Matchmaker',
  robots: {
    index: false,
    noimageindex: true,
    googleBot: {
      index: false,
      noimageindex: true,
    },
  },
}

export default function AiMatchmakerProject() {
  return <CaseStudy />
}
