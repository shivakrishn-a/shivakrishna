import './Hero.css'

const technologies = [
  'Playwright',
  'TypeScript',
  'API Testing',
  'Page Object Model',
  'MCP',
  'CI/CD',
]

function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <svg
        className="hero-linework"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M66 142v104h120a28 28 0 0 1 28 28v34" />
          <circle cx="214" cy="308" r="5" />
          <path d="M82 628h106a76 76 0 0 0 76-76v-36" />
          <circle cx="264" cy="516" r="5" />
          <path d="M1374 132h-120a32 32 0 0 0-32 32v78h-68" />
          <circle cx="1154" cy="242" r="5" />
          <path d="M1364 626h-108a72 72 0 0 1-72-72v-44h-42" />
          <circle cx="1142" cy="510" r="5" />
        </g>
      </svg>

      <div className="hero-content page-container">
        <h1 className="hero-title" id="hero-title">
          <span>Building Reliable</span>{' '}
          <span>Automation Frameworks</span>{' '}
          <span>for Quality Engineering</span>
        </h1>

        <p className="hero-introduction">
          Experienced Software Development Engineer in Test with 4+ years of
          expertise in UI automation, API testing, framework development and
          CI/CD integration.
        </p>

        <div className="hero-actions">
          <a className="hero-button hero-button-primary" href="#projects">
            View Engineering Work
          </a>
          <a
            className="hero-button hero-button-secondary"
            href="mailto:bandewarshivakrishna@gmail.com"
          >
            Let&apos;s Connect
          </a>
        </div>

        <ul className="hero-technologies" aria-label="Technologies">
          {technologies.map((technology) => (
            <li className="technology-chip" key={technology}>
              {technology}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Hero
