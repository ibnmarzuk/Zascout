import { Router } from "express";
import { GoogleGenAI, Type } from "@google/genai";
import { getAllOpportunities } from "../data/opportunities.js";
import { requireAuth } from "../middleware/auth.js";
import { User } from "../models/User.js";

export const aiRouter = Router();

aiRouter.post("/scout", requireAuth, async (req, res) => {
  try {
    const { prompt } = req.body;
    const userId = (req as any).userId;
    
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const opportunities = getAllOpportunities();
    
    const userContext = `
User Profile:
- Role: ${user.contributorType || 'Not specified'}
- Skills: ${user.skills?.join(', ') || 'Not specified'}
- Interests: ${user.interests?.join(', ') || 'Not specified'}
- Experience Level: ${user.experienceLevel || 'Not specified'}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `${userContext}\nUser Prompt: "${prompt}"\n\nAvailable Opportunities:\n${JSON.stringify(opportunities, null, 2)}\n\nPlease analyze the user's prompt alongside their profile and recommend the best matching opportunities from the list above. Provide a JSON list of matching opportunity IDs, along with a short, encouraging explanation of why they match specifically for this user.`,
      config: {
        systemInstruction: "You are the ZAScout AI Assistant. Your job is to help Web3 contributors find the best opportunities in the Zero Authority DAO ecosystem.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: {
              type: Type.STRING,
              description: "A short, encouraging explanation of how the user's skills/interests align with the recommended opportunities."
            },
            recommendedIds: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING
              },
              description: "The IDs of the recommended opportunities from the provided list."
            }
          },
          required: ["analysis", "recommendedIds"]
        }
      }
    });

    const jsonStr = response.text?.trim() || "{}";
    const result = JSON.parse(jsonStr);

    const recommendedOpportunities = opportunities.filter(op => result.recommendedIds.includes(op.id));

    res.json({
      analysis: result.analysis,
      opportunities: recommendedOpportunities
    });

  } catch (error) {
    console.error("AI Scout Error:", error);
    res.status(500).json({ error: "Failed to process AI request" });
  }
});
