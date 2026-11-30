import "./Skills.css";

const skillGroups = [
  { title: "Languages & Frameworks", description: "Programming languages and core frameworks", skills: ["Python", "Java", "JavaScript", "SQL"] },
  { title: "Backend Development", description: "Services, APIs, and data workflows", skills: ["Spring Boot", "REST APIs", "ETL Pipelines", "API Integration"] },
  { title: "Cloud", description: "AWS services and infrastructure", skills: ["AWS S3", "Lambda", "Step Functions", "SQS", "EventBridge", "EC2", "VPC", "RDS", "CloudFormation", "Terraform"] },
  { title: "Databases", description: "Relational databases", skills: ["PostgreSQL", "MySQL"] },
  { title: "AI & Tools", description: "AI technologies and development tools", skills: ["Generative AI", "MCP", "RAG", "Git", "Jira"] },
  { title: "Frontend Development", description: "Web technologies and frontend tooling", skills: ["HTML", "CSS", "React.js", "Vite"] }
];

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="skills-heading">
          <p className="section-kicker">What I work with</p>
          <h2 className="section-title">Skills & technologies</h2>
          <p className="section-description">A practical toolkit for backend development, cloud integrations, and data-intensive systems.</p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article className="skills-card surface-card" key={group.title}>
              <div className="skills-card-top">
                <span className="skills-card-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="skills-card-line" />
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
    </section>
  );
}

export default Skills;
