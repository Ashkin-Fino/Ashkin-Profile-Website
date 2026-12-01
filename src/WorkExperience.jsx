import { useState } from "react";
import "./WorkExperience.css";
import experiences from "./data/work_experience.json";

function WorkExperience() {
  const [expandedIds, setExpandedIds] = useState(() =>
    experiences[0]?.id ? [experiences[0].id] : [],
  );

  const toggleExperience = (id) => {
    setExpandedIds((current) =>
      current.includes(id)
        ? current.filter((expandedId) => expandedId !== id)
        : [...current, id],
    );
  };

  return (
    <section id="work" className="section experience-section ambient-grid">
      <div className="experience-ambient-orb ambient-orb" aria-hidden="true" />
      <div className="container">
        <div className="experience-heading">
          <p className="section-kicker">Where I’ve worked</p>
          <h2 className="section-title">A career built on <span className="accent-text">solving real problems.</span></h2>
          <p className="section-description">
            Growing through backend engineering, scientific data integrations,
            and cloud-based automation at Zifo R&amp;D Solutions.
          </p>
        </div>

        <div className="experience-timeline" aria-label="Career timeline">
          <div className="experience-track" aria-hidden="true">
            <span />
          </div>
          {experiences.map((experience, index) => {
            const expanded = expandedIds.includes(experience.id);
            return (
              <article
                className={`experience-item ${expanded ? "is-expanded" : ""}`}
                key={experience.id}
                style={{ "--experience-index": index }}
              >
                <div className="experience-marker-wrap" aria-hidden="true">
                  <span className="experience-marker"><span /></span>
                  <span className="experience-marker-label">0{index + 1}</span>
                </div>
                <div className="experience-card surface-card">
                  <button
                    className="experience-card-toggle"
                    type="button"
                    aria-expanded={expanded}
                    aria-label={`${expanded ? "Collapse" : "Expand"} details for ${experience.title}`}
                    aria-controls={`experience-details-${experience.id}`}
                    onClick={() => toggleExperience(experience.id)}
                  >
                    <span className="experience-card-main">
                      <span className="experience-card-overline">{experience.company}</span>
                      <span className="experience-role">{experience.title}</span>
                      <span className="experience-period">{experience.duration}</span>
                    </span>
                    <span className="experience-toggle-icon" aria-hidden="true">
                      <span>{expanded ? "−" : "+"}</span>
                    </span>
                  </button>
                  <div
                    className="experience-details"
                    id={`experience-details-${experience.id}`}
                    hidden={!expanded}
                  >
                    <p className="experience-summary">{experience.summary}</p>
                    <ul>
                      {experience.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                    <div className="experience-tech">
                      <span className="experience-tech-label">Technologies & platforms</span>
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
        <p className="experience-footnote">
          <span aria-hidden="true" /> Career progression · June 2023 — Present
        </p>
      </div>
    </section>
  );
}

export default WorkExperience;
