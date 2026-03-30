import { useState, useEffect } from "react";
import About from "./componets/About";
import Hero from "./componets/hero";
import Skills from "./componets/skills";
import Preload from "./componets/credentials";
import Projects from "./componets/projects";
import Contact from "./componets/contact";
import Tools from "./componets/tools";
import Experience from "./componets/filler";
import Navigation from "./componets/Navigation";

function App() {
  const [activeSection, setActiveSection] = useState(0);
  const [preloadComplete, setPreloadComplete] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[data-section]");
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      sections.forEach((element, index) => {
        if (
          scrollPosition >= element.offsetTop &&
          scrollPosition < element.offsetTop + element.offsetHeight
        ) {
          setActiveSection(index);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {!preloadComplete && (
        <Preload onComplete={() => setPreloadComplete(true)} />
      )}
      <div className="bg-[#1d1d1faf] text-[#e7e5e5]">
        <Navigation activeSection={activeSection} />
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Tools />
        <Contact />
      </div>
    </>
  );
}

export default App;
