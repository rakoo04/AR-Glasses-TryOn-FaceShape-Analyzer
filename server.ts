import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

// Allow JSON payloads up to 10mb for high-resolution base64 captures
app.use(express.json({ limit: "10mb" }));

let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not set. Please supply it under settings secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Endpoint to analyze the face shape from base64 snapshot
app.post("/api/analyze-face", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) {
      return res.status(400).json({ error: "Missing frame capture data." });
    }

    // Capture the base64 part
    const dataMatch = image.match(/^data:image\/\w+;base64,(.+)$/);
    const base64Data = dataMatch ? dataMatch[1] : image;
    const mimeType = image.match(/^data:(image\/\w+);base64,/) ? image.match(/^data:(image\/\w+);base64,/)[1] : "image/jpeg";

    const ai = getGeminiClient();

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        faceShape: {
          type: Type.STRING,
          description: "Must be exactly one of: Oval, Round, Square, Heart, Oblong."
        },
        confidence: {
          type: Type.NUMBER,
          description: "Estimate of confidence level between 0.0 and 1.0."
        },
        skinTone: {
          type: Type.STRING,
          description: "A short, fashionable description of the wearer's skin undertone (e.g. Warm Sand, Cool Caramel, Bright Alabaster)."
        },
        toneHex: {
          type: Type.STRING,
          description: "Hex code representing the identified skin tone for UI pairing style (e.g. '#DDB38A')."
        },
        characteristics: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "3 physical shape traits identified from the photo."
        },
        recommendedShapes: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "An array of suitable sunglasses/glasses shapes. Must be subset of: ['wayfarer', 'aviator', 'round', 'cat-eye', 'rectangular', 'hexagonal']."
        },
        expertTips: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "3 highly direct styling tips for this face shape."
        },
        analysisText: {
          type: Type.STRING,
          description: "A friendly, expert 2-3 sentence summary of the face proportions and matches."
        }
      },
      required: [
        "faceShape",
        "confidence",
        "skinTone",
        "toneHex",
        "characteristics",
        "recommendedShapes",
        "expertTips",
        "analysisText"
      ]
    };

    const imagePart = {
      inlineData: {
        mimeType,
        data: base64Data,
      },
    };

    const promptPart = {
      text: "Analyze the user's face shape from the provided camera photo. Classify their face shape, estimate skin undertone tone, and recommend frame shapes that complement their features. Output structured JSON strictly conforming to the requested schema. Ensure to match only allowed recommended shapes ('wayfarer', 'aviator', 'round', 'cat-eye', 'rectangular', 'hexagonal')."
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: [imagePart, promptPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema,
        temperature: 0.2,
      },
    });

    const resultText = response.text || "{}";
    const resultJson = JSON.parse(resultText.trim());
    return res.json(resultJson);

  } catch (error: any) {
    console.error("Gemini face analysis failed:", error);
    return res.status(500).json({
      error: error.message || "Failed to perform face shape recommendation. Verify that your Gemini API Key is configured correctly in Secrets."
    });
  }
});

// Setup Vite Dev server or production static serving
async function initializeServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server running on http://0.0.0.0:${PORT}`);
  });
}

initializeServer();
