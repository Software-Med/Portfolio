import { useEffect, useRef, useState } from "react";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // useEffect(() => {
  //   const observer = new IntersectionObserver(
  //     ([entry]) => setIsVisible(entry.isIntersecting),
  //     { threshold: 0.2 },
  //   );

  //   if (sectionRef.current) {
  //     observer.observe(sectionRef.current);
  //   }

  //   return () => observer.disconnect();
  // }, []);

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

  return (
    <section
      ref={sectionRef}
      data-section
      className="py-24 px-6 md:px-12 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5 bg-film-grain" />

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative aspect-square max-w-sm mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-[#4b6edf]/30 to-[#2D9596]/30 rounded-lg transform rotate-3" />
              <div className="absolute inset-0 bg-[#050505] rounded-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#4b6edf]/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src="./me.jpg"
                    alt="Akinsanya Sheriff"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div
            className={`transition-all duration-1000`}
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(32px)",
            }}
          >
            <h2 className="text-3xl md:text-4xl font-serif text-[#fff] mb-4">
              About {"<Me>"}
            </h2>
            <p className="lg:text-lg text-[#999999]/90 leading-relaxed">
              Software engineer with over{" "}
              <span className="text-[#e7e5e5]">3 years of experience</span>,
              Specializing in both{" "}
              <span className="text-[#e7e5e5]">
                front-end and backend developement{" "}
              </span>
              with{" "}
              <span className="text-[#e7e5e5]">
                {" "}
                React.js, Node.js and Next.js
              </span>{" "}
              .
            </p>

            <p className="lg:text-lg mt-3 text-[#999999]/90 leading-relaxed">
              I have a bachelor's degree in{" "}
              <span className="text-[#e7e5e5]">
                Pure and Applied Mathematics
              </span>
              , I am a passionate{" "}
              <span className="text-[#e7e5e5]"> full stack developer </span>{" "}
              with keen eye for design and a love for crafting seamless user
              experience, With a<span className="text-[#e7e5e5]"> strong </span>
              experience in{" "}
              <span className="text-[#e7e5e5]">HTML, CSS and Javascript</span> .
            </p>
          </div>

          <div
            className={`transition-all duration-1000 delay-200`}
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(32px)",
            }}
          ></div>
        </div>
      </div>
    </section>
  );
};

export default About;
