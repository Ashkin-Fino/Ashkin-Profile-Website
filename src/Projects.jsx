import "./Projects.css";

const projects = [
  {
    number: "01",
    name: "RelayFlow",
    category: "Workflow orchestration platform",
    featured: true,
    description: "A workflow orchestration system for building, publishing, executing, and monitoring durable, event-driven workflows. It combines a visual workflow console with a Spring Boot API and PostgreSQL-backed execution state.",
    highlights: [
      "Visual workflow builder with draft validation and publish flow.",
      "Manual and secret-protected webhook triggers for published workflows.",
      "Execution history with step-by-step traces, run status, and error details.",
      "Human-in-the-loop approvals, cancellation, and configurable AI-compatible nodes."
    ],
    stack: ["Java 25", "Spring Boot", "React", "PostgreSQL", "Flyway", "Docker Compose"],
    href: "https://github.com/Ashkin-Fino/RelayFlow",
    linkLabel: "View source code"
  },
  {
    number: "02",
    name: "MCP Integration",
    category: "AI agents · Tool integration · RAG",
    description: "An MCP-enabled file-processing and agent workflow that connects filesystem tools and resources to a LangGraph-based processing pipeline. It brings structured file discovery and batch processing into an AI-assisted job analysis workflow.",
    highlights: [
      "Implemented an MCP filesystem server with tool and resource discovery.",
      "Supported file reading, search, directory watching, and batch processing.",
      "Connected MCP capabilities with LangGraph processing and job-matching components.",
      "Used retrieval and semantic matching components to enrich results and produce comparison and interview-planning outputs."
    ],
    stack: ["Python", "MCP", "JSON-RPC 2.0", "LangGraph", "Sentence Transformers", "ChromaDB", "RAG"],
    href: null,
    linkLabel: null
  },
  {
    number: "03",
    name: "Ashkin Profile Website",
    category: "Personal portfolio · Frontend",
    description: "A responsive personal portfolio built to present my engineering experience, technical skills, education, and selected projects in one place.",
    highlights: [
      "Built with a component-based React application and Vite.",
      "Uses structured data to keep experience and portfolio content maintainable.",
      "Designed with responsive layouts, accessible navigation, and search/social metadata.",
      "Configured for static website delivery through AWS S3 and CloudFront."
    ],
    stack: ["React", "JavaScript", "Vite", "CSS", "AWS S3", "Amazon CloudFront"],
    href: "https://github.com/Ashkin-Fino/Ashkin-Profile-Website",
    linkLabel: "View source code"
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
            A selection of work across backend systems, AI-assisted automation,
            and web development.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className={`project-card surface-card ${project.featured ? "project-card--featured" : ""}`} key={project.number}>
              <div className="project-card-top">
                <span className="project-number">{project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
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
              {project.href && (
                <a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer">
                  {project.linkLabel} <span aria-hidden="true">↗</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
