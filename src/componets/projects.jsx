import { useState, useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";
import { LuGithub } from "react-icons/lu"; // From Lucide

const projects = [
  {
    title: "LIve News App",
    description:
      "A full-stack aggregator for real-time sports, tech, and entertainment news, featuring optimized debounced live search and specialized category-based browsing.",
    tech: ["Next", "Tailwind", "Vercel", "News API"],
    github: "https://github.com/Software-Med/News",
    live: "https://software-med-news.vercel.app/",
    img: "./news.png",
    category: "Full-Stack",
  },
  {
    title: "I-Sale Shopping App",
    description:
      "A dynamic online store optimized for discovery and interaction, featuring a real-time live search interface and a streamlined checkout mockup for seamless navigation from cart to completion.",
    tech: ["React", "Express", "Firebase", "NodeJS"],
    github: "https://github.com/Software-I-shop-frontend-",
    live: "https://software-med-i-sale.web.app",
    img: "./sale.png",
    category: "Full-Stack",
  },
  {
    title: "LIve Quiz App",
    description:
      "A full-stack interactive quiz platform providing seamless self-assessment across medical and technical domains and a responsive, data-driven architecture.",
    tech: ["React", "Firebase", "Context API", "React Router API"],
    github: "https://github.com/Software-Med/Quiz",
    live: "https://software-med-quiz.web.app/",
    img: "./quiz.png",
    category: "Full-Stack",
  },
  {
    title: "Real Estate App",
    description:
      "A responsive frontend real estate application featuring a polished UI and optimized layouts for a premium property-browsing experience.",
    tech: ["HTML", "Bootstrap", "Javascript", "CSS"],
    github: "https://github.com/Software-Med/Estate",
    live: "https://software-meds-estate.web.app/",
    img: "./estate.png",
    category: "Frontend",
  },
  {
    title: "I-Sale API",
    description:
      "A robust RESTful API built to power the i-sale e-commerce ecosystem, featuring high-performance endpoints for product retrieval, real-time search support, and efficient data handling.",
    tech: ["NodeJs", "Vercel", "Express", "CORS Middleware"],
    github: "https://github.com/Software-I-shop-backend",
    live: "https://i-shop-backend-inky.vercel.app/api/products",
    img: "./api.png",
    category: "Backtend",
  },
  {
    title: "PROAD",
    description:
      "A responsive frontend advertising application featuring a premium UI and optimized component architecture for an immersive browsing experience.",
    tech: ["React", "Firebase", "React Icons", "CSS"],
    github: "https://github.com/Software-Med/PROAD",
    live: "https://software-med-proad.web.app/",
    img: "./proad.png",
    category: "Frontend",
  },
];

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-section
      className="relative py-24 px-6 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5 bg-film-grain" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <h2
          className={`text-3xl md:text-6xl font-serif text-center mb-4 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          My {"{dev}"} projects
        </h2>
        <p
          className={`text-center  text-[#F5F3EF]/60 mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          From Web Apps to Websites & API's
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              } ${hoveredIndex === index ? "-translate-y-2 scale-105" : ""}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="relative h-full bg-[#1A1A1A] rounded-lg  p-6 border border-[#F5F3EF]/10 hover:border-[#4b6edf]/30 transition-all duration-300 hover:shadow-2xl hover:shadow-[#4b6edf]/10">
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br from-[#4b6edf]/10 to-[#2D9596]/10 rounded-lg transition-opacity duration-500 ${
                    hoveredIndex === index ? "opacity-100" : "opacity-0"
                  }`}
                />
                {/* Category Badge */}

                <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img
                      src={project.img}
                      alt="Akinsanya Sheriff"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Title */}
                <h3 className="md:text-xl font-serif mb-3 text-[#F5F3EF] group-hover:text-[#4b6edf] transition-colors duration-300 relative z-10">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#F5F3EF]/70 leading-relaxed mb-4 relative z-10">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 relative z-10">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`text-xs font-mono text-[#F5F3EF]/60 bg-[#F5F3EF]/5 px-2 py-1 rounded transition-all duration-300 ${
                        hoveredIndex === index
                          ? "bg-[#F5F3EF]/10 text-[#F5F3EF]/80"
                          : ""
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-6 pr-3 relative z-10">
                  <span
                    className={`text-xs font-mono text-[#4b6edf] px-2 py-1 rounded border border-[#4b6edf]/30 transition-all duration-300 ${
                      hoveredIndex === index ? "bg-[#4b6edf]/10" : ""
                    }`}
                  >
                    {project.category}
                  </span>
                  <div className="flex gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#F5F3EF]/50 hover:text-[#4b6edf] transition-colors duration-300"
                      >
                        <LuGithub className="w-5 h-5" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#F5F3EF]/50 hover:text-[#4b6edf] transition-colors duration-300"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-16 text-center transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <a
            href="https://github.com/Software-Med/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#4b6edf] font-mono text-sm hover:text-[#F5F3EF] transition-colors duration-300 group"
          >
            View all projects on GitHub
            <span className="transform group-hover:translate-x-1 transition-transform duration-300">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
