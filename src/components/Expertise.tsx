import './Expertise.css'

const skillGroups = [
  {
    title: 'Automation Engineering',
    skills: [
      'Playwright',
      'Cucumber BDD',
      'Page Object Model',
      'Data-Driven Testing',
      'Framework Development',
      'Parallel Execution',
    ],
  },
  {
    title: 'API & Database Testing',
    skills: [
      'RESTful APIs',
      'Playwright API Testing',
      'Postman',
      'Swagger',
      'SOAP UI',
      //'Request/Response Validation',
      //'SQL',
      'MySQL',
      //'Oracle',
    ],
  },
  {
    title: 'Programming & Delivery',
    skills: ['TypeScript', 'JavaScript', 'Jenkins', 'Git', 'GitHub', 'Bitbucket'],
  },
  {
    title: 'Quality Engineering Practices',
    skills: [
      'Functional Testing',
      'Integration Testing',
      //'System Testing',
      'Regression Testing',
      //'Manual Testing',
      //'Automation Testing',
      //'Agile Scrum',
      //'SDLC',
      'STLC',
      'Defect Lifecycle Management',
    ],
  },
]

function Expertise() {
  return (
    <section
      className="expertise-section page-container"
      id="skills"
      aria-labelledby="expertise-title"
    >
      <header className="expertise-header">
        <h2 className="expertise-title" id="expertise-title">
          Technical Expertise
        </h2>
        <p className="expertise-introduction">
          Core technologies, automation capabilities and quality engineering
          practices I work with.
        </p>
      </header>

      <div className="expertise-grid">
        {skillGroups.map(({ title, skills }) => (
          <article className="expertise-card" key={title}>
            <h3 className="expertise-group-title">{title}</h3>
            <ul className="expertise-skills" aria-label={title}>
              {skills.map((skill) => (
                <li className="expertise-chip" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Expertise
