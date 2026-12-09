import Project from "../models/Project.js";
import { isDbConnected } from "../config/db.js";

export const defaultProjects = [
  {
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    title: "GreenNest",
    desc: "A full-stack gardening platform featuring a 3-tier architecture, automated stock management, and service booking engine.",
    link: "https://github.com/Adrich-Fernandes/GreenNest"
  },
  {
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    title: "RentEase",
    desc: "A MERN-stack rental platform with Clerk authentication, real-time order tracking, and role-based management.",
    link: "https://github.com/Adrich-Fernandes/RENT_EASY"
  },
  {
    img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4",
    title: "AI-Resume-Builder",
    desc: "An AI-powered resume builder that analyzes resumes against job descriptions using Google Gemini AI.",
    link: "https://github.com/Adrich-Fernandes/AI-Resume-Builder"
  },
  {
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
    title: "AI-Extension",
    desc: "An intelligent browser extension incorporating artificial intelligence capabilities to boost productivity.",
    link: "https://github.com/Adrich-Fernandes/AI-Extension"
  }
];

export async function seedProjectsIfEmpty() {
  if (!isDbConnected()) return;
  const count = await Project.countDocuments();
  if (count === 0) {
    await Project.insertMany(defaultProjects);
    console.log("Seeded default portfolio projects into MongoDB");
  }
}
