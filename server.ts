import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const groq = new Groq({ 
    apiKey: process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY || '', 
  });

  // Proxy route for AI generation
  app.post("/api/ai/completion", async (req, res) => {
    try {
      const { systemPrompt, userPrompt, isJson = true } = req.body;
      
      if (!systemPrompt || !userPrompt) {
        return res.status(400).json({ error: "Missing prompts" });
      }

      const completion = await groq.chat.completions.create({
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        model: "llama-3.3-70b-versatile",
        response_format: isJson ? { type: "json_object" } : undefined,
        temperature: 0.1,
      });

      res.json({ content: completion.choices[0].message.content || "" });
    } catch (error: any) {
      console.error("Groq API Error:", error);
      res.status(error.status || 500).json({ 
        error: error.message || "AI generation failed",
        code: error.code
      });
    }
  });

  // API 404 handler to prevent SPA fallback for /api routes
  app.use("/api/*", (req, res) => {
    res.status(404).json({ error: `API route ${req.originalUrl} not found` });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        host: '0.0.0.0',
        port: 3000
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
