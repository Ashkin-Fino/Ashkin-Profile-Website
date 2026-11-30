import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import WorkExperience from "./WorkExperience";
import Skills from "./Skills";
import Contact from "./Contact";
import Education from "./Education";
import Projects from "./Projects";

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navbar />
      <main id="main-content" tabIndex="-1">
        <Home />
        <About />
        <WorkExperience />
        <Skills />
        <Education />
        <Projects />
        <Contact />
      </main>
    </>
  );
}

export default App;
