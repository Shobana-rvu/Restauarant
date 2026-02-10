
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  async generateSEOMetadata(content: string) {
    if (!process.env.API_KEY) return null;
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Given the following content, generate a SEO title and a concise meta description (max 160 characters). Return only JSON format: { "title": "...", "description": "..." }. Content: ${content}`,
      });
      return JSON.parse(response.text.replace(/```json|```/g, '').trim());
    } catch (error) {
      console.error("Gemini Error:", error);
      return null;
    }
  },

  async refineMenuDescription(name: string, currentDesc: string) {
    if (!process.env.API_KEY) return currentDesc;
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Refine this restaurant menu item description to be more appetizing and elegant for a fine dining website. Item: ${name}. Current Description: ${currentDesc}. Max 30 words.`,
      });
      return response.text.trim();
    } catch (error) {
      return currentDesc;
    }
  }
};
