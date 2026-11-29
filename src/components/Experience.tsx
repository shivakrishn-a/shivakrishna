import './Experience.css'

const experiences = [
  {
    company: 'One Core Technologies',
    role: 'Automation Test Engineer',
    start: { label: 'Feb 2025', dateTime: '2025-02' },
    end: 'Present',
    location: 'Remote, India',
    description:
      'Focused on strengthening automation coverage and improving regression efficiency across critical business workflows. Increased automated test coverage by 40% and reduced regression execution time by 60% through framework enhancements and parallel execution strategies. Also contributed to API and backend validation, SQL-based data verification, and Jenkins CI/CD integration while collaborating with development and QA teams in an Agile environment.',
    technologies: ['Playwright', 'TypeScript', 'Postman', 'SQL', 'Git', 'Jenkins'],
  },
  {
    company: 'Salzer Technologies',
    role: 'Automation Engineer',
    start: { label: 'Jul 2024', dateTime: '2024-07' },
    end: { label: 'Jan 2025', dateTime: '2025-01' },
    location: 'Chennai, India',
    description:
      'Contributed to web and API automation by converting 100+ manual test cases into automated tests and identifying, documenting, and validating 100+ critical defects before production releases. Developed reusable automation utilities and modular test components, reducing framework maintenance effort by 30%, while improving database validation and data integrity across business-critical transactions.',
    technologies: ['Playwright', 'TypeScript', 'Postman', 'Git', 'Jenkins'],
  },
  {
    company: 'Medical Guardian',
    role: 'Automation Test Engineer',
    start: { label: 'Aug 2022', dateTime: '2022-08' },
    end: { label: 'Jul 2024', dateTime: '2024-07' },
    location: 'Remote, India',
    description:
      'Worked on functional, regression, and backend validation of critical business workflows, with a focus on improving testing efficiency and release reliability. Automated API verification processes to reduce manual effort by 60%, performed SQL-based database validation to ensure data accuracy, and supported continuous testing through Jenkins job configuration and CI/CD execution workflows.',
    technologies: ['Playwright', 'TypeScript', 'Postman', 'SQL', 'Git', 'Jenkins'],
  },
]

function Experience() {
  return (
    <section
      className="experience-section page-container"
      id="experience"
      aria-labelledby="experience-title"
    >
      <svg
        className="experience-linework"
        viewBox="0 0 1440 1680"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.15">
          <path d="M1440 84h-74a38 38 0 0 0-38 38v82h-32" />
          <circle cx="1296" cy="204" r="5" />
          <path d="M1440 660h-36a54 54 0 0 0-54 54v66h-42" />
          <circle cx="1350" cy="780" r="5" />
          <path d="M1440 1240h-70a44 44 0 0 0-44 44v82h-32" />
          <circle cx="1326" cy="1366" r="5" />
          <path d="M1372 1510v54h-62m62-54h68" />
          <circle cx="1372" cy="1510" r="4" />
        </g>
      </svg>

      <div className="experience-content">
        <h2 className="experience-heading" id="experience-title">
          Professional Experience
        </h2>

        <ol className="experience-list">
          {experiences.map((experience) => (
            <li className="experience-item" key={experience.company}>
              <article className="experience-entry">
                <p className="experience-duration">
                  <time dateTime={experience.start.dateTime}>
                    {experience.start.label}
                  </time>
                  {' – '}
                  {typeof experience.end === 'string' ? (
                    experience.end
                  ) : (
                    <time dateTime={experience.end.dateTime}>
                      {experience.end.label}
                    </time>
                  )}
                </p>

                <div className="experience-details">
                  <h3 className="experience-role">{experience.role}</h3>
                  <p className="experience-company">{experience.company}</p>
                  <p className="experience-location">{experience.location}</p>
                  <p className="experience-description">
                    {experience.description}
                  </p>
                  <ul
                    className="experience-technologies"
                    aria-label="Technologies"
                  >
                    {experience.technologies.map((technology) => (
                      <li className="experience-chip" key={technology}>
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
