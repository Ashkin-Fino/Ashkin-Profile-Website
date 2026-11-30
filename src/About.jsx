import "./About.css";

const focusAreas = [
  {
    number: "01",
    eyebrow: "Build",
    title: "Backend engineering",
    description: "Building APIs, services, and automation with Python, Java, and Spring Boot.",
    signal: "APIs · Services · Automation",
    className: "about-focus-card--backend",
  },
  {
    number: "02",
    eyebrow: "Connect",
    title: "Cloud & integrations",
    description: "Connecting platforms with event-driven workflows and AWS managed services.",
    signal: "AWS · Events · Integrations",
    className: "about-focus-card--cloud",
  },
  {
    number: "03",
    eyebrow: "Move",
    title: "Data engineering",
    description: "Designing reliable extraction, transformation, and ingestion flows for complex datasets.",
    signal: "ETL · Pipelines · Data quality",
    className: "about-focus-card--data",
  },
];

function About() {
  return (
    <section id="about" className="section about-section ambient-grid">
      <div className="about-orb ambient-orb ambient-orb--violet" aria-hidden="true" />
      <div className="container">
        <div className="about-heading">
          <p className="section-kicker">A little about me</p>
          <h2 className="section-title">
            Engineering the connections <span className="accent-text">behind the scenes.</span>
          </h2>
        </div>

        <div className="about-bento">
          <article className="about-intro-card glass-surface">
            <div className="about-card-label">
              <span className="about-status-dot" aria-hidden="true" />
              <span>PROFILE / OVERVIEW</span>
            </div>
            <p className="about-lead">
              I’m a Software Developer with 3+ years of experience working across
              backend development, scientific data platforms, and cloud-based
              integrations.
            </p>
            <p>
              I enjoy solving problems where applications, APIs, databases, and
              real-world systems need to work together reliably. Much of my
              experience comes from laboratory and research technology: migrating
              Electronic Lab Notebook data, building Python-based instrument
              parsers, and integrating platforms such as Benchling and Waters
              Empower.
            </p>
            <p>
              I’m interested in designing maintainable services, dependable data
              pipelines, and practical automation that makes complex workflows
              simpler.
            </p>
            <div className="about-inline-tags" aria-label="Areas of experience">
              <span>Backend systems</span>
              <span>Scientific platforms</span>
              <span>Cloud automation</span>
            </div>
          </article>

          <aside className="about-years-card surface-card" aria-label="Professional experience">
            <span className="about-card-label">EXPERIENCE</span>
            <strong>3.5<span>+</span></strong>
            <p>Years building software and integrations</p>
            <div className="about-years-spark" aria-hidden="true">
              <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
            </div>
          </aside>

          <div className="about-focus-grid">
            {focusAreas.map((area) => (
              <article className={`about-focus-card surface-card ${area.className}`} key={area.number}>
                <div className="about-focus-top">
                  <span className="about-focus-number">{area.number}</span>
                  <span className="about-focus-eyebrow">{area.eyebrow}</span>
                </div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <span className="about-focus-signal">{area.signal}</span>
                <span className="about-focus-corner" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>

          <blockquote className="about-principle glass-surface">
            <span className="about-principle-mark" aria-hidden="true">“</span>
            <div>
              <span className="about-card-label">ENGINEERING PRINCIPLE</span>
              <p>Clear engineering. Thoughtful problem-solving. Dependable systems that scale with confidence.</p>
            </div>
            <span className="about-principle-line" aria-hidden="true" />
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export default About;
