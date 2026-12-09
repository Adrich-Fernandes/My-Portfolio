import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ProjectsSection({
  darkMode,
  themeColors,
  fadeInUp,
  staggerContainer,
  projects,
}) {
  return (
    <section
      id="projects"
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
                02 / Selected Work
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                Case studies &amp; shipped systems.
              </h2>
            </div>
            <p
              className="text-sm sm:text-base max-w-md leading-relaxed"
              style={{ color: themeColors.textSecondary }}
            >
              Production-oriented full-stack applications highlighting API architecture, role-based security, and Gemini AI workflows.
            </p>
          </motion.div>

          {/* 2-Column Translucent Glass Case Study Grid */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8"
          >
            {projects.map((project, i) => {
              const indexLabel = String(i + 1).padStart(2, "0");
              const stackList = Array.isArray(project.stack) ? project.stack : [];
              const highlights = Array.isArray(project.highlights) ? project.highlights : [];

              return (
                <motion.article
                  key={project._id || project.title || i}
                  variants={fadeInUp}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 240, damping: 22 }}
                  className="rounded-[24px] border overflow-hidden flex flex-col group transition-colors duration-300"
                  style={{
                    backgroundColor: darkMode
                      ? "rgba(19, 27, 23, 0.58)"
                      : "rgba(255, 255, 255, 0.72)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    borderColor: darkMode
                      ? "rgba(255, 255, 255, 0.09)"
                      : "rgba(11, 17, 14, 0.08)",
                  }}
                >
                  {/* Visual Preview */}
                  <div
                    className="relative aspect-[16/10] overflow-hidden border-b"
                    style={{ borderColor: themeColors.border }}
                  >
                    <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{
                        filter: darkMode ? "brightness(0.82) contrast(1.05)" : "contrast(1.02)",
                      }}
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: darkMode
                          ? "linear-gradient(to top, rgba(11,17,14,0.72) 0%, transparent 55%)"
                          : "linear-gradient(to top, rgba(11,17,14,0.28) 0%, transparent 45%)",
                      }}
                    />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span
                        className="font-mono-code text-xs px-3 py-1 rounded-full border"
                        style={{
                          backgroundColor: darkMode
                            ? "rgba(11, 17, 14, 0.65)"
                            : "rgba(255, 255, 255, 0.78)",
                          backdropFilter: "blur(14px)",
                          WebkitBackdropFilter: "blur(14px)",
                          borderColor: themeColors.border,
                          color: themeColors.textPrimary,
                        }}
                      >
                        {indexLabel} — {project.category || "Full-Stack"}
                      </span>
                      {project.year && (
                        <span
                          className="font-mono-code text-xs px-3 py-1 rounded-full border"
                          style={{
                            backgroundColor: darkMode
                              ? "rgba(11, 17, 14, 0.65)"
                              : "rgba(255, 255, 255, 0.78)",
                            backdropFilter: "blur(14px)",
                            WebkitBackdropFilter: "blur(14px)",
                            borderColor: themeColors.border,
                            color: themeColors.textSecondary,
                          }}
                        >
                          {project.year}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h3 className="font-display text-2xl font-bold tracking-tight">
                          {project.title}
                        </h3>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} repository`}
                          className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-45"
                          style={{
                            backgroundColor: themeColors.lime,
                            color: themeColors.limeInk,
                          }}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>

                      <p
                        className="text-sm sm:text-base leading-relaxed mb-5"
                        style={{ color: themeColors.textSecondary }}
                      >
                        {project.desc}
                      </p>

                      {highlights.length > 0 && (
                        <ul className="space-y-1.5 mb-6">
                          {highlights.map((item, idx) => (
                            <li
                              key={idx}
                              className="text-xs sm:text-sm flex items-start gap-2.5"
                              style={{ color: themeColors.textSecondary }}
                            >
                              <span
                                className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                                style={{ backgroundColor: themeColors.lime }}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Tech Stack & Action */}
                    <div
                      className="pt-5 border-t flex flex-wrap items-center justify-between gap-3"
                      style={{ borderColor: themeColors.border }}
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {stackList.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-code text-[11px] px-2.5 py-1 rounded-full border"
                            style={{
                              borderColor: themeColors.border,
                              backgroundColor: darkMode
                                ? "rgba(255, 255, 255, 0.04)"
                                : "rgba(11, 17, 14, 0.04)",
                              color: themeColors.textSecondary,
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium inline-flex items-center gap-1 hover:underline"
                        style={{ color: themeColors.textPrimary }}
                      >
                        View Repository <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
