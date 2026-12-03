'use client'

import Link from 'next/link'
import { useState } from 'react'
import Lightbox from '@/components/Lightbox'

export default function CaseStudy() {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null)

  return (
    <main className="page">
      <div className="container">
        <Link href="/" className="back-link">
          ← Back
        </Link>

        <header className="case-header">
          <div className="case-icon">💌</div>
          <h1 className="case-title">Scout</h1>
          <p className="case-subtitle">AI Matchmaker</p>
        </header>

        <div className="case-image">
          <img
            src="/images/scout-landing.webp"
            alt="Scout's landing page on a phone: a photo booth strip of two men, the headline gay community matchmaking in London, and a Join Scout button"
            width={1600}
            height={1080}
            onClick={() => setLightboxSrc('/images/scout-landing.webp')}
          />
          <p className="case-image-caption">Scout landing page</p>
        </div>

        <section className="case-section">
          <p>
            <strong>Problem:</strong> Dating apps hand you an endless feed and leave you to do all the work. The effort sits with the member, and the app has no opinion about who you should actually meet.
          </p>
          <p>
            <strong>Solution:</strong> Scout works like a matchmaker. Members say who they are and what they want, and the system evaluates compatibility across the member base, ranks the strongest candidates, and emails a small number of personalised introductions explaining why the two of them might work. Each email links through to the voting hub, a web page where members say yes or no to each introduction and can update their profile.
          </p>
          <p>
            All screenshots on this page are taken directly from the live product. Check it out{' '}
            <a href="https://helloscout.app" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>here</a>.
          </p>
          <p>
            I built it end to end as a solo founder: product strategy, UX and interface, the matching and ranking system, the AI behind every introduction, its evaluation harness, and growth.
          </p>
        </section>

        <div className="case-image">
          <img
            src="/images/scout-voting-hub.webp"
            alt="Scout's voting hub. A profile card labelled Most compatible, with a written note, a list of the member's criteria it meets, a message from the other man and a Match button. Beside it, a shortlist card, a sheet for sending a message after saying yes, and a match screen."
            width={1363}
            height={1768}
            loading="lazy"
            onClick={() => setLightboxSrc('/images/scout-voting-hub.webp')}
          />
          <p className="case-image-caption">The voting hub: Here users can browse matches, see why they’ve been recommended, and express their interest.</p>
        </div>

        <div className="case-image">
          <img
            src="/images/scout-profile-editor.webp"
            alt="Scout's profile editor. Six photos and a progress bar. A ranked list of what the member wants, split into Most important and Nice to have. A sheet for keeping one item private. A section showing how the matchmaker reads him, with items he has kept private."
            width={1363}
            height={1768}
            loading="lazy"
            onClick={() => setLightboxSrc('/images/scout-profile-editor.webp')}
          />
          <p className="case-image-caption">The profile editor: Here members can express who they are and what they’re looking for in a match, and control what can be shared explicitly.</p>
        </div>

        <section className="case-section">
          <h2>Understanding each member</h2>
          <ul>
            <li>Scout doesn't use fixed profiles. Instead the AI collects data on a user and organises it, and then uses this to determine who to match with whom, and to express the reason for the match.</li>
            <li>I use evals to keep an eye on the quality and accuracy of expressed reasons for a match.</li>
            <li>I also allow users to ask friends to describe them, to improve the quality of the signal Scout has. This also serves as a product growth tool.</li>
            <li>In the profile editor members can read about what the AI has understood and inferred about them. Users can control what the AI can share with others, versus what should only privately be factored in when determining who to match them with. This way users can share personal details that are important for matchmaking, without worrying about these being made explicit to their matches.</li>
          </ul>
        </section>

        <div className="case-image">
          <img
            src="/images/scout-standards-calculator.webp"
            alt="The standards calculator. A form of preference sliders. A result showing that 5.0% of gay men in London meet the chosen standards, with the cost of each requirement. A Manchester result with a waitlist form."
            width={1363}
            height={1757}
            loading="lazy"
            onClick={() => setLightboxSrc('/images/scout-standards-calculator.webp')}
          />
          <p className="case-image-caption">The standards calculator: a shareable result that feeds the core product</p>
        </div>

        <section className="case-section">
          <h2>Product-led growth</h2>
          <ul>
            <li>I built a standards calculator: members pick what they are looking for and it works out what share of the dating pool actually meets it.</li>
            <li>The result is personal and worth sharing, which turns it into an acquisition loop.</li>
            <li>It also argues for the product. A small number is a good reason to let something else do the searching for you.</li>
          </ul>
        </section>

        <section className="case-section">
          <h2>Outcome</h2>
          <ul>
            <li>1,800 active users</li>
            <li>80% W4 retention</li>
            <li>10× the industry benchmark for matches per vote</li>
            <li>AI-generated match reasoning improved from 35% to 70% passing quality checks</li>
          </ul>
        </section>

        <footer className="footer">
          <Link href="/">← Back to all projects</Link>
          <Link href="/projects/shroomy">Next: Shroomy →</Link>
        </footer>
      </div>

      <Lightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
    </main>
  )
}
