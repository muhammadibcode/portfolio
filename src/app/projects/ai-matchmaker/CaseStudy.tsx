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

        <div className="case-image case-image--board">
          <img
            src="/images/scout-voting-hub.webp"
            alt="Scout's voting hub. A profile card labelled Most compatible, with a written note, a list of the member's criteria it meets, a message from the other man and a Match button. Beside it, a shortlist card, a sheet for sending a message after saying yes, and a match screen."
            width={1363}
            height={1768}
            onClick={() => setLightboxSrc('/images/scout-voting-hub.webp')}
          />
          <p className="case-image-caption">The voting hub: one man at a time, each with the reasoning behind him.</p>
          <p className="case-image-caption">The people shown are AI-generated and the profiles are fictional. No real members appear.</p>
        </div>

        <section className="case-section">
          <p>
            <strong>Problem:</strong> Dating apps hand you an endless feed and leave you to do all the work. The effort sits with the member, and the app has no opinion about who you should actually meet.
          </p>
          <p>
            <strong>Solution:</strong> Scout works like a matchmaker. Members say who they are and what they want, and the system evaluates compatibility across the member base, ranks the strongest candidates, and emails a small number of personalised introductions explaining why the two of them might work.
          </p>
          <p>
            I built it end to end as a solo founder: product strategy, UX and interface, the matching and ranking system, the AI behind every introduction, its evaluation harness, and growth.
          </p>
        </section>

        <div className="case-image case-image--board">
          <img
            src="/images/scout-profile-editor.webp"
            alt="Scout's profile editor. Six photos and a progress bar. A ranked list of what the member wants, split into Most important and Nice to have. A sheet for keeping one item private. A section showing how the matchmaker reads him, with items he has kept private."
            width={1363}
            height={1768}
            loading="lazy"
            onClick={() => setLightboxSrc('/images/scout-profile-editor.webp')}
          />
          <p className="case-image-caption">Members rank what matters, and see and control what the matchmaker has learned about them.</p>
        </div>

        <section className="case-section">
          <h2>Rich inputs, not swipes</h2>
          <ul>
            <li>Members write about themselves in their own words: their interests and values, and what they actually want from a relationship.</li>
            <li>A short quiz builds on those answers, and friends can add their own description of a member — signal people rarely write about themselves.</li>
            <li>None of it is shown verbatim. It exists so the system has enough to make a real compatibility judgement instead of ranking on photos and filters.</li>
          </ul>
        </section>

        <div className="case-image case-image--board">
          <img
            src="/images/scout-emails.webp"
            alt="Scout's emails. The weekly email with one introduction, four photos, a written reason and two buttons. Its shortlist of two more men with one button. A reminder email with three photos. A match email with phone numbers and WhatsApp buttons."
            width={1363}
            height={1568}
            loading="lazy"
            onClick={() => setLightboxSrc('/images/scout-emails.webp')}
          />
          <p className="case-image-caption">One introduction a week, with the reasoning and the shortlist behind it</p>
        </div>

        <section className="case-section">
          <h2>AI-powered introductions</h2>
          <ul>
            <li>There is no feed. Once a week Scout decides who a member should meet and sends the introduction by email.</li>
            <li>Each one is written for its recipient: what this person is like, and the specific reason the two of them were put together.</li>
            <li>Members can answer from the email, or in the voting hub: a web page that shows the introduction and the shortlist one card at a time.</li>
            <li>A yes is shown to the other man. A no never is.</li>
            <li>Because every candidate is chosen rather than served up, a far higher share of votes turn into real matches.</li>
          </ul>
        </section>

        <section className="case-section">
          <h2>Making AI quality measurable</h2>
          <ul>
            <li>The reasoning in every introduction is generated, so its quality is the product rather than a feature of it.</li>
            <li>I built an evaluation system to measure it: automated checks for factual and formatting failures, an LLM-as-judge scoring the reasoning against a rubric, and a sampled human review to keep the judge honest.</li>
            <li>Every prompt and model change runs against the same set before it ships, so quality is a number I can move rather than a thing I hope for.</li>
          </ul>
        </section>

        <div className="case-image case-image--board">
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
