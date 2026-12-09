import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import { connectDB, isDbConnected } from "./config/db.js";
import { seedProjectsIfEmpty } from "./data/seedProjects.js";
import projectRoutes from "./routes/projectRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 5000;

const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("CORS policy: origin not allowed"));
    }
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    db: isDbConnected() ? "connected" : "disconnected",
    timestamp: new Date().toISOString()
  });
});

app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);

// Serve built React app in production if Portfolio/dist exists
const distPath = path.resolve(__dirname, "../Portfolio/dist");
if (process.env.NODE_ENV === "production" && fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

app.use((err, _req, res, _next) => {
  console.error(err);
  const statusCode = err.name === "ValidationError" ? 400 : err.status || 500;
  res.status(statusCode).json({ error: err.message || "Internal server error" });
});

async function start() {
  app.listen(PORT, () => {
    console.log(`MERN API server listening on http://localhost:${PORT}`);
  });

  const connected = await connectDB();
  if (connected) {
    await seedProjectsIfEmpty();
  }
}

start();
