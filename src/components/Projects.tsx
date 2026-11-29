import './Projects.css'

const featuredProject = {
  category: 'AI-Powered Test Automation',
  title: 'Multi-Agent AI Testing Framework',
  overview:
    'An extensible, multi-agent AI-powered testing framework built with Playwright and TypeScript, combining end-to-end web, REST API, and database testing within a unified automation architecture. It integrates specialized Planner, Generator, Executor, and Healer agents to support the testing lifecycle, alongside reusable automation components, data-driven execution, accessibility validation, and comprehensive reporting.',
  technologies: [
    'TypeScript',
    'Playwright Test',
    'Node.js',
    'MySQL',
    'Docker',
    'Faker.js',
    'Axe Core',
    'Allure',
    'Jenkins',
  ],
  repository:
    'https://github.com/shivakrishn-a/scalable-playwright-ts-framework',
}

const supportingProjects = [
  {
    category: 'AI Tooling',
    title: 'AI API Test Generator',
    overview:
      'An AI-powered API testing tool that parses OpenAPI/Swagger specifications to automatically generate and execute API test cases. It combines boundary-value and negative testing with AI-suggested inputs, response-schema validation, intelligent test prioritization and anomaly detection to support more efficient API quality assurance.',
    processLabel: 'API test generation process',
    process: [
      'OpenAPI Specification',
      'Test Generation',
      'Test Execution',
    ],
    processEmphasis: '',
    technologies: [
      'Python',
      'pytest',
      'OpenAPI/Swagger',
      'NLP models',
      'GitHub Actions',
    ],
    repository: 'https://github.com/shivakrishn-a/AI-Agents-MCP',
  },
  {
    category: 'BDD Test Automation',
    title: 'Self-Healing BDD Playwright Framework',
    overview:
      'A TypeScript-based Playwright automation framework that combines Behavior-Driven Development (BDD) using Gherkin syntax with resilient locator and self-healing strategies. It helps tests recover from minor UI and DOM changes without requiring manual script updates, while supporting cross-browser execution, multi-environment testing and CI/CD integration.',
    processLabel: 'BDD test execution process',
    process: ['Gherkin Scenario', 'Playwright', 'Self-Healing'],
    processEmphasis: 'Self-Healing',
    technologies: ['Playwright', 'TypeScript', 'Gherkin', 'GitHub Actions'],
    repository: 'https://github.com/shivakrishn-a/CucumberFramework',
  },
]

function TechnologyChips({ technologies }: { technologies: string[] }) {
  return (
    <ul className="project-technologies" aria-label="Technologies">
      {technologies.map((technology) => (
        <li className="project-technology-chip" key={technology}>
          {technology}
        </li>
      ))}
    </ul>
  )
}

function RepositoryLink({
  href,
  projectTitle,
}: {
  href: string
  projectTitle: string
}) {
  return (
    <a
      className="project-repository-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View repository for ${projectTitle}`}
    >
      View Repository
      <span className="project-repository-arrow" aria-hidden="true">
        →
      </span>
    </a>
  )
}

function AgentDiagram() {
  return (
    <ul className="project-agent-nodes" aria-label="Specialized AI agents">
      {['Planner', 'Generator', 'Executor', 'Healer'].map((agent) => (
        <li className="project-agent-node" key={agent}>
          <span className="project-agent-symbol" aria-hidden="true" />
          <span>{agent}</span>
        </li>
      ))}
    </ul>
  )
}

function ProcessDiagram({
  label,
  steps,
  emphasizedStep,
}: {
  label: string
  steps: string[]
  emphasizedStep: string
}) {
  return (
    <ol className="project-process" aria-label={label}>
      {steps.map((step, index) => (
        <li
          className={
            step === emphasizedStep
              ? 'project-process-step project-process-step-emphasis'
              : 'project-process-step'
          }
          key={step}
        >
          <span className="project-process-node">{step}</span>
          {index < steps.length - 1 && (
            <span className="project-process-connector" aria-hidden="true" />
          )}
        </li>
      ))}
    </ol>
  )
}

function Projects() {
  return (
    <section
      className="projects-section page-container"
      id="projects"
      aria-labelledby="projects-title"
    >
      <header className="projects-header">
        <h2 className="projects-title" id="projects-title">
          Engineering Case Studies
        </h2>
        <p className="projects-introduction">
          Engineering beyond test scripts. A selection of tools and frameworks
          exploring automation architecture, AI-assisted testing and reliable
          quality engineering.
        </p>
      </header>

      <div className="projects-grid">
        <article className="project-card project-card-featured">
          <div className="project-featured-top">
            <div className="project-copy">
              <p className="project-category">{featuredProject.category}</p>
              <h3 className="project-title project-title-featured">
                {featuredProject.title}
              </h3>
              <p className="project-overview">{featuredProject.overview}</p>
            </div>

            <div className="project-agent-panel">
              <AgentDiagram />
            </div>
          </div>

          <div className="project-featured-meta">
            <div>
              <h4 className="project-subheading">Technologies</h4>
              <TechnologyChips technologies={featuredProject.technologies} />
            </div>
            <RepositoryLink
              href={featuredProject.repository}
              projectTitle={featuredProject.title}
            />
          </div>
        </article>

        <div className="projects-supporting-grid">
          {supportingProjects.map((project) => (
            <article
              className="project-card project-card-supporting"
              key={project.title}
            >
              <p className="project-category">{project.category}</p>
              <h3 className="project-title">{project.title}</h3>
              <ProcessDiagram
                label={project.processLabel}
                steps={project.process}
                emphasizedStep={project.processEmphasis}
              />
              <p className="project-overview">{project.overview}</p>

              <div className="project-supporting-meta">
                <h4 className="project-subheading">Technologies</h4>
                <TechnologyChips technologies={project.technologies} />
              </div>

              <RepositoryLink
                href={project.repository}
                projectTitle={project.title}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
