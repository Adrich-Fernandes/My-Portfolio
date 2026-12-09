import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { Github, Linkedin } from "./SocialIcons";

const MARQUEE_ITEMS = [
  "Node.js",
  "Express.js",
  "RESTful APIs",
  "React.js",
  "MongoDB",
  "MySQL",
  "Google Gemini 2.5 Flash",
  "JWT & Clerk RBAC",
  "Microsoft Azure",
  "Docker",
  "Tailwind CSS",
  "Python",
];

const HERO_WORDS = ["Architecting", "scalable", "backends", "&", "AI-integrated", "systems."];

export default function HeroSection({
  darkMode,
  themeColors,
  handleScroll,
}) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);

  const socials = [
    { href: "https://github.com/Adrich-Fernandes", label: "GitHub", icon: <Github className="w-4 h-4" /> },
    { href: "https://www.linkedin.com/in/adrich-fernandes-b14b2034b/", label: "LinkedIn", icon: <Linkedin className="w-4 h-4" /> },
    { href: "mailto:adrichancyfernandes@gmail.com", label: "Email", icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <section id="home" className="pt-24 sm:pt-28 pb-8 px-3 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* ── OPENBRIEF HERO CARD ── */}
        <motion.div
          ref={cardRef}
          style={{
            scale: cardScale,
            borderColor: darkMode ? "rgba(255,255,255,0.10)" : "rgba(11,17,14,0.08)",
          }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[28px] overflow-hidden border min-h-[540px] sm:min-h-[600px] flex flex-col justify-between p-6 sm:p-10 lg:p-14"
        >
          {/* Parallax Atmospheric Background Image + Shade */}
          <motion.div
            style={{ y: bgY, scale: bgScale }}
            className="absolute inset-0 z-0 pointer-events-none"
          >
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=80"
              alt="Systems architecture backdrop"
              className="w-full h-full object-cover"
              style={{
                filter: darkMode
                  ? "brightness(0.32) saturate(0.55) contrast(1.1)"
                  : "brightness(0.45) saturate(0.45) contrast(1.05)",
              }}
            />
          </motion.div>

          {/* Translucent Forest Gradient Shade */}
          <div
            className="absolute inset-0 z-0 pointer-events-none"
            style={{
              background: darkMode
                ? "linear-gradient(135deg, rgba(11,17,14,0.92) 0%, rgba(19,27,23,0.78) 55%, rgba(28,58,43,0.68) 100%)"
                : "linear-gradient(135deg, rgba(15,30,23,0.88) 0%, rgba(28,58,43,0.78) 55%, rgba(31,61,46,0.68) 100%)",
            }}
          />

          {/* Top Row: Eyebrow + Social Pills */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 mb-10">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="font-mono-code text-xs uppercase tracking-widest px-3.5 py-1.5 rounded-full border"
              style={{
                color: "#edf1ea",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                borderColor: "rgba(255, 255, 255, 0.14)",
              }}
            >
              Adrich Fernandes — Backend &amp; AI Engineer
            </motion.span>

            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  whileHover={{ y: -2, scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  href={s.href}
                  aria-label={s.label}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border flex items-center justify-center transition-colors duration-200"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    borderColor: "rgba(255, 255, 255, 0.14)",
                    color: "#f4f3ee",
                  }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Main Content Grid: Intro (Left) + Frosted Availability Card (Right) */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            {/* Left Intro */}
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-bold leading-[1.04] tracking-tight text-[#f4f3ee] mb-6 flex flex-wrap gap-x-3 gap-y-1">
                {HERO_WORDS.map((word, idx) => (
                  <span key={idx} className="overflow-hidden inline-block">
                    <motion.span
                      className="inline-block"
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.15 + idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        color: idx >= 4 ? "#c8f169" : "#f4f3ee",
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="text-sm sm:text-lg leading-relaxed max-w-xl mb-8"
                style={{ color: "rgba(244, 243, 238, 0.78)" }}
              >
                Specializing in Node.js, Express.js, RESTful APIs, and Google Gemini 2.5 Flash integrations —
                backed by MongoDB, MySQL, JWT/Clerk RBAC, and Microsoft Azure deployment.
              </motion.p>

              {/* Hero CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-3.5"
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleScroll("projects")}
                  className="group pl-5 pr-2 py-2 rounded-full text-sm font-medium inline-flex items-center gap-3 transition-colors"
                  style={{
                    backgroundColor: "#f4f3ee",
                    color: "#0f1e17",
                  }}
                >
                  <span>Explore work</span>
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:rotate-45"
                    style={{ backgroundColor: themeColors.lime, color: themeColors.limeInk }}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </motion.button>

                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href="/Adrich-Fernandes.pdf?v=3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-full text-sm font-medium inline-flex items-center gap-2 border transition-colors"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.10)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    borderColor: "rgba(255, 255, 255, 0.22)",
                    color: "#f4f3ee",
                  }}
                >
                  <span>Resume PDF</span>
                  <Download className="w-4 h-4" />
                </motion.a>
              </motion.div>
            </div>

            {/* Right Frosted-Glass Availability Card (Openbrief Signature) */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="lg:col-span-5 rounded-2xl border p-5 sm:p-6 transition-transform duration-300"
              style={{
                backgroundColor: "rgba(19, 27, 23, 0.56)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                borderColor: "rgba(255, 255, 255, 0.14)",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.28)",
              }}
            >
              {/* Row / Open */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <span
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: themeColors.lime, color: themeColors.limeInk }}
                >
                  <span className="relative flex h-2 w-2">
                    <span
                      className="status-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                      style={{ backgroundColor: themeColors.limeInk }}
                    />
                    <span
                      className="relative inline-flex rounded-full h-2 w-2"
                      style={{ backgroundColor: themeColors.limeInk }}
                    />
                  </span>
                  Open
                </span>
                <span className="font-mono-code text-xs" style={{ color: "rgba(244,243,238,0.7)" }}>
                  Kumta, Karnataka
                </span>
              </div>

              <h2 className="font-display text-lg font-semibold text-[#f4f3ee] mb-1">
                Available for Backend &amp; AI Roles
              </h2>
              <p className="text-xs leading-relaxed mb-4" style={{ color: "rgba(244,243,238,0.7)" }}>
                BCA (2023–2026) • CGPA 8.05/10 • Unified Mentor MERN Intern
              </p>

              {/* Divider */}
              <div className="h-[1px] w-full mb-4" style={{ backgroundColor: "rgba(255,255,255,0.12)" }} />

              {/* Row / Start a conversation */}
              <button
                onClick={() => handleScroll("contact")}
                className="w-full flex items-center justify-between text-sm font-medium text-[#f4f3ee] group"
              >
                <span>Start a conversation</span>
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1"
                  style={{ backgroundColor: "rgba(255,255,255,0.12)" }}
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#c8f169]" />
                </span>
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Edge-Faded Tech Stack Ticker */}
      <div
        className="max-w-6xl mx-auto mt-8 py-3 overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-6 px-4 text-xs sm:text-sm font-mono-code whitespace-nowrap"
              style={{ color: themeColors.textSecondary }}
            >
              <span>{item}</span>
              <span style={{ color: themeColors.lime }}>•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
