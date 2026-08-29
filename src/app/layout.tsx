import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://muhammadib.com'),
  title: {
    default: 'Muhammad\'s Portfolio',
    template: '%s — Muhammad Bhatti',
  },
  description: 'I design and build consumer products. 9+ years experience building consumer apps at startups and high-growth companies.',
  // Site-wide default. Individual routes may override this (see
  // src/app/projects/ai-matchmaker/page.tsx).
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
