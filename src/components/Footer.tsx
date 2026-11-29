import './Footer.css'

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <footer className="site-footer">
      <div className="footer-inner page-container">
        <div className="footer-meta-top" aria-label="Portfolio details">
          <span>SDET · QUALITY ENGINEERING</span>
          <span>INDIA</span>
        </div>

        <h2 className="footer-statement">
          Building quality,
          <br />
          <span>one test at a time.</span>
        </h2>

        <div className="footer-identity">
          <a className="footer-wordmark" href="#top" aria-label="SK home">
            SK.
          </a>

          <nav className="footer-actions" aria-label="Social profiles and page navigation">
            <a
              className="footer-icon-link"
              href="https://github.com/shivakrishn-a"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  fill="currentColor"
                  d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.69 2.2 3.48 1.6.1-.73.39-1.23.7-1.51-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.24-5.09 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
                />
              </svg>
            </a>
            <a
              className="footer-icon-link"
              href="https://linkedin.com/in/shivakrishnab"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  fill="currentColor"
                  d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.44c.98 0 1.79-.77 1.79-1.72V1.72C24 .77 23.19 0 22.22 0Z"
                />
              </svg>
            </a>
            <button
              className="footer-icon-link footer-back-to-top"
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M12 19V5M6 11l6-6 6 6" />
              </svg>
            </button>
          </nav>
        </div>

        <div className="footer-meta-bottom">
          <p>© 2026 Shiva Krishna</p>
          <p>Designed &amp; built with React + TypeScript</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
