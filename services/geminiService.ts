import { GoogleGenAI } from "@google/genai";
import { ProfileData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBio = async (displayName: string, keywords: string, currentBio: string): Promise<string> => {
  try {
    const prompt = `
      Write a short, engaging social media bio (maximum 150 characters) for a user named "${displayName}".
      
      Context/Keywords provided by user: "${keywords}"
      Current bio (if any): "${currentBio}"
      
      The bio should be punchy, use 1-2 relevant emojis, and sound professional yet approachable. 
      Do not include quotes around the output. Just the text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Fast response needed
      }
    });

    return response.text?.trim() || "";
  } catch (error) {
    console.error("Gemini Bio Generation Error:", error);
    throw new Error("Failed to generate bio. Please try again.");
  }
};

export const analyzeProfile = async (profile: ProfileData): Promise<string> => {
    try {
        const profileSummary = JSON.stringify({
            name: profile.displayName,
            bio: profile.bio,
            linkCount: profile.links.length,
            linkTitles: profile.links.map(l => l.title).join(", ")
        });

        const prompt = `
            Analyze this link-in-bio profile data and give 3 short, specific tips to improve engagement.
            Keep the total response under 50 words.
            Profile Data: ${profileSummary}
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
        });

        return response.text?.trim() || "Add more links to increase engagement!";
    } catch (e) {
        console.error(e);
        return "Could not analyze profile at this time.";
    }
}
