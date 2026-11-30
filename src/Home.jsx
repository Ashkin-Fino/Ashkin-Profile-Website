import "./Home.css";
import profilePic from "./assets/Ashkin Fino_Latest.jpeg";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/Ashkin-Fino" },
  { label: "LinkedIn", href: "https://linkedin.com/in/ashkin-fino-r" },
];

function Home() {
  return (
    <section id="home" className="home-section">
      <div className="home-content container">
        <div className="home-text">
          <p className="section-kicker">Software Developer · Backend & Cloud</p>
          <h1>
            Building Backend Systems <span className="home-highlight">&</span>{" "}
            Cloud Integrations.
          </h1>
          <p className="home-role">
            Python · Java · Spring Boot · AWS · SQL · Data Engineering
          </p>
          <p className="home-intro">
            I build backend applications, data pipelines, and integrations that
            connect complex systems and move scientific data reliably. My work
            spans Python automation, cloud-native AWS services, and laboratory
            platform integrations.
          </p>
          <div className="home-actions">
            <a href="#contact" className="button button--primary">Let’s connect <span aria-hidden="true">↗</span></a>
            <a href="/resume.pdf" className="button button--secondary" download="Ashkin_Fino_Resume.pdf">
              Download resume <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="home-socials" aria-label="Social profiles">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
        <div className="home-visual">
          <div className="home-image-frame">
            <img src={profilePic} alt="Portrait of Ashkin Fino R" fetchPriority="high" />
          </div>
          <div className="home-orbit home-orbit--one" aria-hidden="true" />
          <div className="home-orbit home-orbit--two" aria-hidden="true" />
          <div className="home-image-caption">
            <span className="home-caption-dot" />
            <span>Engineering reliable solutions</span>
          </div>
        </div>
      </div>
      <a className="home-scroll" href="#about" aria-label="Scroll to About section">
        <span>Scroll to explore</span><span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

export default Home;
