import "./Home.css";
import profilePic from "./assets/Ashkin Fino_Latest.jpeg";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/Ashkin-Fino" },
  { label: "LinkedIn", href: "https://linkedin.com/in/ashkin-fino-r" },
];

const techOrbit = ["Python", "AWS", "Java", "Spring Boot"];

function Home() {
  return (
    <section id="home" className="home-section ambient-grid">
      <div className="home-atmosphere" aria-hidden="true">
        <span className="home-ambient-orb home-ambient-orb--cyan" />
        <span className="home-ambient-orb home-ambient-orb--violet" />
        <span className="home-scan-line" />
      </div>

      <div className="home-content container">
        <div className="home-text">
          <p className="section-kicker home-reveal home-reveal--one">Software Developer · Backend & Cloud</p>
          <h1 className="home-reveal home-reveal--two">
            Building Backend Systems <span className="home-highlight accent-text">&</span>{" "}
            Cloud Integrations.
          </h1>
          <p className="home-role home-reveal home-reveal--three">
            Python · Java · Spring Boot · AWS · SQL · Data Engineering
          </p>
          <p className="home-intro home-reveal home-reveal--four">
            I build backend applications, data pipelines, and integrations that
            connect complex systems and move scientific data reliably. My work
            spans Python automation, cloud-native AWS services, and laboratory
            platform integrations.
          </p>
          <div className="home-actions home-reveal home-reveal--five">
            <a href="#contact" className="button button--primary">Let’s connect <span aria-hidden="true">↗</span></a>
            <a href="/resume.pdf" className="button button--secondary" download="Ashkin_Fino_Resume.pdf">
              Download resume <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="home-socials home-reveal home-reveal--six" aria-label="Social profiles">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>

        <div className="home-visual home-reveal home-reveal--visual">
          <div className="home-visual-halo" aria-hidden="true" />
          <div className="home-orbit home-orbit--one" aria-hidden="true">
            <span className="home-orbit-node home-orbit-node--cyan" />
          </div>
          <div className="home-orbit home-orbit--two" aria-hidden="true">
            <span className="home-orbit-node home-orbit-node--violet" />
          </div>
          <div className="home-image-frame">
            <img src={profilePic} alt="Portrait of Ashkin Fino R" fetchPriority="high" />
          </div>
          <div className="home-tech-float home-tech-float--top" aria-hidden="true">{techOrbit[0]}</div>
          <div className="home-tech-float home-tech-float--right" aria-hidden="true">{techOrbit[1]}</div>
          <div className="home-tech-float home-tech-float--bottom" aria-hidden="true">{techOrbit[2]}</div>
          <div className="home-image-caption">
            <span className="home-caption-dot" />
            <span>Engineering reliable solutions</span>
          </div>
        </div>
      </div>

      <a className="home-scroll" href="#about" aria-label="Scroll to About section">
        <span>Scroll to explore</span><span className="home-scroll-arrow" aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

export default Home;
