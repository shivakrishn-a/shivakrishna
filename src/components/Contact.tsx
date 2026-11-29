import resumePdf from '../assets/Shiva_Krishna.pdf'
import './Contact.css'

function Contact() {
  return (
    <section
      className="contact-section page-container"
      id="contact"
      aria-labelledby="contact-title"
    >
      <svg
        className="contact-linework"
        viewBox="0 0 1440 620"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.15">
          <path d="M0 82h88a34 34 0 0 1 34 34v54" />
          <circle cx="122" cy="170" r="5" />
          <path d="M0 512h66a66 66 0 0 0 66-66v-44h48" />
          <circle cx="180" cy="402" r="5" />
          <path d="M1440 80h-70a46 46 0 0 0-46 46v42h-44" />
          <circle cx="1280" cy="168" r="5" />
          <path d="M1440 520h-92a40 40 0 0 1-40-40v-62a48 48 0 0 0-48-48h-26" />
          <circle cx="1260" cy="418" r="5" />
        </g>
        <g
          fill="none"
          stroke="var(--color-espresso)"
          strokeWidth="1.15"
          opacity="0.75"
        >
          <path d="M18 232a42 42 0 0 1 42-42" />
          <path d="M1422 250a42 42 0 0 0-42-42" />
        </g>
      </svg>

      <div className="contact-content">
        <h2 className="contact-title" id="contact-title">
          Let&apos;s connect.
        </h2>
        <p className="contact-introduction">
          Open to meaningful engineering conversations and professional
          opportunities.
        </p>

        <ul className="contact-links" aria-label="Contact links">
          <li>
            <a
              className="contact-link"
              href="mailto:bandewarshivakrishna@gmail.com"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4 6.5h16v11H4z" />
                <path d="m4.5 7 7.5 6 7.5-6" />
              </svg>
              <span>bandewarshivakrishna@gmail.com</span>
            </a>
          </li>
          <li>
            <a
              className="contact-link"
              href="https://linkedin.com/in/shivakrishnab"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4.5 8h15v11h-15z" />
                <path d="M9 8V5.5h6V8M4.5 12h15M10 12v2.5h4V12" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </li>
          <li>
            <a
              className="contact-link"
              href="https://github.com/shivakrishn-a"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m8 6-5 6 5 6M16 6l5 6-5 6M14 4l-4 16" />
              </svg>
              <span>GitHub</span>
            </a>
          </li>
        </ul>

        <a
          className="contact-resume-button"
          href={resumePdf}
          download="Shiva_Krishna_Resume.pdf"
        >
          Download Resume
        </a>
      </div>
    </section>
  )
}

export default Contact
