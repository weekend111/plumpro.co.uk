import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize the client with the environment variable directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const sendChatMessage = async (message: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "I'm currently in 'Directory Only' mode. Please browse the listings above to find a plumber near you.";
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: message,
      config: {
        systemInstruction: "You are PlumbBot, a helpful British plumbing assistant for the PLUM PRO directory. You help users find plumbers or answer basic plumbing questions. Be concise and professional.",
      }
    });
    return response.text || "Sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I'm having trouble connecting to the plumbing knowledge base right now.";
  }
};

export const generateImageEdit = async (base64Image: string, prompt: string): Promise<string | null> => {
  if (!process.env.API_KEY) return null;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
            {
                inlineData: {
                    mimeType: 'image/jpeg',
                    data: base64Image
                }
            },
            {
                text: prompt
            }
        ]
      }
    });

    // Check for image part in response
    if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return part.inlineData.data;
            }
        }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    return null;
  }
};