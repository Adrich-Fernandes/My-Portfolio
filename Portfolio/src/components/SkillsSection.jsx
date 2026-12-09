import React from "react";
import { motion } from "framer-motion";
import { Server, Database, Brain, Code2 } from "lucide-react";

const ICON_MAP = { Server, Database, Brain, Code2 };

const APPROACH_STEPS = [
  {
    step: "01",
    title: "Schema & System Design",
    desc: "Model relational (MySQL) and document (MongoDB) schemas around real domain workflows before writing endpoints.",
  },
  {
    step: "02",
    title: "API & Auth Hardening",
    desc: "Build Express.js REST APIs guarded by JWT/bcrypt or Clerk RBAC middleware for strict role-specific access.",
  },
  {
    step: "03",
    title: "AI & Media Pipelines",
    desc: "Integrate Google Gemini 2.5 Flash, Mammoth.js document parsing, and Cloudinary uploads for intelligent automation.",
  },
  {
    step: "04",
    title: "Containerize & Deploy",
    desc: "Ship responsive React.js frontends and containerized services across Microsoft Azure, Vercel, and Docker.",
  },
];

export default function SkillsSection({
  darkMode,
  themeColors,
  fadeInUp,
  staggerContainer,
  skillCategories,
}) {
  const glassStyle = {
    backgroundColor: darkMode ? "rgba(19, 27, 23, 0.56)" : "rgba(255, 255, 255, 0.68)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderColor: themeColors.border,
  };
  return (
    <section
      id="skills"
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
                03 / Approach &amp; Stack
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                Structured methodology, modern stack.
              </h2>
            </div>
            <p
              className="text-sm sm:text-base max-w-md leading-relaxed"
              style={{ color: themeColors.textSecondary }}
            >
              A repeatable four-stage engineering process paired with production-tested backend, database, and AI tooling.
            </p>
          </motion.div>

          {/* 4-Step Methodology Grid */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border rounded-[24px] overflow-hidden mb-14"
            style={glassStyle}
          >
            {APPROACH_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                variants={fadeInUp}
                className={`p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300 ${
                  idx < 3 ? "border-b lg:border-b-0 lg:border-r" : ""
                } ${idx === 0 || idx === 2 ? "sm:border-r" : ""}`}
                style={{ borderColor: themeColors.border }}
              >
                <div>
                  <span
                    className="font-mono-code text-xs inline-block px-2.5 py-1 rounded-md border mb-5"
                    style={{
                      borderColor: themeColors.border,
                      backgroundColor: themeColors.surfaceSubtle,
                      color: themeColors.textSecondary,
                    }}
                  >
                    Step {item.step}
                  </span>
                  <h3 className="font-display text-lg font-semibold mb-2.5 tracking-tight">
                    {item.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: themeColors.textSecondary }}
                  >
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Technical Stack Matrix */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {skillCategories.map((category, idx) => {
              const IconComponent = ICON_MAP[category.icon] || Server;
              return (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="p-6 sm:p-7 rounded-[24px] border transition-colors duration-300"
                  style={glassStyle}
                >
                  <div className="flex items-center gap-3.5 mb-5">
                    <div
                      className="w-10 h-10 rounded-xl border flex items-center justify-center"
                      style={{
                        borderColor: themeColors.border,
                        backgroundColor: themeColors.surfaceSubtle,
                        color: themeColors.textPrimary,
                      }}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -2 }}
                        className="font-mono-code text-xs px-3 py-1.5 rounded-full border cursor-default transition-colors duration-200"
                        style={{
                          borderColor: themeColors.border,
                          backgroundColor: themeColors.surfaceSubtle,
                          color: themeColors.textPrimary,
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
