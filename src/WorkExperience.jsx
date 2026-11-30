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
            Growing through backend engineering, scientific data integrations,
            and cloud-based automation at Zifo R&amp;D Solutions.
          </p>
        </div>

        <div className="experience-timeline" aria-label="Career timeline">
          <div className="experience-track" aria-hidden="true" />
          {experiences.map((experience, index) => {
            const expanded = expandedId === experience.id;
            return (
              <article
                className={`experience-item ${expanded ? "is-expanded" : ""}`}
                key={experience.id}
                style={{ "--experience-index": index }}
              >
                <span className="experience-marker" aria-hidden="true">
                  <span />
                </span>
                <div className="experience-card surface-card">
                  <button
                    className="experience-card-toggle"
                    type="button"
                    aria-expanded={expanded}
                    aria-label={`${expanded ? "Collapse" : "Expand"} details for ${experience.title}`}
                    aria-controls={`experience-details-${experience.id}`}
                    onClick={() => setExpandedId(expanded ? null : experience.id)}
                  >
                    <span className="experience-card-main">
                      <span className="experience-company">{experience.company}</span>
                      <span className="experience-role">{experience.title}</span>
                      <span className="experience-period">{experience.duration}</span>
                    </span>
                    <span className="experience-toggle-icon" aria-hidden="true">
                      {expanded ? "−" : "+"}
                    </span>
                  </button>
                  <div
                    className="experience-details"
                    id={`experience-details-${experience.id}`}
                    hidden={!expanded}
                  >
                      <p>{experience.summary}</p>
                      <ul>
                        {experience.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                      <div className="experience-tech">
                        <span className="experience-tech-label">Technologies</span>
                        <div className="experience-tags">
                          {experience.technologies.map((technology) => (
                            <span key={technology}>{technology}</span>
                          ))}
                        </div>
                      </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WorkExperience;
