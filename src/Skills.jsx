import "./Skills.css";

const skillGroups = [
  { title: "Programming", description: "Languages and scripting", skills: ["Python", "Java", "SQL", "JavaScript"] },
  { title: "Backend development", description: "Services, APIs, and application frameworks", skills: ["Spring Boot", "REST APIs", "Microservices", "Node.js"] },
  { title: "AWS & cloud", description: "Cloud-native workflows and infrastructure", skills: ["AWS Lambda", "Step Functions", "S3", "EventBridge", "SQS", "RDS", "CloudFormation"] },
  { title: "Databases", description: "Relational data and querying", skills: ["PostgreSQL", "MySQL", "Oracle SQL"] },
  { title: "Data & integrations", description: "Scientific platforms and data movement", skills: ["ETL Pipelines", "ELN Migrations", "Instrument Parsers", "Benchling", "Waters Empower", "Labguru"] },
  { title: "Tools & practices", description: "Development and delivery", skills: ["Git", "GitHub", "Bitbucket", "Jira", "Unit Testing"] },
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
