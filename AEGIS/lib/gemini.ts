
import { GoogleGenAI, Type, Modality } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const startLibrarianChat = (history: any[] = []) => {
  const ai = getAI();
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: `You are a high-end E-Librarian for GlassLMS. 
      Your goal is to suggest topics and books based on user taste. 
      Be sophisticated, helpful, and insightful. 
      If the user asks complex questions, use your deep reasoning.
      Always respond in a helpful, literary tone.`,
      thinkingConfig: { thinkingBudget: 32768 }
    }
  });
};

export async function analyzeBookImage(base64Image: string) {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
        { text: 'Analyze this book. Provide a summary, preface highlights, rating (out of 5), and a brief review.' }
      ]
    },
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          preface: { type: Type.STRING },
          rating: { type: Type.NUMBER },
          review: { type: Type.STRING }
        },
        required: ['title', 'summary', 'preface', 'rating', 'review']
      }
    }
  });
  return JSON.parse(response.text || '{}');
}

export async function searchBookByTitle(query: string) {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the book: "${query}". Provide a summary, preface highlights, rating (out of 5), and a brief review. Return the response in the specified JSON format.`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          preface: { type: Type.STRING },
          rating: { type: Type.NUMBER },
          review: { type: Type.STRING }
        },
        required: ['title', 'summary', 'preface', 'rating', 'review']
      }
    }
  });
  return JSON.parse(response.text || '{}');
}

export async function findNearbyLibraries(lat: number, lng: number) {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Find 5 highly-rated public libraries near these coordinates and describe their unique features.",
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: {
            latitude: lat,
            longitude: lng
          }
        }
      }
    },
  });
  
  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
}

export async function getQuickSearch(query: string) {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: query,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });
  
  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
}
