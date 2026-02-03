import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import multer from "multer";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { initializeDefaultAdmin } from "../admin-auth";
import { uploadKOLAvatar, batchUploadAvatars } from "../upload-handler";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  // Initialize default admin account
  await initializeDefaultAdmin();

  const app = express();
  const server = createServer(app);
  
  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  
  // Configure multer for file uploads
  const upload = multer({ storage: multer.memoryStorage() });

  // OAuth callback under /api/oauth/callback
  registerOAuthRoutes(app);

  // Single avatar upload
  app.post("/api/upload-avatar", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file provided" });
      }

      const kolId = parseInt(req.body.kolId);
      if (!kolId || isNaN(kolId)) {
        return res.status(400).json({ error: "Invalid KOL ID" });
      }

      const result = await uploadKOLAvatar(
        kolId,
        req.file.buffer,
        req.file.originalname,
        req.file.mimetype
      );

      res.json({ success: true, url: result.url });
    } catch (error) {
      console.error("[Upload] Error:", error);
      res.status(500).json({ error: "Upload failed" });
    }
  });

  // Batch avatar upload
  app.post("/api/upload-avatar-batch", upload.array("files", 50), async (req, res) => {
    try {
      const files = req.files as any[];
      if (!files || files.length === 0) {
        return res.status(400).json({ error: "No files provided" });
      }

      const uploadFiles = files.map(f => ({
        buffer: f.buffer,
        fileName: f.originalname,
        mimeType: f.mimetype,
      }));

      // Extract KOL names from filenames
      const kolNames = files.map(f =>
        f.originalname.split(".")[0]
      );

      const results = await batchUploadAvatars(uploadFiles, kolNames);

      res.json({ success: true, results });
    } catch (error) {
      console.error("[Upload] Batch error:", error);
      res.status(500).json({ error: "Batch upload failed" });
    }
  });

  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );

  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
