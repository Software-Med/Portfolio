import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

import {
  LuGithub as Github,
  LuInstagram as Instagram,
  LuLinkedin as Linkedin,
  LuTwitter as Twitter,
  LuMessageCircle as MessageCircle,
  LuMail as Mail,
} from "react-icons/lu"; // From Lucide

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isVisible, setIsVisible] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [ripples, setRipples] = useState([{ x: 0, y: 0, id: 0 }]);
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

  const handleInputClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();

    setRipples((prev) => [...prev, { x, y, id }]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
    }, 600);
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();

    // simple required check
    if (!formData.name || !formData.email || !formData.message) {
      setStatusMessage({ type: "error", text: "Please fill in all fields" });
      return;
    }

    // basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid email address",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("https://formspree.io/f/mvzvkebq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatusMessage({
          type: "success",
          text: "Message sent successfully!",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatusMessage({ type: "error", text: "Failed to send message." });
      }
    } catch (error) {
      console.error("Formspree error:", error);
      setStatusMessage({ type: "error", text: "Failed to send message." });
    } finally {
      setLoading(false);
    }

    setTimeout(() => setStatusMessage(null), 4000);
  };

  const socialLinks = [
    { icon: Github, url: "https://github.com/Software-Med/", label: "GitHub" },
    {
      icon: Linkedin,
      url: "https://www.linkedin.com/in/sheriff-adeniyi",
      label: "LinkedIn",
    },
    {
      icon: Twitter,
      url: "https://x.com/Xiaoprince23?t=g5xs7jXp4BYuL1kjk2TrsQ&s=09",
      label: "Twitter",
    },
    {
      icon: Instagram,
      url: "https://www.instagram.com/software_med?igsh=dnQ4MGZ4ZGZlazBi",
      label: "Instagram",
    },
    {
      icon: MessageCircle,
      url: "https://api.whatsapp.com/send/?phone=07032616370&text&type=phone_number&app_absent=0",
      label: "Whatsapp",
    },
  ];

  return (
    <section
      ref={sectionRef}
      data-section
      className="py-24 px-6 relative overflow-hidden"
    >
      {/* Static background */}
      <div className="absolute inset-0 opacity-5 bg-film-grain" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#4b6edf]/5 via-transparent to-[#2D9596]/5" />

      <div className="max-w-4xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-6xl font-serif mb-4">
            Let's [work] together
          </h2>
          <p className="text-lg text-[#F5F3EF]/60">
            Open to full-time, remote jobs or freeelance projects
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <label className="block text-sm  text-[#4b6edf] mb-2">
                  Name
                </label>
                <div className="relative overflow-hidden rounded">
                  {ripples.map((ripple) => (
                    <motion.div
                      key={ripple.id}
                      className="absolute w-2 h-2 bg-[#4b6edf]/30 rounded-full pointer-events-none"
                      style={{ left: ripple.x, top: ripple.y }}
                      initial={{ scale: 0, opacity: 1 }}
                      animate={{ scale: 40, opacity: 0 }}
                      transition={{ duration: 0.6 }}
                    />
                  ))}
                  <motion.input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    onClick={handleInputClick}
                    whileFocus={{ scale: 1.01 }}
                    className="w-full bg-[#1A1A1A] border border-[#F5F3EF]/10 rounded-xl px-4 py-3 text-[#F5F3EF] focus:border-[#4b6edf] focus:outline-none transition-all duration-300 relative"
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm  text-[#4b6edf] mb-2">
                  Email
                </label>
                <div className="relative overflow-hidden rounded">
                  <motion.input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    onClick={handleInputClick}
                    whileFocus={{ scale: 1.01 }}
                    className="w-full bg-[#1A1A1A] border border-[#F5F3EF]/10 rounded-xl px-4 py-3 text-[#F5F3EF] focus:border-[#4b6edf] focus:outline-none transition-all duration-300"
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm  text-[#4b6edf] mb-2">
                  Message
                </label>
                <div className="relative overflow-hidden rounded">
                  <motion.textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    onClick={handleInputClick}
                    whileFocus={{ scale: 1.01 }}
                    rows={5}
                    className="w-full bg-[#1A1A1A] border border-[#F5F3EF]/10 rounded-xl px-4 py-3 text-[#F5F3EF] focus:border-[#4b6edf] focus:outline-none transition-all duration-300 resize-none"
                  />
                </div>
              </div>

              {statusMessage && (
                <p
                  className={`text-sm font-mono ${
                    statusMessage.type === "success"
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {statusMessage.text}
                </p>
              )}

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                className={`w-full px-6 py-3 bg-[#4b6edf] text-[#0D0D0D] rounded font-mono text-sm hover:bg-[#050505] hover:text-[#4b6edf] transition-colors duration-300 relative overflow-hidden group ${loading ? "opacity-60 cursor-not-allowed" : ""}`}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                <span className="relative z-10">
                  {loading ? "Sending..." : "Send Message"}
                </span>
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info & Social */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-8">
              {/* Email */}
              <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                <h3 className="text-sm font-mono text-[#4b6edf] mb-3">EMAIL</h3>
                <a
                  href="mailto:phawaazakin@gmail.com"
                  className="flex items-center gap-3 text-[#F5F3EF]/80 hover:text-[#4b6edf] transition-colors duration-300"
                >
                  <Mail className="w-5 h-5" />
                  <span className="font-mono text-sm">
                    sheriffadeniyi23@gmail.com
                  </span>
                </a>
              </motion.div>

              {/* Social Links */}
              <div>
                <h3 className="text-sm font-mono text-[#4b6edf] mb-4">
                  CONNECT
                </h3>
                <div className="flex flex-wrap gap-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="group flex items-center gap-2 px-4 py-2 border border-[#F5F3EF]/10 rounded hover:border-[#4b6edf]/30 transition-colors duration-300"
                        aria-label={social.label}
                      >
                        <Icon className="w-5 h-5 text-[#F5F3EF]/60 group-hover:text-[#4b6edf] transition-colors duration-300" />
                        <span className="text-sm font-mono text-[#F5F3EF]/60 group-hover:text-[#F5F3EF] transition-colors duration-300">
                          {social.label}
                        </span>
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              {/* Location */}
              <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                <h3 className="text-sm font-mono text-[#4b6edf] mb-3">
                  LOCATION
                </h3>
                <p className="text-[#F5F3EF]/60 font-mono text-sm">
                  Everywhere
                </p>
              </motion.div>

              {/* Availability */}
              <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                <h3 className="text-sm font-mono text-[#4b6edf] mb-3">
                  AVAILABILITY
                </h3>
                <p className="text-[#F5F3EF]/60 font-mono text-sm">
                  Open to new opportunities
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 pt-8 border-t border-[#F5F3EF]/10 text-center"
        >
          <p className="text-sm font-mono text-[#F5F3EF]/40">
            © 2025 Akinsanya Sheriff.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
