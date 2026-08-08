/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API Routes
app.post("/api/generate-prompt", async (req, res) => {
  try {
    const { template, variables } = req.body;
    
    // Simple template replacement
    let processedTemplate = template;
    for (const [key, value] of Object.entries(variables)) {
      const val = Array.isArray(value) ? value.join(", ") : value;
      processedTemplate = processedTemplate.replace(new RegExp(`{{${key}}}`, 'g'), val || "");
    }

    res.json({ prompt: processedTemplate });
  } catch (error: any) {
    console.error("Error generating prompt:", error);
    res.status(500).json({ error: error.message });
  }
});

// We could add more AI-powered features here later (like refining prompts)
app.post("/api/ai/generate", async (req, res) => {
  try {
    const { prompt } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.status(400).json({ error: "GEMINI_API_KEY is not configured." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    res.json({ result: response.text });
  } catch (error: any) {
    console.error("Error with Gemini API:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/ai/refine", async (req, res) => {
  try {
    const { prompt, instructions } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.status(400).json({ error: "GEMINI_API_KEY is not configured." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `${instructions}\n\nOriginal Prompt:\n${prompt}`,
    });

    res.json({ result: response.text });
  } catch (error: any) {
    console.error("Error with Gemini API:", error);
    res.status(500).json({ error: error.message });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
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
