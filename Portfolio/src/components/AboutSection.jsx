import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Server, Cpu, Database, Layers } from "lucide-react";

function AnimatedCounter({ target, suffix = "", decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(target * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
      {suffix}
    </span>
  );
}

const CAPABILITIES = [
  {
    index: "01.",
    icon: Server,
    title: "Backend & REST APIs",
    desc: "Designing modular Node.js and Express.js backends with clean middleware pipelines, JWT & bcrypt authentication, and Clerk role-based access control.",
    tags: ["Node.js", "Express.js", "JWT / Clerk RBAC"],
  },
  {
    index: "02.",
    icon: Cpu,
    title: "AI System Integration",
    desc: "Embedding Google Gemini 2.5 Flash and LLM APIs into real-world workflows—from ATS resume scoring engines to intelligent browser extensions.",
    tags: ["Gemini 2.5 Flash", "DOCX Parsing", "Prompt Engineering"],
  },
  {
    index: "03.",
    icon: Database,
    title: "Database & Cloud Ops",
    desc: "Structuring relational and document data models in MySQL and MongoDB, paired with Cloudinary media storage, Docker, and Azure / Vercel deployment.",
    tags: ["MongoDB", "MySQL", "Microsoft Azure"],
  },
  {
    index: "04.",
    icon: Layers,
    title: "3-Tier Product Delivery",
    desc: "Delivering multi-app ecosystems (customer storefronts, admin panels, and service dashboards) backed by unified APIs and responsive React.js interfaces.",
    tags: ["React.js", "Tailwind CSS", "System Design"],
  },
];

export default function AboutSection({
  darkMode,
  themeColors,
  fadeInUp,
  staggerContainer,
}) {
  const glassTileStyle = {
    backgroundColor: darkMode ? "rgba(19, 27, 23, 0.56)" : "rgba(255, 255, 255, 0.68)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderColor: darkMode ? "rgba(255, 255, 255, 0.09)" : "rgba(11, 17, 14, 0.08)",
  };

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          {/* Editorial Statement + Animated Stats (Openbrief About) */}
          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 mb-16 border-b items-end"
            style={{ borderColor: themeColors.border }}
          >
            <div className="lg:col-span-7">
              <span
                className="font-mono-code text-xs uppercase tracking-widest block mb-3"
                style={{ color: themeColors.textMuted }}
              >
                01 / Capabilities
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08]">
                Engineering clarity from{" "}
                <span style={{ color: darkMode ? themeColors.lime : themeColors.forest }}>
                  database to interface.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-4">
              {[
                { node: <AnimatedCounter target={10} suffix="+" />, label: "Projects Built" },
                { node: <AnimatedCounter target={8.05} decimals={2} />, label: "BCA CGPA" },
                { node: <AnimatedCounter target={3} suffix="-Tier" />, label: "Architectures" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-2xl border"
                  style={glassTileStyle}
                >
                  <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    {stat.node}
                  </div>
                  <div className="text-xs mt-1" style={{ color: themeColors.textSecondary }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 2x2 Frosted Glass Capability Tiles */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.index}
                  variants={fadeInUp}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="rounded-2xl border p-7 sm:p-8 flex flex-col justify-between group transition-colors duration-300"
                  style={glassTileStyle}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className="w-11 h-11 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        style={{
                          borderColor: themeColors.border,
                          backgroundColor: darkMode
                            ? "rgba(200, 241, 105, 0.12)"
                            : "rgba(28, 58, 43, 0.08)",
                          color: darkMode ? themeColors.lime : themeColors.forest,
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className="font-mono-code text-sm font-medium"
                        style={{ color: themeColors.textMuted }}
                      >
                        {cap.index}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold mb-3 tracking-tight">
                      {cap.title}
                    </h3>
                    <p
                      className="text-sm sm:text-base leading-relaxed mb-6"
                      style={{ color: themeColors.textSecondary }}
                    >
                      {cap.desc}
                    </p>
                  </div>

                  <div
                    className="flex flex-wrap gap-2 pt-4 border-t"
                    style={{ borderColor: themeColors.border }}
                  >
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-code text-xs px-3 py-1 rounded-full border"
                        style={{
                          borderColor: themeColors.border,
                          color: themeColors.textSecondary,
                          backgroundColor: darkMode
                            ? "rgba(255, 255, 255, 0.04)"
                            : "rgba(11, 17, 14, 0.04)",
                        }}
                      >
                        {tag}
                      </span>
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
