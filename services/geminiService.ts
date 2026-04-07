
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private static getClient() {
    const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
    if (!apiKey) {
      throw new Error("Gemini API Key is missing. Please configure it in the environment.");
    }
    return new GoogleGenAI({ apiKey });
  }

  static async analyzeFoodImage(base64Data: string, mimeType: string) {
    try {
      const ai = this.getClient();
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          {
            parts: [
              { inlineData: { data: base64Data, mimeType } },
              { text: "Analyze this meal. Provide estimated calories, a health rating (1-5), and a brief description. Return as JSON with keys: calories, rating, description." }
            ]
          }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              calories: { type: Type.NUMBER },
              rating: { type: Type.NUMBER },
              description: { type: Type.STRING }
            },
            required: ["calories", "rating", "description"]
          }
        }
      });
      return JSON.parse(response.text || '{}');
    } catch (error) {
      console.error("Gemini Error (analyzeFoodImage):", error);
      if (error instanceof Error) {
        console.error("Error Message:", error.message);
        console.error("Error Stack:", error.stack);
      }
      return null;
    }
  }

  static async getHealthConsultation(metrics: any) {
    try {
      const ai = this.getClient();
      const prompt = `Act as a nutrition expert. User Metrics: Weight ${metrics.weight}kg, Height ${metrics.height}cm, Goal ${metrics.goal}, Issues: ${metrics.healthIssues}. Provide a daily calorie target and health assessment. Return JSON: { "goal": number, "assessment": string }`;
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              goal: { type: Type.NUMBER },
              assessment: { type: Type.STRING }
            },
            required: ["goal", "assessment"]
          }
        }
      });
      return JSON.parse(response.text || '{}');
    } catch (error) {
      console.error("Consultation Error (getHealthConsultation):", error);
      if (error instanceof Error) {
        console.error("Error Message:", error.message);
        console.error("Error Stack:", error.stack);
      }
      return null;
    }
  }
}
