import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Plus,
  Trash2,
  ExternalLink,
  Save,
  Download,
  CheckCircle2,
  Database,
  Mail,
  FolderKanban
} from "lucide-react";
import { Link } from "react-router-dom";
import { loadProjects } from "../data/projects";
import {
  createProject,
  deleteContactMessage,
  deleteProject,
  fetchContactMessages,
  fetchHealth,
  fetchProjects,
  toggleMessageRead
} from "../lib/api";

function ProjectAdmin({ darkMode, themeColors, glassCard, projects: sharedProjects, setProjects: setSharedProjects }) {
  const [localProjects, setLocalProjects] = useState(loadProjects);
  const projects = sharedProjects ?? localProjects;
  const setProjects = setSharedProjects ?? setLocalProjects;

  const [activeSection, setActiveSection] = useState("projects");
  const [dbConnected, setDbConnected] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newProject, setNewProject] = useState({
    title: "",
    desc: "",
    link: "",
    img: ""
  });
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let active = true;

    async function loadFromApi() {
      try {
        const health = await fetchHealth();
        const connected = health.db === "connected";
        if (!active) return;
        setDbConnected(connected);

        if (connected) {
          const [apiProjects, apiMessages] = await Promise.all([
            fetchProjects(),
            fetchContactMessages()
          ]);
          if (!active) return;
          setProjects(apiProjects);
          setMessages(apiMessages);
        }
      } catch {
        if (active) setDbConnected(false);
      }
    }

    loadFromApi();
    return () => {
      active = false;
    };
  }, [setProjects]);

  const saveToLocalStorage = (updatedProjects) => {
    localStorage.setItem("portfolio_projects", JSON.stringify(updatedProjects));
    setProjects(updatedProjects);
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (dbConnected) {
      try {
        const saved = await createProject(newProject);
        const updated = [saved, ...projects];
        saveToLocalStorage(updated);
        setNewProject({ title: "", desc: "", link: "", img: "" });
        setStatus("success");
        setTimeout(() => setStatus("idle"), 3000);
        return;
      } catch (err) {
        setErrorMsg(err.message || "Failed to save project to MongoDB");
        return;
      }
    }

    const updated = [newProject, ...projects];
    saveToLocalStorage(updated);
    setNewProject({ title: "", desc: "", link: "", img: "" });
    setStatus("success");
    setTimeout(() => setStatus("idle"), 3000);
  };

  const handleDeleteProject = async (project, index) => {
    setErrorMsg("");
    if (dbConnected && project._id) {
      try {
        await deleteProject(project._id);
      } catch (err) {
        setErrorMsg(err.message || "Failed to delete project from MongoDB");
        return;
      }
    }
    const updated = projects.filter((_, i) => i !== index);
    saveToLocalStorage(updated);
  };

  const handleToggleRead = async (msg) => {
    try {
      const updated = await toggleMessageRead(msg._id, !msg.read);
      setMessages((prev) => prev.map((m) => (m._id === msg._id ? updated : m)));
    } catch (err) {
      setErrorMsg(err.message || "Failed to update message");
    }
  };

  const handleDeleteMessage = async (id) => {
    try {
      await deleteContactMessage(id);
      setMessages((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      setErrorMsg(err.message || "Failed to delete message");
    }
  };

  const exportCode = () => {
    const clean = projects.map(({ title, desc, link, img }) => ({ img, title, desc, link }));
    const code = `export const initialProjects = ${JSON.stringify(clean, null, 2)};`;
    navigator.clipboard.writeText(code);
    alert("Project data code copied to clipboard! You can paste this into src/data/projects.js for permanent update.");
  };

  return (
    <div className="min-h-screen p-6 md:p-12" style={{ background: themeColors.bg, color: themeColors.textPrimary }}>
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 rounded-xl transition duration-300"
            style={{ background: themeColors.cardBg, border: `1px solid ${themeColors.border}`, color: themeColors.accent }}
          >
            <ArrowLeft className="w-5 h-5" /> Back to Portfolio
          </Link>

          <div className="flex items-center gap-3">
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{
                background: dbConnected ? "rgba(34,197,94,0.15)" : "rgba(251,191,36,0.15)",
                color: dbConnected ? "#4ade80" : "#fbbf24",
                border: `1px solid ${dbConnected ? "rgba(34,197,94,0.35)" : "rgba(251,191,36,0.35)"}`
              }}
            >
              <Database className="w-3.5 h-3.5" />
              {dbConnected ? "MongoDB Connected" : "Local Fallback (API offline)"}
            </span>
            <h1 className="text-3xl font-bold" style={{ color: themeColors.accent }}>Admin Panel</h1>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex gap-3 mb-8">
          <button
            type="button"
            onClick={() => setActiveSection("projects")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition"
            style={{
              background: activeSection === "projects" ? `linear-gradient(135deg, ${themeColors.accentHover}, ${themeColors.accent})` : themeColors.cardBg,
              color: activeSection === "projects" ? (darkMode ? "#0c1a2e" : "#ffffff") : themeColors.textPrimary,
              border: `1px solid ${themeColors.border}`
            }}
          >
            <FolderKanban className="w-4 h-4" /> Projects ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveSection("messages")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition"
            style={{
              background: activeSection === "messages" ? `linear-gradient(135deg, ${themeColors.accentHover}, ${themeColors.accent})` : themeColors.cardBg,
              color: activeSection === "messages" ? (darkMode ? "#0c1a2e" : "#ffffff") : themeColors.textPrimary,
              border: `1px solid ${themeColors.border}`
            }}
          >
            <Mail className="w-4 h-4" /> Messages ({messages.length})
          </button>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            {errorMsg}
          </div>
        )}

        {activeSection === "projects" ? (
          <>
            <h2 className="text-2xl font-bold mb-8" style={{ color: themeColors.accent }}>Project Manager</h2>
            <div className="grid md:grid-cols-2 gap-12">
              {/* Add Project Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`${glassCard} p-8`}
              >
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Plus className="w-6 h-6 text-blue-400" /> Add New Project
                </h2>
                <form onSubmit={handleAddProject} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 opacity-70">Project Name</label>
                    <input
                      required
                      type="text"
                      value={newProject.title}
                      onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 outline-none focus:border-blue-400"
                      placeholder="e.g. AI Resume Builder"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 opacity-70">Description</label>
                    <textarea
                      required
                      rows="3"
                      value={newProject.desc}
                      onChange={(e) => setNewProject({ ...newProject, desc: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 outline-none focus:border-blue-400 resize-none"
                      placeholder="What does it do?"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 opacity-70">GitHub/Project Link</label>
                    <input
                      required
                      type="url"
                      value={newProject.link}
                      onChange={(e) => setNewProject({ ...newProject, link: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 outline-none focus:border-blue-400"
                      placeholder="https://github.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 opacity-70">Image URL (Unsplash or direct link)</label>
                    <input
                      required
                      type="url"
                      value={newProject.img}
                      onChange={(e) => setNewProject({ ...newProject, img: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 outline-none focus:border-blue-400"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl font-bold transition duration-300 flex items-center justify-center gap-2 mt-4"
                    style={{
                      background: status === "success" ? "linear-gradient(135deg, #22c55e, #4ade80)" : `linear-gradient(135deg, ${themeColors.accentHover}, ${themeColors.accent})`,
                      color: darkMode ? "#0c1a2e" : "#ffffff"
                    }}
                  >
                    {status === "success" ? <><CheckCircle2 className="w-5 h-5" /> Added!</> : <><Save className="w-5 h-5" /> Save Project</>}
                  </button>
                </form>
              </motion.div>

              {/* Current Projects List */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">Current Projects ({projects.length})</h2>
                  <button
                    onClick={exportCode}
                    className="text-xs flex items-center gap-1 opacity-60 hover:opacity-100 transition"
                  >
                    <Download className="w-4 h-4" /> Export Code
                  </button>
                </div>
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                  {projects.map((project, i) => (
                    <div key={project._id || i} className={`${glassCard} p-4 flex gap-4 items-center group`}>
                      <img src={project.img} alt="" className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold truncate">{project.title}</h3>
                        <p className="text-xs opacity-60 truncate">{project.desc}</p>
                      </div>
                      <div className="flex gap-2">
                        <a href={project.link} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-white/10 text-blue-400">
                          <ExternalLink className="w-5 h-5" />
                        </a>
                        <button onClick={() => handleDeleteProject(project, i)} className="p-2 rounded-lg hover:bg-red-500/20 text-red-400">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        ) : (
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ color: themeColors.accent }}>Contact Messages</h2>
            {!dbConnected ? (
              <div className={`${glassCard} p-8 text-center opacity-75`}>
                Connect MongoDB and start the Express backend to view saved contact messages.
              </div>
            ) : messages.length === 0 ? (
              <div className={`${glassCard} p-8 text-center opacity-75`}>
                No contact messages yet.
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div key={msg._id} className={`${glassCard} p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{msg.name}</span>
                        <span className="text-xs opacity-60">({msg.email})</span>
                        {!msg.read && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/20 text-blue-300">
                            New
                          </span>
                        )}
                      </div>
                      <p className="text-sm opacity-80 whitespace-pre-wrap">{msg.message}</p>
                      <p className="text-xs opacity-50">
                        {msg.createdAt ? new Date(msg.createdAt).toLocaleString() : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleRead(msg)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/10"
                      >
                        {msg.read ? "Mark unread" : "Mark read"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(msg._id)}
                        className="p-2 rounded-lg hover:bg-red-500/20 text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectAdmin;
