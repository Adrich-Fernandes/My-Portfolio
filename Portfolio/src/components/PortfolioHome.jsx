import React from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Sun, Moon, X, ArrowUpRight } from "lucide-react";

import HeroSection       from "./HeroSection";
import AboutSection      from "./AboutSection";
import ProjectsSection   from "./ProjectsSection";
import SkillsSection     from "./SkillsSection";
import ExperienceSection from "./ExperienceSection";
import ContactSection    from "./ContactSection";

const PortfolioHome = ({
  darkMode, toggleDarkMode, themeColors, glassCard, glassCardHover,
  fadeInUp, fadeInLeft, fadeInRight, scaleIn, staggerContainer,
  skillCategories, menuOpen, setMenuOpen, projects,
  handleScroll, handleSubmit, handleChange, formData, status
}) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const NAV_ITEMS = [
    { id: "about", label: "Capabilities" },
    { id: "projects", label: "Work" },
    { id: "skills", label: "Approach" },
    { id: "experience", label: "Experience" },
  ];

  return (
    <div
      className="min-h-screen transition-colors duration-500 relative overflow-x-hidden"
      style={{ backgroundColor: themeColors.bg, color: themeColors.textPrimary }}
    >
      {/* Top Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60]"
        style={{ scaleX, backgroundColor: themeColors.lime }}
      />

      {/* Ambient Atmospheric Glows (makes frosted-glass transparency visibly pop) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full blur-[130px]"
          style={{
            background: darkMode
              ? "radial-gradient(circle, rgba(200,241,105,0.14) 0%, rgba(31,61,46,0.22) 50%, transparent 75%)"
              : "radial-gradient(circle, rgba(200,241,105,0.28) 0%, rgba(28,58,43,0.10) 55%, transparent 75%)",
          }}
        />
        <motion.div
          animate={{ x: [0, -35, 0], y: [0, 35, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[40%] -right-40 w-[520px] h-[520px] rounded-full blur-[140px]"
          style={{
            background: darkMode
              ? "radial-gradient(circle, rgba(31,61,46,0.32) 0%, rgba(200,241,105,0.08) 55%, transparent 75%)"
              : "radial-gradient(circle, rgba(28,58,43,0.12) 0%, rgba(200,241,105,0.2) 55%, transparent 75%)",
          }}
        />
      </div>

      {/* Subtle Architectural Grid Backdrop */}
      <div
        className={`fixed inset-0 pointer-events-none z-0 ${
          darkMode ? "architectural-grid-dark" : "architectural-grid-light"
        }`}
        style={{
          maskImage: "radial-gradient(ellipse 85% 65% at 50% 0%, #000 50%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 85% 65% at 50% 0%, #000 50%, transparent 100%)",
        }}
      />

      {/* ── FLOATING GLASS PILL NAVBAR (Openbrief Style) ── */}
      <header className="fixed top-4 left-0 w-full z-50 px-4 sm:px-6 pointer-events-none">
        <motion.div
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto h-14 px-3 sm:px-4 rounded-full border flex items-center justify-between pointer-events-auto transition-colors duration-300"
          style={{
            backgroundColor: darkMode
              ? "rgba(19, 27, 23, 0.62)"
              : "rgba(255, 255, 255, 0.72)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            borderColor: darkMode
              ? "rgba(255, 255, 255, 0.10)"
              : "rgba(11, 17, 14, 0.09)",
            boxShadow: darkMode
              ? "0 12px 40px rgba(0, 0, 0, 0.35)"
              : "0 12px 32px rgba(11, 17, 14, 0.07)",
          }}
        >
          {/* Logo Mark + Dot */}
          <button
            onClick={() => handleScroll("home")}
            className="flex items-center gap-2.5 pl-1.5 group text-left"
          >
            <span className="font-display font-bold text-sm sm:text-base tracking-tight flex items-center gap-1.5">
              Adrich
              <span
                className="w-2 h-2 rounded-full inline-block transition-transform duration-300 group-hover:scale-125"
                style={{ backgroundColor: themeColors.lime }}
              />
            </span>
          </button>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScroll(item.id)}
                className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200"
                style={{ color: themeColors.textSecondary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = themeColors.textPrimary;
                  e.currentTarget.style.backgroundColor = darkMode
                    ? "rgba(255,255,255,0.08)"
                    : "rgba(11,17,14,0.06)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = themeColors.textSecondary;
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2">
            <motion.button
              whileHover={{ rotate: 18 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleDarkMode}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-full flex items-center justify-center border transition-colors duration-200"
              style={{
                borderColor: themeColors.border,
                color: themeColors.textPrimary,
                backgroundColor: darkMode
                  ? "rgba(255,255,255,0.05)"
                  : "rgba(11,17,14,0.04)",
              }}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleScroll("contact")}
              className="group pl-4 pr-1.5 py-1.5 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2.5 transition-colors"
              style={{
                backgroundColor: darkMode ? themeColors.forestHover : themeColors.forest,
                color: "#f4f3ee",
              }}
            >
              <span>Let’s talk</span>
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:rotate-45"
                style={{ backgroundColor: themeColors.lime, color: themeColors.limeInk }}
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </motion.button>
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              aria-label="Toggle color theme"
              className="w-8 h-8 rounded-full flex items-center justify-center border"
              style={{ borderColor: themeColors.border, color: themeColors.textPrimary }}
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="w-8 h-8 rounded-full flex flex-col items-center justify-center gap-1 border"
              style={{ borderColor: themeColors.border }}
            >
              <span className="block w-3.5 h-[1.5px]" style={{ backgroundColor: themeColors.textPrimary }} />
              <span className="block w-3.5 h-[1.5px]" style={{ backgroundColor: themeColors.textPrimary }} />
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/55 z-50 backdrop-blur-md"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 h-full w-72 z-50 border-l flex flex-col justify-between p-6"
              style={{
                backgroundColor: darkMode ? "rgba(11, 17, 14, 0.92)" : "rgba(244, 243, 238, 0.94)",
                backdropFilter: "blur(24px)",
                borderColor: themeColors.border,
              }}
            >
              <div>
                <div
                  className="flex justify-between items-center pb-5 border-b"
                  style={{ borderColor: themeColors.border }}
                >
                  <span className="font-display font-semibold text-base">Menu</span>
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="p-1.5 rounded-full border"
                    style={{ borderColor: themeColors.border, color: themeColors.textPrimary }}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-col gap-2 mt-6">
                  {[...NAV_ITEMS, { id: "contact", label: "Contact" }].map((item, i) => (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => handleScroll(item.id)}
                      className="text-left py-3 px-3 rounded-xl text-base font-medium transition-colors"
                      style={{ color: themeColors.textPrimary }}
                    >
                      {item.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              <a
                href="/Adrich-Fernandes.pdf?v=3"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full text-sm font-medium flex items-center justify-center gap-2"
                style={{
                  backgroundColor: themeColors.lime,
                  color: themeColors.limeInk,
                }}
              >
                Download Resume <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── MAIN SECTIONS ── */}
      <main className="relative z-10">
        <HeroSection
          darkMode={darkMode}
          themeColors={themeColors}
          fadeInUp={fadeInUp}
          scaleIn={scaleIn}
          staggerContainer={staggerContainer}
          handleScroll={handleScroll}
        />

        <AboutSection
          darkMode={darkMode}
          themeColors={themeColors}
          glassCardHover={glassCardHover}
          fadeInUp={fadeInUp}
          staggerContainer={staggerContainer}
        />

        <ProjectsSection
          darkMode={darkMode}
          themeColors={themeColors}
          glassCard={glassCard}
          fadeInUp={fadeInUp}
          staggerContainer={staggerContainer}
          projects={projects}
        />

        <SkillsSection
          darkMode={darkMode}
          themeColors={themeColors}
          fadeInUp={fadeInUp}
          staggerContainer={staggerContainer}
          skillCategories={skillCategories}
        />

        <ExperienceSection
          darkMode={darkMode}
          themeColors={themeColors}
          fadeInUp={fadeInUp}
          fadeInLeft={fadeInLeft}
          fadeInRight={fadeInRight}
          staggerContainer={staggerContainer}
        />

        <ContactSection
          darkMode={darkMode}
          themeColors={themeColors}
          fadeInUp={fadeInUp}
          fadeInLeft={fadeInLeft}
          fadeInRight={fadeInRight}
          staggerContainer={staggerContainer}
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          status={status}
        />
      </main>

      {/* ── EDITORIAL FOOTER ── */}
      <footer
        className="relative z-10 border-t"
        style={{ borderColor: themeColors.border }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="font-display font-semibold text-sm flex items-center gap-1.5">
              Adrich Fernandes
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: themeColors.lime }} />
            </span>
            <span className="text-xs" style={{ color: themeColors.textMuted }}>
              • Backend &amp; AI Systems Developer
            </span>
          </div>
          <p className="text-xs font-mono-code" style={{ color: themeColors.textMuted }}>
            © {new Date().getFullYear()} Adrich Fernandes. Kumta, Karnataka.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PortfolioHome;
