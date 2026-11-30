import "./About.css";

const focusAreas = [
  {
    number: "01",
    title: "Backend engineering",
    description: "Building APIs, services, and automation with Python, Java, and Spring Boot.",
  },
  {
    number: "02",
    title: "Cloud & integrations",
    description: "Connecting platforms with event-driven workflows and AWS managed services.",
  },
  {
    number: "03",
    title: "Data engineering",
    description: "Designing reliable extraction, transformation, and ingestion flows for complex datasets.",
  },
];

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-heading">
          <p className="section-kicker">A little about me</p>
          <h2 className="section-title">Turning complex systems into connected experiences.</h2>
        </div>
        <div className="about-copy">
          <p>
            I’m a Software Developer with 3+ years of experience working across
            backend development, scientific data platforms, and cloud-based
            integrations. I enjoy solving problems where applications, APIs,
            databases, and real-world systems need to work together reliably.
          </p>
          <p>
            Much of my experience comes from laboratory and research technology:
            migrating Electronic Lab Notebook data, building Python-based
            instrument parsers, and integrating platforms such as Benchling and
            Waters Empower. I’m interested in designing maintainable services,
            dependable data pipelines, and practical automation that makes
            complex workflows simpler.
          </p>
        </div>
        <div className="about-focus-grid">
          {focusAreas.map((area) => (
            <article className="about-focus-card surface-card" key={area.number}>
              <span className="about-focus-number">{area.number}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
        <div className="about-principle">
          <span aria-hidden="true">“</span>
          <p>I value clear engineering, thoughtful problem-solving, and solutions that remain dependable as systems grow.</p>
        </div>
      </div>
    </section>
  );
}

export default About;
