import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, Briefcase } from "lucide-react";
import unifiedMentorLogo from "../assets/unifiedmentor.png";

const FEATURED_LINKS = [
  {
    title: "GreenNest",
    desc: "3-tier plant e-commerce & gardening services platform with Clerk RBAC.",
    link: "https://github.com/Adrich-Fernandes/GreenNest",
  },
  {
    title: "RentEase",
    desc: "MERN rental marketplace with real-time order tracking & role management.",
    link: "https://github.com/Adrich-Fernandes/RENT_EASY",
  },
];

export default function ExperienceSection({
  darkMode,
  themeColors,
  fadeInUp,
  staggerContainer,
}) {
  const glassStyle = {
    backgroundColor: darkMode ? "rgba(19, 27, 23, 0.56)" : "rgba(255, 255, 255, 0.68)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderColor: themeColors.border,
  };
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 border-t"
      style={{ borderColor: themeColors.border }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          {/* Section Header */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b"
            style={{ borderColor: themeColors.border }}
          >
            <div>
              <span
                className="font-mono-code text-xs uppercase tracking-widest block mb-3"
                style={{ color: themeColors.textMuted }}
              >
                04 / Experience &amp; Education
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                Background &amp; credentials.
              </h2>
            </div>
            <p
              className="text-sm sm:text-base max-w-md leading-relaxed"
              style={{ color: themeColors.textSecondary }}
            >
              Hands-on MERN stack internship experience paired with a strong academic foundation in computer applications.
            </p>
          </motion.div>

          {/* Experience Row */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="rounded-[24px] border p-6 sm:p-8 mb-6"
            style={glassStyle}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Meta */}
              <div className="lg:col-span-4 flex items-start gap-4">
                <div
                  className="w-14 h-14 rounded-xl overflow-hidden border flex-shrink-0"
                  style={{ borderColor: themeColors.border }}
                >
                  <img
                    src={unifiedMentorLogo}
                    alt="Unified Mentor"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span
                    className="inline-flex items-center gap-1.5 font-mono-code text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border mb-2"
                    style={{
                      borderColor: themeColors.border,
                      backgroundColor: themeColors.surfaceSubtle,
                      color: themeColors.textSecondary,
                    }}
                  >
                    <Briefcase className="w-3 h-3" /> Internship
                  </span>
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    Unified Mentor
                  </h3>
                  <p
                    className="font-mono-code text-xs mt-1"
                    style={{ color: themeColors.textMuted }}
                  >
                    Oct 2025 – Nov 2025
                  </p>
                </div>
              </div>

              {/* Right Details */}
              <div className="lg:col-span-8 space-y-5">
                <div>
                  <h4 className="font-display text-lg font-semibold mb-2">
                    MERN Stack Developer Intern
                  </h4>
                  <p
                    className="text-sm sm:text-base leading-relaxed"
                    style={{ color: themeColors.textSecondary }}
                  >
                    Developed a Product Management Dashboard using the MERN stack enabling adding and viewing
                    product details via a form and data table. Built RESTful APIs with Node.js and Express.js,
                    integrated MongoDB for data persistence, and designed a responsive React-based user interface.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {FEATURED_LINKS.map((item) => (
                    <a
                      key={item.title}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-4 rounded-xl border transition-colors duration-200 flex flex-col justify-between gap-2"
                      style={{
                        borderColor: themeColors.border,
                        backgroundColor: themeColors.surfaceSubtle,
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display font-semibold text-sm">
                          {item.title}
                        </span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <p
                        className="text-xs leading-relaxed"
                        style={{ color: themeColors.textSecondary }}
                      >
                        {item.desc}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Education Row */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="rounded-[24px] border p-6 sm:p-8"
            style={glassStyle}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-4 flex items-start gap-4">
                <div
                  className="w-14 h-14 rounded-xl border flex items-center justify-center flex-shrink-0"
                  style={{
                    borderColor: themeColors.border,
                    backgroundColor: themeColors.surfaceSubtle,
                    color: themeColors.textPrimary,
                  }}
                >
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span
                    className="font-mono-code text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border inline-block mb-2"
                    style={{
                      borderColor: themeColors.border,
                      backgroundColor: themeColors.surfaceSubtle,
                      color: themeColors.textSecondary,
                    }}
                  >
                    Education
                  </span>
                  <h3 className="font-display text-lg font-bold tracking-tight">
                    Bachelor of Computer Application
                  </h3>
                  <p
                    className="font-mono-code text-xs mt-1"
                    style={{ color: themeColors.textMuted }}
                  >
                    2023 – 2026
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-base">
                    Dr. A.V. Baliga College of Arts and Science
                  </p>
                  <p
                    className="text-sm mt-0.5"
                    style={{ color: themeColors.textSecondary }}
                  >
                    Karnataka University Dharwad • Kumta, Karnataka
                  </p>
                </div>
                <div
                  className="px-4 py-2 rounded-xl border font-mono-code text-sm font-medium w-fit"
                  style={{
                    borderColor: themeColors.borderStrong,
                    backgroundColor: themeColors.surfaceSubtle,
                  }}
                >
                  CGPA: 8.05 / 10
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
