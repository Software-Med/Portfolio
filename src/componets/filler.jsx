import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SiCircle } from "react-icons/si";

const workExperience = [
  {
    role: "News Aggregator (Med News)",
    company:
      "Challenge: Preventing excessive API calls and UI 'jitter' while the user types in the search bar.",
    period: "Present",
    description:
      " Implemented a custom debounce function to delay the execution of the search logic until the user finished typing, significantly reducing server load and improving UI responsiveness.",
  },
  {
    role: "E-Commerce Platform (i-Sale)",
    company:
      "Challenge: Managing a complex global state for the shopping cart and simulated checkout without losing data during navigation.",
    period: "Jul 2024 � Mar 2025",
    description:
      " Utilized React Context API (or Redux) to maintain a single source of truth for the cart state, ensuring seamless transitions between product browsing and the checkout flow.",
  },
  {
    role: "i-Sale Backend (The API)",
    company:
      "Challenge: Handling Cross-Origin Resource Sharing (CORS) issues and ensuring fast delivery of product data to the frontend.",
    period: "Jul 2024 � Mar 2025",
    description:
      " Built a RESTful API with Express.js, configuring optimized middleware and structured JSON responses to provide a scalable and reliable data source for the client application.",
  },
  {
    role: "Quiz Platform (Med Quiz)",
    company:
      "Challenge: Building an interactive user experience that handles real-time feedback and category filtering efficiently.",
    period: "2023",
    description:
      " Engineered a dynamic conditional rendering system in React that updates the UI based on user selection, allowing for a smooth and uninterrupted testing environment.",
  },
];

const Experience = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const cardHoverVariants = {
    rest: { scale: 1 },
    hover: {
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      data-section
      className="py-24 px-6 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5 bg-film-grain" />

      <div className="max-w-4xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 48 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl md:text-6xl font-serif text-center mb-4"
        >
          Problem Solver {"<code>"}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 48 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-center md:text-lg text-[#F5F3EF]/60 mb-16"
        >
          Some of the key technical challenges and my solutions
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="space-y-12"
        >
          {workExperience.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover="hover"
              initial="rest"
              className="group relative"
            >
              <motion.div variants={cardHoverVariants} className="relative">
                {/* Mobile Layout */}
                <div className="md:hidden border-l-2 border-[#4b6edf]/30 pl-4 hover:border-[#4b6edf] transition-colors duration-300">
                  <div className="mb-4">
                    <SiCircle />
                  </div>
                  <motion.h3
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.3 }}
                    className="text-xl font-serif text-[#F5F3EF] group-hover:text-[#4b6edf] transition-colors duration-300 mb-1"
                  >
                    {item.role}
                  </motion.h3>
                  <p className="text-sm text-[#F5F3EF]/80 font-mono mb-2">
                    {item.company}
                  </p>
                  <p className="text-base max-w-2xl">
                    Solution:
                    <span className="text-[15px] text-[#F5F3EF]/60 leading-relaxed">
                      {item.description}
                    </span>
                  </p>
                </div>

                {/* Desktop Layout */}
                <div className="hidden md:flex items-stat gap-8 border-l-2 border-[#4b6edf]/30 pl-6 hover:border-[#4b6edf] transition-colors duration-300">
                  <div>
                    <SiCircle />
                  </div>

                  <div className="fl">
                    <motion.h3
                      whileHover={{ x: 8 }}
                      transition={{ duration: 0.3 }}
                      className="text-xl font-serif text-[#F5F3EF] group-hover:text-[#4b6edf] transition-colors duration-300 mb-1"
                    >
                      {item.role}
                    </motion.h3>
                    <p className="text-base text-[#F5F3EF]/80 font-mono mb-2">
                      {item.company}
                    </p>
                    <p className="text-base max-w-2xl">
                      Solution:
                      <span className="text-[15px] text-[#F5F3EF]/60 leading-relaxed">
                        {item.description}
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline decoration */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 pt-12 border-t border-[#F5F3EF]/10"
        >
          <div className="text-center">
            <p className="text-sm font-mono text-[#F5F3EF]/50">
              Currently open to new opportunities
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
