import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize AI with safety check
const apiKey = process.env.API_KEY;

// Only log warning in development to keep console clean in production
// We cast import.meta to any to avoid TypeScript errors in some environments where 'env' isn't explicitly defined
if (!apiKey && (import.meta as any).env?.DEV) {
  console.warn("PLUM PRO: No API Key found. AI features will be disabled.");
}

// Safely initialize the client - if no key is present, we handle it in the functions below
// We use a dummy key to prevent the constructor from throwing immediately if the key is missing at startup
const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key-for-init' });

export const sendChatMessage = async (message: string): Promise<string> => {
  if (!apiKey) {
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
  if (!apiKey) return null;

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