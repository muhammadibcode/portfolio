import Link from 'next/link'

export default function Home() {
  return (
    <main className="page">
      <div className="container">
        {/* Header */}
        <h1 className="name">Muhammad Bhatti</h1>
        
        <p className="intro">
          I design and build consumer products.
        </p>
        
        <p className="intro">
  I'm currently a staff product manager on new ventures at{' '}
  <strong>Depop</strong>, and building an <strong>AI Matchmaker</strong> as a solo founder. Before that I founded <strong>Shroomy</strong> and led the core experience product team at <strong>Bumble</strong>
</p>
        {/* Experience */}
        <h2 className="section-title">Experience</h2>
        <div className="experience-list">
          <div className="experience-item">
            <div>
              <a href="https://depop.com" target="_blank" rel="noopener noreferrer">Depop</a>
              <span className="experience-role"> — Staff Product Manager, New Ventures</span>
            </div>
            <div className="experience-dates">Mar 2026 – Present</div>
          </div>

          <div className="experience-item">
            <div>
              <Link href="/projects/ai-matchmaker">AI Matchmaker</Link>
              <span className="experience-role"> — Solo Founder</span>
            </div>
            <div className="experience-dates">Dec 2025 – Present</div>
          </div>

          <div className="experience-item">
            <div>
              <a href="https://shroomyapp.com/" target="_blank" rel="noopener noreferrer">Shroomy</a>
              <span className="experience-role"> — Solo Founder</span>
            </div>
            <div className="experience-dates">Oct 2024 – May 2026</div>
          </div>
          
          <div className="experience-item">
            <div>
              <a href="https://bumble.com" target="_blank" rel="noopener noreferrer">Bumble</a>
              <span className="experience-role"> — Senior Product Manager, Core Experience</span>
            </div>
            <div className="experience-dates">Oct 2019 – Apr 2024</div>
          </div>
          
          <div className="experience-item">
            <div>
              <a href="https://barclays.com" target="_blank" rel="noopener noreferrer">Barclays</a>
              <span className="experience-role"> — Product Manager (Ads) / Strategy Analyst</span>
            </div>
            <div className="experience-dates">Aug 2016 – Sep 2019</div>
          </div>
        </div>

        {/* Projects */}
        <h2 className="section-title">Projects</h2>
        <div className="project-grid">
          <Link href="/projects/ai-matchmaker" className="project-card">
            <div className="project-image-wrapper">
              <svg className="project-mark" viewBox="0 0 360 220" aria-hidden="true">
                <line x1="110" y1="85" x2="250" y2="135" />
                <g className="project-mark-pool">
                  <circle cx="40" cy="35" r="5" />
                  <circle cx="110" cy="35" r="5" />
                  <circle cx="180" cy="35" r="5" />
                  <circle cx="250" cy="35" r="5" />
                  <circle cx="320" cy="35" r="5" />
                  <circle cx="40" cy="85" r="5" />
                  <circle cx="180" cy="85" r="5" />
                  <circle cx="250" cy="85" r="5" />
                  <circle cx="320" cy="85" r="5" />
                  <circle cx="40" cy="135" r="5" />
                  <circle cx="110" cy="135" r="5" />
                  <circle cx="180" cy="135" r="5" />
                  <circle cx="320" cy="135" r="5" />
                  <circle cx="40" cy="185" r="5" />
                  <circle cx="110" cy="185" r="5" />
                  <circle cx="180" cy="185" r="5" />
                  <circle cx="250" cy="185" r="5" />
                  <circle cx="320" cy="185" r="5" />
                </g>
                <circle className="project-mark-node" cx="110" cy="85" r="11" />
                <circle className="project-mark-node" cx="250" cy="135" r="11" />
              </svg>
            </div>
            <h3 className="project-title">AI Matchmaker</h3>
            <p className="project-meta">Solo Founder · Live</p>
          </Link>

          <Link href="/projects/shroomy" className="project-card">
            <div className="project-image-wrapper">
              <img 
                src="/images/shroomy-hero.png" 
                alt="Shroomy app screens showing weekly plan and chat interface"
              />
            </div>
            <h3 className="project-title">Shroomy</h3>
            <p className="project-meta">AI Anxiety Companion · Live on iOS & Android</p>
          </Link>

          <Link href="/projects/bumble" className="project-card">
            <div className="project-image-wrapper">
              <img 
                src="/images/bumble-hero.png" 
                alt="Bumble profile and matching interface"
              />
            </div>
            <h3 className="project-title">Bumble</h3>
            <p className="project-meta">Core Experience</p>
          </Link>
        </div>

        {/* Footer */}
        <footer className="footer">
          <a href="mailto:muhammad.i.b@outlook.com">muhammad.i.b@outlook.com</a>
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/muhammad-bhatti-029a37a1/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </footer>
      </div>
    </main>
  )
}
