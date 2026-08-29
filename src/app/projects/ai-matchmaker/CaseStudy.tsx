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
            src="/images/ai-matchmaker-overview.webp"
            alt="Scout landing page showing a member profile with interested and not for me buttons"
            onClick={() => setLightboxSrc('/images/ai-matchmaker-overview.webp')}
          />
          <p className="case-image-caption">A matchmaking service, not a feed to browse</p>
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

        <div className="metrics-grid metrics-grid--wide">
          <div className="metric">
            <div className="metric-value">800</div>
            <div className="metric-label">Weekly active users</div>
          </div>
          <div className="metric">
            <div className="metric-value">80%</div>
            <div className="metric-label">W4 retention</div>
          </div>
          <div className="metric">
            <div className="metric-value">10×</div>
            <div className="metric-label">Industry benchmark for matches per vote</div>
          </div>
          <div className="metric">
            <div className="metric-value">35% → 70%</div>
            <div className="metric-label">AI match reasoning passing quality checks</div>
          </div>
        </div>

        <div className="case-image">
          <img
            src="/images/profile-editor.webp"
            alt="Profile editor with photos, free-text answers for the matchmaker, and a section for friends to describe you"
            onClick={() => setLightboxSrc('/images/profile-editor.webp')}
          />
          <p className="case-image-caption">Profiles are written for the matchmaker, not for display</p>
        </div>

        <section className="case-section">
          <h2>Rich inputs, not swipes</h2>
          <ul>
            <li>Members write about themselves in their own words: their interests and values, and what they actually want from a relationship.</li>
            <li>A short quiz builds on those answers, and friends can add their own description of a member — signal people rarely write about themselves.</li>
            <li>None of it is shown verbatim. It exists so the system has enough to make a real compatibility judgement instead of ranking on photos and filters.</li>
          </ul>
        </section>

        <div className="case-image">
          <img
            src="/images/match-introduction.webp"
            alt="Weekly introduction email with photos, a written reason the two members were matched, and interested or not for me buttons"
            onClick={() => setLightboxSrc('/images/match-introduction.webp')}
          />
          <p className="case-image-caption">One introduction a week, with the reasoning and the shortlist behind it</p>
        </div>

        <section className="case-section">
          <h2>AI-powered introductions</h2>
          <ul>
            <li>There is no feed. Once a week Scout decides who a member should meet and sends the introduction by email.</li>
            <li>Each one is written for its recipient: what this person is like, and the specific reason the two of them were put together.</li>
            <li>Members reply inside the email, and interest is only revealed when it is mutual.</li>
            <li>Because every candidate is chosen rather than served up, members get roughly 10× the industry benchmark for matches per vote.</li>
          </ul>
        </section>

        <section className="case-section">
          <h2>Making AI quality measurable</h2>
          <ul>
            <li>The reasoning in every introduction is generated, so its quality is the product rather than a feature of it.</li>
            <li>I built an evaluation system to measure it: automated checks for factual and formatting failures, an LLM-as-judge scoring the reasoning against a rubric, and a sampled human review to keep the judge honest.</li>
            <li>Every prompt and model change runs against the same set before it ships. Outputs passing quality checks went from 35% to 70%.</li>
          </ul>
        </section>

        <div className="case-image">
          <img
            src="/images/standards-calculator.webp"
            alt="Standards calculator with preference sliders and a shareable result showing what share of the dating pool matches"
            onClick={() => setLightboxSrc('/images/standards-calculator.webp')}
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

        <footer className="footer">
          <Link href="/">← Back to all projects</Link>
          <Link href="/projects/shroomy">Next: Shroomy →</Link>
        </footer>
      </div>

      <Lightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
    </main>
  )
}
