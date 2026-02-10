
import { GoogleGenAI, Type } from "@google/genai";
import { Project } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const suggestProject = async (readHistory: Project[]): Promise<Partial<Project>> => {
  try {
    const historyContext = readHistory.length > 0 
      ? `The user has read these projects: ${readHistory.map(p => `${p.title} (${p.description})`).join('; ')}.`
      : "The user hasn't read any projects yet. Suggest a great 'starter' futuristic tech project.";

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Based on the following user interest history, suggest a NEW, unique project idea they can build or research:
      
      ${historyContext}
      
      Provide the suggestion in JSON format with:
      - 'title'
      - 'description' (a summary explaining why it fits their interest)
      - 'readTime' (e.g. "5 min read")
      - 'rating' (e.g. 4.9)
      - 'major' (the field like 'Quantum Physics' or 'Mathematics')
      - 'howToMake' (A detailed, step-by-step guide on how the user can actually implement or build this project).
      
      IMPORTANT: Do NOT provide a 'year' for this recommendation.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            readTime: { type: Type.STRING },
            rating: { type: Type.NUMBER },
            major: { type: Type.STRING },
            howToMake: { type: Type.STRING }
          },
          required: ["title", "description", "readTime", "rating", "major", "howToMake"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini suggestion failed:", error);
    return {
      title: "Kişiselleştirilmiş İlham",
      description: "Yapay zeka şu an meşgul, ancak yakında size özel bir proje sunacak!",
      readTime: "1 min",
      rating: 5.0,
      major: "Personalized AI",
      howToMake: "1. İnternet bağlantınızı kontrol edin. 2. Sayfayı yenileyin. 3. Tekrar deneyin."
    };
  }
};

export const generateImageForProject = async (title: string, description: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A futuristic, hyper-realistic cinematic 3D render of a project titled "${title}". Description: ${description}. High-tech aesthetic, beautiful lighting, 8k resolution, professional architectural or product photography style.` }]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    // Fallback to pollination if image part not found
    return `https://image.pollinations.ai/prompt/${encodeURIComponent(title + " futuristic tech project, 8k, cinematic")}`;
  } catch (error) {
    console.error("Gemini image generation failed:", error);
    return `https://image.pollinations.ai/prompt/${encodeURIComponent(title + " futuristic tech project, 8k, cinematic")}`;
  }
};
