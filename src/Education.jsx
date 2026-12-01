import "./Education.css";
import educationData from "./data/education_details.json";

function Education() {
  return (
    <section id="education" className="section education-section ambient-grid">
      <div className="education-ambient-orb ambient-orb ambient-orb--violet" aria-hidden="true" />
      <div className="container">
        <div className="education-heading">
          <p className="section-kicker">Academic background</p>
          <h2 className="section-title">
            The foundations <span className="accent-text">behind the work.</span>
          </h2>
          <p className="section-description">
            A record of the learning and engineering fundamentals that shaped my journey.
          </p>
        </div>

        <div className="education-timeline" aria-label="Education history">
          <span className="education-timeline-line" aria-hidden="true" />
          {educationData.map((education, index) => (
            <article
              className="education-item"
              key={education.id}
              style={{ "--education-index": index }}
            >
              <div className="education-marker" aria-hidden="true">
                <span />
              </div>
              <div className="education-card glass-surface">
                <div className="education-card-top">
                  <span className="education-period">{education.period}</span>
                  <span className="education-index">RECORD / {String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="education-card-body">
                  <div>
                    <p className="education-overline">QUALIFICATION</p>
                    <h3>{education.degree}</h3>
                    <p className="education-school">{education.school}</p>
                  </div>
                  <div className="education-result">
                    <span className="education-result-label">RESULT</span>
                    <strong>{education.details.replace(/^(Graduated with |Completed with )/, "")}</strong>
                  </div>
                </div>
                <span className="education-card-glint" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
        <p className="education-footnote">
          <span aria-hidden="true" /> Three milestones · One continuous learning journey
        </p>
      </div>
    </section>
  );
}

export default Education;
