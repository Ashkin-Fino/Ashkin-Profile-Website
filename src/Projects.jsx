import "./Projects.css";

const projects = [
  {
    number: "01",
    name: "Relay Flow",
    category: "No-code workflow orchestration platform",
    description: "A workflow orchestration platform that enables users to visually build, validate, and publish workflows using connected nodes.",
    highlights: [
      "Designed and developed a visual workflow builder with 5 pre-built node types.",
      "Implemented PostgreSQL-backed execution with background workers, manual and webhook triggers, conditional branching, and durable run tracking.",
      "Built human-in-the-loop approval workflows and execution traces for controlled and observable workflow execution."
    ],
    stack: ["Java", "Python", "Spring Boot", "PostgreSQL", "React.js"],
    href: "https://github.com/Ashkin-Fino/RelayFlow",
    linkLabel: "View source code"
  },
  {
    number: "02",
    name: "MCP File Integration Server",
    category: "AI tools · File automation",
    description: "An MCP server that exposes local filesystem capabilities to AI applications through standardized tools and resources.",
    highlights: [
      "Developed an MCP server exposing 6 tools and filesystem resources for AI applications.",
      "Implemented file search, read/write, AI-powered document summarization, batch processing, and directory monitoring.",
      "Integrated Groq LLM APIs to generate and save automated summaries across TXT, PDF, and DOCX documents."
    ],
    stack: ["Python", "MCP SDK", "Groq", "PyPDF2", "python-docx"],
    href: "https://github.com/Ashkin-Fino/My-Mini-Projects/tree/main/MCPIntegration",
    linkLabel: "View source code"
  },
  {
    number: "03",
    name: "Personal Portfolio Website",
    category: "Responsive web application",
    description: "A responsive portfolio application built with reusable React components to showcase professional experience, technical skills, and projects.",
    highlights: [
      "Developed a responsive portfolio application using reusable React components.",
      "Configured AWS S3 and CloudFront hosting with CI/CD deployment for automated website publishing."
    ],
    stack: ["React", "JavaScript", "Vite", "AWS S3", "CloudFront"],
    href: "https://github.com/Ashkin-Fino/Ashkin-Profile-Website",
    linkLabel: "View source code"
  },
  {
    number: "04",
    name: "Laboratory Data Quality & Lineage Platform",
    planned: true,
    description: "A planned platform to validate laboratory datasets, track data as it moves through ingestion pipelines, and provide searchable lineage with clear data-quality reports."
  }
];

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="projects-heading">
          <p className="section-kicker">Selected work</p>
          <h2 className="section-title">Projects I’ve been building</h2>
          <p className="section-description">
            A selection of completed work and ideas in the pipeline across
            backend systems, AI-assisted automation, and scientific data platforms.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className={`project-card surface-card ${project.planned ? "project-card--planned" : ""}`} key={project.number}>
              <div className="project-card-top">
                <span className="project-number">{project.number}</span>
                {project.planned ? (
                  <span className="project-status">Planned</span>
                ) : (
                  <span className="project-category">{project.category}</span>
                )}
              </div>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              {!project.planned && (
                <>
                  <div className="project-highlights">
                    <h4>What it does</h4>
                    <ul>
                      {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </div>
                  <div className="project-stack">
                    <h4>Technology</h4>
                    <div className="project-tags">
                      {project.stack.map((technology) => <span key={technology}>{technology}</span>)}
                    </div>
                  </div>
                  <a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer">
                    {project.linkLabel} <span aria-hidden="true">↗</span>
                  </a>
                </>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
