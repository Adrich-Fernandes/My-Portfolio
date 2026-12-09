export const initialProjects = [
  {
    img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1200&q=80",
    title: "AI Resume Builder",
    category: "AI & Full-Stack",
    year: "2025",
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "Gemini 2.5 Flash", "Cloudinary"],
    desc: "Full-stack AI resume builder with real-time preview, PDF export, and Google Gemini 2.5 Flash ATS match scoring (0–100) with actionable add, remove, and keep suggestions.",
    highlights: [
      "JWT auth with bcrypt hashing & protected API routes",
      "Cloudinary + Multer uploads & Mammoth.js DOCX parsing",
      "Persistent analysis history across job descriptions"
    ],
    link: "https://github.com/Adrich-Fernandes/AI-Resume-Builder"
  },
  {
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    title: "GreenNest",
    category: "3-Tier Architecture",
    year: "2025",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Clerk", "Nodemailer"],
    desc: "Full-stack plant e-commerce and gardening services platform built on a three-app architecture (Customer, Admin, Gardener) sharing a unified REST API backend.",
    highlights: [
      "Complete cart, order tracking, cancellation & return workflows",
      "Gardener appointment booking & dedicated management dashboard",
      "Clerk RBAC middleware + support ticket system"
    ],
    link: "https://github.com/Adrich-Fernandes/GreenNest"
  },
  {
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    title: "RentEase",
    category: "MERN Platform",
    year: "2025",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Clerk"],
    desc: "MERN-stack rental marketplace featuring Clerk authentication, real-time order tracking, and role-based management.",
    highlights: [
      "Role-based access control for renters and owners",
      "Real-time booking status and inventory availability"
    ],
    link: "https://github.com/Adrich-Fernandes/RENT_EASY"
  },
  {
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    title: "AI-Extension",
    category: "Browser & AI",
    year: "2025",
    stack: ["JavaScript", "Chrome APIs", "AI APIs"],
    desc: "Intelligent browser extension incorporating AI capabilities directly into the browsing workflow to accelerate daily productivity.",
    highlights: [
      "Lightweight context-aware browser integration",
      "Fast prompt execution with clean UI"
    ],
    link: "https://github.com/Adrich-Fernandes/AI-Extension"
  }
];

export function loadProjects() {
  try {
    const savedProjects = localStorage.getItem("portfolio_projects");
    if (!savedProjects) return initialProjects;
    const parsed = JSON.parse(savedProjects);
    const filtered = parsed.filter((p) => p.title !== "Product List");
    const merged = [...initialProjects];
    filtered.forEach((p) => {
      if (!merged.find((ip) => ip.title === p.title)) {
        merged.push(p);
      }
    });
    return merged;
  } catch {
    return initialProjects;
  }
}
