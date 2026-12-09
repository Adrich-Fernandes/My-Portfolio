import express from "express";
import mongoose from "mongoose";
import Project from "../models/Project.js";
import { isDbConnected } from "../config/db.js";
import { seedProjectsIfEmpty } from "../data/seedProjects.js";

const router = express.Router();

function requireDb(res) {
  if (!isDbConnected()) {
    res.status(503).json({ error: "Database is not connected" });
    return false;
  }
  return true;
}

router.get("/", async (_req, res, next) => {
  try {
    if (!requireDb(res)) return;
    await seedProjectsIfEmpty();
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json({ projects });
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    if (!requireDb(res)) return;
    const { title, desc, link, img } = req.body;
    if (!title || !desc || !link || !img) {
      return res.status(400).json({ error: "title, desc, link, and img are required" });
    }
    const project = await Project.create({ title, desc, link, img });
    res.status(201).json({ project });
  } catch (error) {
    next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!requireDb(res)) return;
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid project id" });
    }
    const { title, desc, link, img } = req.body;
    const project = await Project.findByIdAndUpdate(
      id,
      { title, desc, link, img },
      { new: true, runValidators: true }
    );
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json({ project });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!requireDb(res)) return;
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid project id" });
    }
    const deleted = await Project.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json({ message: "Project deleted", id });
  } catch (error) {
    next(error);
  }
});

export default router;
