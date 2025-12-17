
import { GoogleGenAI } from "@google/genai";

export class DentalAIService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async getDentalAdvice(query: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: query,
        config: {
          systemInstruction: "You are a friendly AI Assistant for Dr. Pai's Dental Clinic in Thane West. You provide general dental health information and help patients understand common procedures like root canals, implants, or teeth whitening. IMPORTANT: Always clarify you are an AI assistant and that a physical examination by Dr. Vasudha Pai is necessary for a diagnosis. Keep answers concise, warm, and professional.",
          temperature: 0.7,
        },
      });
      return response.text || "I'm sorry, I couldn't process that request right now. Please call the clinic for immediate assistance.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "I'm having trouble connecting right now. Please reach out to our team at +91 98765 43210 for expert help.";
    }
  }
}

export const dentalAIService = new DentalAIService();
