import { useState } from "react";
import "./WorkExperience.css";
import experiences from "./data/work_experience.json";

function WorkExperience() {
  const [expandedId, setExpandedId] = useState(experiences[0]?.id ?? null);

  return (
    <section id="work" className="section experience-section">
      <div className="container">
        <div className="experience-heading">
          <p className="section-kicker">Where I’ve worked</p>
          <h2 className="section-title">Experience</h2>
          <p className="section-description">
            Building and integrating software across scientific data platforms,
            backend services, and cloud environments.
          </p>
        </div>
        <div className="experience-timeline">
          {experiences.map((experience) => {
            const expanded = expandedId === experience.id;
            return (
              <article className={`experience-item ${expanded ? "is-expanded" : ""}`} key={experience.id}>
                <div className="experience-marker" aria-hidden="true"><span /></div>
                <div className="experience-card surface-card">
                  <button
                    className="experience-card-toggle"
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setExpandedId(expanded ? null : experience.id)}
                  >
                    <span className="experience-card-main">
                      <span className="experience-company">{experience.company}</span>
                      <span className="experience-role">{experience.title}</span>
                      <span className="experience-period">{experience.duration}</span>
                    </span>
                    <span className="experience-toggle-icon" aria-hidden="true">{expanded ? "−" : "+"}</span>
                  </button>
                  {expanded && (
                    <div className="experience-details">
                      <p>{experience.summary}</p>
                      <ul>
                        {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                      </ul>
                      <div className="experience-tech">
                        <span className="experience-tech-label">Technologies</span>
                        <div className="experience-tags">
                          {experience.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <span className="experience-date">{experience.period}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WorkExperience;
