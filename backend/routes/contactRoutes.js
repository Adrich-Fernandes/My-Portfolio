import express from "express";
import mongoose from "mongoose";
import ContactMessage from "../models/ContactMessage.js";
import { isDbConnected } from "../config/db.js";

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
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json({ messages });
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    if (!requireDb(res)) return;
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "name, email, and message are required" });
    }

    const saved = await ContactMessage.create({ name, email, message });

    if (process.env.WEB3FORMS_ACCESS_KEY) {
      try {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: process.env.WEB3FORMS_ACCESS_KEY,
            name,
            email,
            message
          })
        });
      } catch (forwardErr) {
        console.warn("Web3Forms forward skipped:", forwardErr.message);
      }
    }

    res.status(201).json({ success: true, message: saved });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/read", async (req, res, next) => {
  try {
    if (!requireDb(res)) return;
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid message id" });
    }
    const updated = await ContactMessage.findByIdAndUpdate(
      id,
      { read: Boolean(req.body.read) },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ error: "Message not found" });
    }
    res.json({ message: updated });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!requireDb(res)) return;
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid message id" });
    }
    const deleted = await ContactMessage.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Message not found" });
    }
    res.json({ message: "Message deleted", id });
  } catch (error) {
    next(error);
  }
});

export default router;
