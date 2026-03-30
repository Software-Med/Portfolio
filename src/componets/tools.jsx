import { useEffect, useRef, useState } from "react";
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiMongodb,
  SiFirebase,
  SiNodedotjs,
  SiTailwindcss,
  SiNextdotjs,
  SiGit,
} from "react-icons/si";

const credentials = [
  {
    icon: SiReact,
    title: "ReactJs",
    organization: "Building fast and efficient React App's and websites.",
    type: "Education",
  },
  {
    icon: SiNextdotjs,
    title: "NextJs",
    organization: "Fast client-side rendering dynamic routing & less code.",
    type: "Leadership",
  },
  {
    icon: SiGit,
    title: "Git",
    organization: "DevOps tool  for streamlined source code management.",
    type: "Community",
  },
  {
    icon: SiTailwindcss,
    title: "TailwindCSS",
    organization: "A utility-first CSS framework for modern styling.",
    type: "Education",
  },
  {
    icon: SiNodedotjs,
    title: "Node.js",
    organization: "JavaScript runtime built on Chrome's V8 engine.",
    type: "Certification",
  },
  {
    icon: SiFirebase,
    title: "Firebase",
    organization: "Google service for hosting and deployment of webapp",
    type: "Community",
  },
  {
    icon: SiMongodb,
    title: "MongoDB",
    organization: "Using MongoDB for scalable database on the backend.",
    type: "Certification",
  },
  {
    icon: SiJavascript,
    title: "JavaScript ",
    organization: "Strong JS knowledge and advanced web development.",
    type: "Community",
  },
  {
    icon: SiHtml5,
    title: "HTML & CSS",
    organization: "In depth understanding HTML and CSS.",
    type: "Html",
  },
];

const Tools = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      { threshold: 0.2 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getTypeColor = (type) => {
    switch (type) {
      case "Education":
        return "text-[#61DBFB] border-[#61DBFB]";
      case "Leadership":
        return "text-[#fff] border-purple-400/20";
      case "Certification":
        return "text-[#00ed64] border-emerald-400/20";
      case "Community":
        return "text-[#ff9100] border-amber-400/20";
      default:
        return "text-[#f06529] border-[#4b6edf]/20";
    }
  };

  return (
    <section
      ref={sectionRef}
      data-section
      className="min-h-screen py-24 px-6 relative overflow-hidden flex items-center"
    >
      <div className="absolute inset-0 opacity-5 bg-film-grain" />

      <div className="max-w-7xl mx-auto w-full">
        <h2
          className={`text-3xl md:text-6xl font-serif text-center mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          My {"{Tech}"} Stacks
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {credentials.map((credential, index) => {
            const Icon = credential.icon;
            return (
              <div
                key={index}
                className={`group relative transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-12"
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                <div className="relative bg-transparent rounded-xl p-6 border border-[#F5F3EF]/10 hover:border-[#4b6edf]/30 transition-all duration-500 hover:shadow-xl hover:shadow-[#4b6edf]/5 h-full">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#4b6edf]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-full bg-[#4b6edf]/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon
                          className={`w-6 h-6 ${getTypeColor(credential.type)}`}
                        />
                      </div>
                    </div>

                    <h3 className="text-lg font-serif mb-2 group-hover:text-[#4b6edf] transition-colors duration-300 leading-snug">
                      {credential.title}
                    </h3>

                    <p className="text-sm text-[#999999]/70 leading-relaxed">
                      {credential.organization}
                    </p>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#4b6edf]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Tools;
