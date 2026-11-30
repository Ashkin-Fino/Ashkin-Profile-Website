import "./Education.css";
import educationData from "./data/education_details.json";

function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <div className="education-heading">
          <p className="section-kicker">Academic background</p>
          <h2 className="section-title">Education</h2>
          <p className="section-description">
            The academic foundations behind my engineering journey.
          </p>
        </div>
        <div className="education-timeline">
          {educationData.map((education, index) => (
            <article className="education-item" key={education.id}>
              <div className="education-marker" aria-hidden="true"><span /></div>
              <div className="education-card surface-card">
                <div className="education-card-top">
                  <span className="education-period">{education.period}</span>
                  <span className="education-index">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{education.degree}</h3>
                <p className="education-school">{education.school}</p>
                <p className="education-details">{education.details}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
