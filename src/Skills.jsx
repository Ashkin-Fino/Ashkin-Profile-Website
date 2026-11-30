import "./Skills.css";

const skillGroups = [
  {
    id: "01",
    title: "Languages & Frameworks",
    description: "Programming languages and core frameworks",
    skills: ["Python", "Java", "JavaScript", "SQL"],
    tone: "cyan",
  },
  {
    id: "02",
    title: "Backend Development",
    description: "Services, APIs, and data workflows",
    skills: ["Spring Boot", "REST APIs", "ETL Pipelines", "API Integration"],
    tone: "violet",
  },
  {
    id: "03",
    title: "Cloud",
    description: "AWS services and infrastructure",
    skills: ["AWS S3", "Lambda", "Step Functions", "SQS", "EventBridge", "EC2", "VPC", "RDS", "CloudFormation", "Terraform"],
    tone: "cyan",
  },
  {
    id: "04",
    title: "Databases",
    description: "Relational databases",
    skills: ["PostgreSQL", "MySQL"],
    tone: "violet",
  },
  {
    id: "05",
    title: "AI & Tools",
    description: "AI technologies and development tools",
    skills: ["Generative AI", "MCP", "RAG", "Git", "Jira"],
    tone: "cyan",
  },
  {
    id: "06",
    title: "Frontend Development",
    description: "Web technologies and frontend tooling",
    skills: ["HTML", "CSS", "React.js", "Vite"],
    tone: "violet",
  },
];

function Skills() {
  return (
    <section id="skills" className="section skills-section ambient-grid">
      <div className="skills-ambient-orb ambient-orb ambient-orb--violet" aria-hidden="true" />
      <div className="container">
        <div className="skills-heading">
          <p className="section-kicker">What I work with</p>
          <h2 className="section-title">A toolkit for <span className="accent-text">building what connects.</span></h2>
          <p className="section-description">
            Technologies and tools I use across backend engineering, cloud integrations,
            data workflows, and application development.
          </p>
        </div>

        <div className="skills-constellation">
          <div className="skills-core" aria-hidden="true">
            <span className="skills-core-ring skills-core-ring--outer" />
            <span className="skills-core-ring skills-core-ring--inner" />
            <span className="skills-core-dot" />
            <span className="skills-core-label">CORE<br />TOOLKIT</span>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className={`skills-card surface-card skills-card--${group.tone}`} key={group.id}>
                <div className="skills-card-top">
                  <span className="skills-card-index">{group.id}</span>
                  <span className="skills-card-connector" aria-hidden="true"><i /></span>
                  <span className="skills-card-signal" aria-hidden="true" />
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="skills-list">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
        <p className="skills-footnote"><span aria-hidden="true" /> A practical toolkit shaped by hands-on development and integration work.</p>
      </div>
    </section>
  );
}

export default Skills;
