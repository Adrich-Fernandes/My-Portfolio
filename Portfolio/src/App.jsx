import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import ProjectAdmin from "./components/Admin";
import PortfolioHome from "./components/PortfolioHome";
import { loadProjects } from "./data/projects";
import { fetchProjects, submitContactMessage } from "./lib/api";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("skills");
  const [darkMode, setDarkMode] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState("idle");
  const [projects, setProjects] = useState(loadProjects);

  useEffect(() => {
    let active = true;
    fetchProjects()
      .then((apiProjects) => {
        if (active && Array.isArray(apiProjects) && apiProjects.length > 0) {
          setProjects(apiProjects);
        }
      })
      .catch(() => {
        // Fallback to localStorage / initialProjects when backend or MongoDB is offline
      });
    return () => {
      active = false;
    };
  }, []);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactEmail = "adrichancyfernandes@gmail.com";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const result = await submitContactMessage(formData);
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const glassCard = darkMode
    ? "bg-[#131b17] border border-[#24312a] rounded-2xl"
    : "bg-white border border-[#dde0d5] rounded-2xl shadow-[0_1px_3px_rgba(11,17,14,0.04)]";

  const glassCardHover = `${glassCard} transition-all duration-300 ${
    darkMode
      ? "hover:border-[#c8f169]/40 hover:bg-[#19231e]"
      : "hover:border-[#1c3a2b]/35 hover:shadow-[0_12px_32px_rgba(11,17,14,0.06)]"
  }`;

  // Framer / Openbrief Editorial Animation Variants
  const easeCurve = [0.22, 1, 0.36, 1];

  const fadeInUp = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easeCurve } }
  };

  const fadeInLeft = {
    initial: { opacity: 0, x: -24 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.65, ease: easeCurve } }
  };

  const fadeInRight = {
    initial: { opacity: 0, x: 24 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.65, ease: easeCurve } }
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.94 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: easeCurve } }
  };

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05
      }
    }
  };

  const staggerFast = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.03
      }
    }
  };

  const skillCategories = [
    {
      title: "Backend & APIs",
      icon: "Server",
      skills: ["Node.js", "Express.js", "RESTful APIs", "JWT Auth", "Clerk RBAC", "Middleware", "Nodemailer"]
    },
    {
      title: "Languages & Frontend",
      icon: "Code2",
      skills: ["JavaScript (ES6+)", "Python", "React.js", "Tailwind CSS", "HTML5"]
    },
    {
      title: "Database & Cloud",
      icon: "Database",
      skills: ["MongoDB", "MySQL", "Microsoft Azure", "Cloudinary", "Vercel"]
    },
    {
      title: "AI & DevOps Tools",
      icon: "Brain",
      skills: ["Google Gemini 2.5 Flash", "Prompt Engineering", "Docker", "Git & GitHub", "Postman", "VS Code"]
    }
  ];

  const themeColors = {
    bg: darkMode ? "#0b110e" : "#f4f3ee",
    surface: darkMode ? "#131b17" : "#ffffff",
    surfaceSubtle: darkMode ? "#19231e" : "#e8eae1",
    textPrimary: darkMode ? "#f4f3ee" : "#0b110e",
    textSecondary: darkMode ? "#a0aca4" : "#56645c",
    textMuted: darkMode ? "#7f8c84" : "#56635b",
    accent: darkMode ? "#c8f169" : "#1c3a2b",
    accentHover: darkMode ? "#b5df56" : "#1f3d2e",
    accentInverse: darkMode ? "#0f1e17" : "#f4f3ee",
    lime: "#c8f169",
    limeInk: "#0f1e17",
    forest: "#1c3a2b",
    forestHover: "#1f3d2e",
    emerald: "#c8f169",
    navBg: darkMode ? "rgba(11, 17, 14, 0.82)" : "rgba(244, 243, 238, 0.85)",
    cardBg: darkMode ? "#131b17" : "#ffffff",
    border: darkMode ? "#24312a" : "#dde0d5",
    borderStrong: darkMode ? "#33453b" : "#c5cabd",
  };

  return (
    <Routes>
      <Route path="/" element={
        <PortfolioHome
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          themeColors={themeColors}
          glassCard={glassCard}
          glassCardHover={glassCardHover}
          fadeInUp={fadeInUp}
          fadeInLeft={fadeInLeft}
          fadeInRight={fadeInRight}
          scaleIn={scaleIn}
          staggerContainer={staggerContainer}
          staggerFast={staggerFast}
          skillCategories={skillCategories}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          formData={formData}
          handleChange={handleChange}
          status={status}
          handleSubmit={handleSubmit}
          handleScroll={handleScroll}
          contactEmail={contactEmail}
          projects={projects}
        />
      } />
      <Route
        path="/admin"
        element={
          <ProjectAdmin
            darkMode={darkMode}
            themeColors={themeColors}
            glassCard={glassCard}
            projects={projects}
            setProjects={setProjects}
          />
        }
      />
    </Routes>
  );
}
