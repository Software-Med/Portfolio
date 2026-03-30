import { useState, useEffect } from "react";

const Hero = () => {
  const [pixelOpacity, setPixelOpacity] = useState(1);
  const [textVisible, setTextVisible] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setPixelOpacity(0);
    }, 1500);

    const timer2 = setTimeout(() => {
      setTextVisible(true);
    }, 2000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <section
      data-section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4b6edf]/20 to-transparent" />
      </div>

      <div
        className="absolute inset-0 bg-dither-pattern transition-opacity "
        style={{ opacity: pixelOpacity }}
      />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div
          className={`transition-all duration-1000 ${
            textVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-sm font-mono text-[#4b6edf] tracking-widest mb-6 animate-pulse">
            <span className="py-2 rounded px-5 md:py-3 md:px-6 border mb-6">
              AKINSANYA SHERIFF
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif mb-6 tracking-tight">
            <span className="inline-block hover:text-[#4b6edf] transition-colors duration-500">
              Full Stack Developer
            </span>
          </h1>

          <div className="h-px w-48 bg-gradient-to-r from-transparent via-[#07a4c0] to-transparent mx-auto my-8" />

          <p className="text-lg md:text-2xl text-[#999999]/80 font-light max-w-3xl mx-auto leading-relaxed">
            <span className="inline-block hover:scale-105 transition-transform duration-300">
              {
                "{ Java Script, React, Next.js, Node.js, MongoDB, CSS, HTML... }"
              }
            </span>
            <span className="text-[16px] md:text-lg block mt-2 text-[#4b6edf] animate-pulse">
              Specializing in React & Next.js I leverage cutting-edge
              <br />
              technologies to bring web projects to life.
            </span>
          </p>
        </div>

        <div
          className={`mt-12 flex items-center justify-center gap-8 transition-all duration-1000 delay-500 ${
            textVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <a
            href="/AKINSANYA SHERIFF RESUME.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative text-[#000] font-mono text-sm tracking-wider transition-all duration-300 hover:bg-[#575656] border py-2 px-5 md:py-3 md:px-6 bg-[#4b6edf] rounded-4xl"
          >
            <span className="relative z-10 group-hover:text-[#F5F3EF] transition-colors duration-300">
              Resume
              <span className="inline-block ml-1 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">
                ↗
              </span>
            </span>
          </a>

          <span className="text-[#F5F3EF]/20 animate-pulse">|</span>

          <a
            href="https://github.com/Software-Med/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative text-[#4b6edf] font-mono text-sm tracking-wider transition-all duration-300"
          >
            <span className="relative z-10 group-hover:text-[#F5F3EF] transition-colors duration-300">
              GitHub
              <span className="inline-block ml-1 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">
                ↗
              </span>
            </span>
            <span className="absolute bottom-0 left-0 w-0 h-px bg-[#4b6edf] group-hover:w-full transition-all duration-300" />
          </a>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-10 bg-film-grain " />
        {/* animate-grain */}
      </div>
    </section>
  );
};

export default Hero;
