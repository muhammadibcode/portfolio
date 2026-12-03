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
          <p className="case-image-caption">Users see the reasoning for why a match has been recommended, and make decisions on them, in the voting hub.</p>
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
          <p className="case-image-caption">Members rank what matters, and can see and control what the matchmaker has learned about them.</p>
        </div>

        <section className="case-section">
          <h2>Rich inputs, not swipes</h2>
          <ul>
            <li>Members describe themselves and who they are looking for in their own words, by typing or in a short chat that asks follow-up questions.</li>
            <li>They rank what they want in a partner. The top three count most when Scout chooses who to introduce, and nothing is a hard filter.</li>
            <li>Friends can describe a member too — signal people rarely write about themselves. The member reads it first and decides whether it is used.</li>
            <li>None of this is shown as a profile to browse. The matchmaker uses it to judge compatibility and to write each introduction. Other members see photos, name, age and job, plus that written introduction.</li>
            <li>Members can read how the matchmaker understands them, correct it, and keep any detail private or remove it. A private detail still informs matching but is never mentioned to anyone else.</li>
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
            <li>The email is the user's weekly entry point into the voting hub.</li>
          </ul>
        </section>

        <section className="case-section">
          <h2>Making AI quality measurable</h2>
          <ul>
            <li>Every introduction comes with a written reason, and an AI writes it. That reasoning is the product: if it is vague or gets a fact wrong, the introduction does not land.</li>
            <li>So I built a way to measure it. Automatic checks catch problems with wording, length and banned content. A second AI model, separate from the one that wrote the reasoning, checks each claim against what the two members actually said. A further check rates whether it gives the reader a real reason to be interested.</li>
            <li>Reasoning I disagree with becomes a test case, and every change to the AI is run against the same set of real introductions before it ships. Quality is now a number I can track and improve: the share passing quality checks rose from 35% to 70%.</li>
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
