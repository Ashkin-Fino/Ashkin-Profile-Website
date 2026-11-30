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
    linkLabel: "View source code",
    featured: true,
    visual: "relay",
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
    linkLabel: "View source code",
    featured: true,
    visual: "mcp",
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
    linkLabel: "View source code",
    visual: "portfolio",
  },
  {
    number: "04",
    name: "Laboratory Data Quality & Lineage Platform",
    planned: true,
    description: "A planned platform to validate laboratory datasets, track data as it moves through ingestion pipelines, and provide searchable lineage with clear data-quality reports."
  }
];

function ProjectVisual({ type }) {
  if (type === "relay") {
    return (
      <div className="project-visual project-visual--relay" aria-hidden="true">
        <span className="project-visual-grid" />
        <div className="workflow-preview">
          <span className="workflow-node workflow-node--trigger">TRIGGER</span>
          <span className="workflow-edge workflow-edge--one" />
          <span className="workflow-node workflow-node--process">PROCESS</span>
          <span className="workflow-edge workflow-edge--two" />
          <span className="workflow-node workflow-node--decision">ROUTE</span>
          <span className="workflow-edge workflow-edge--three" />
          <span className="workflow-node workflow-node--output">OUTPUT</span>
        </div>
        <span className="project-visual-caption">WORKFLOW / EXECUTION GRAPH</span>
      </div>
    );
  }
  if (type === "mcp") {
    return (
      <div className="project-visual project-visual--mcp" aria-hidden="true">
        <span className="project-visual-grid" />
        <div className="mcp-preview">
          <span className="mcp-orbit mcp-orbit--one" />
          <span className="mcp-orbit mcp-orbit--two" />
          <span className="mcp-core">MCP</span>
          <span className="mcp-satellite mcp-satellite--one">TXT</span>
          <span className="mcp-satellite mcp-satellite--two">PDF</span>
          <span className="mcp-satellite mcp-satellite--three">DOCX</span>
        </div>
        <span className="project-visual-caption">TOOLS / RESOURCES / AI</span>
      </div>
    );
  }
  return (
    <div className="project-visual project-visual--portfolio" aria-hidden="true">
      <span className="project-visual-grid" />
      <div className="portfolio-preview">
        <span className="portfolio-preview-bar"><i /><i /><i /></span>
        <span className="portfolio-preview-title" />
        <span className="portfolio-preview-line" />
        <span className="portfolio-preview-line portfolio-preview-line--short" />
        <span className="portfolio-preview-tiles"><i /><i /><i /></span>
      </div>
      <span className="project-visual-caption">DESIGN / DEVELOPMENT / DEPLOYMENT</span>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="section projects-section ambient-grid">
      <div className="projects-ambient-orb ambient-orb" aria-hidden="true" />
      <div className="container">
        <div className="projects-heading">
          <p className="section-kicker">Selected work</p>
          <h2 className="section-title">Ideas turned into <span className="accent-text">working systems.</span></h2>
          <p className="section-description">
            A selection of completed work and ideas in the pipeline across
            backend systems, AI-assisted automation, and scientific data platforms.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className={`project-card surface-card ${project.featured ? "project-card--featured" : ""} ${project.planned ? "project-card--planned" : ""}`} key={project.number}>
              <div className="project-card-top">
                <span className="project-number">{project.number} <i aria-hidden="true" /></span>
                {project.planned ? (
                  <span className="project-status">Planned</span>
                ) : (
                  <span className="project-category">{project.category}</span>
                )}
              </div>
              {!project.planned && <ProjectVisual type={project.visual} />}
              <div className="project-card-content">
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
                {project.planned && <p className="project-planned-note">Concept in the pipeline · Details will be added as development progresses.</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
