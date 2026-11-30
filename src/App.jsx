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
      <Navbar />
      <main>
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
