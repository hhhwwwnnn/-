
import { GoogleGenAI, Type } from "@google/genai";
import type { Language, AnalysisResult } from '../types';

const fileToGenerativePart = (base64Data: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64Data,
      mimeType
    },
  };
};

export const analyzePlantImage = async (
  imageBase64: string,
  mimeType: string,
  language: Language
): Promise<AnalysisResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const imagePart = fileToGenerativePart(imageBase64, mimeType);

  const prompt = `You are an expert botanist and gardener, specialized in helping beginners. Analyze the provided image of a plant. Provide your analysis in ${language.name}.

Your response MUST be a valid JSON object that conforms to the provided schema. Do not include any text, markdown, or formatting outside of the single JSON object.

Based on the image, provide the following information:
1.  **plantName**: The common name of the plant. If you cannot identify it, return "Unknown Plant".
2.  **healthStatus**: An overall health score from 0 to 100, where 100 is perfectly healthy.
3.  **wateringNeeds**: An estimated current watering need from 0 to 100, where 100 means it desperately needs water.
4.  **sunlightNeeds**: An estimated current sunlight need from 0 to 100, where 100 means it desperately needs more sun.
5.  **careInstructions**: A short, beginner-friendly paragraph explaining how to care for this plant based on its current condition. Include tips on watering, sunlight, and soil.
6.  **fertilizerRecommendation**: A short, beginner-friendly paragraph recommending a suitable type of fertilizer and how often to use it.
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: { parts: [imagePart, { text: prompt }] },
    config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                plantName: { type: Type.STRING },
                healthStatus: { type: Type.INTEGER },
                wateringNeeds: { type: Type.INTEGER },
                sunlightNeeds: { type: Type.INTEGER },
                careInstructions: { type: Type.STRING },
                fertilizerRecommendation: { type: Type.STRING },
            },
            required: ["plantName", "healthStatus", "wateringNeeds", "sunlightNeeds", "careInstructions", "fertilizerRecommendation"],
        },
    },
  });

  try {
    const text = response.text.trim();
    // In case the API wraps the JSON in markdown
    const cleanedText = text.replace(/^```json\s*|```$/g, '');
    const result = JSON.parse(cleanedText);
    return result as AnalysisResult;
  } catch (error) {
    console.error("Failed to parse Gemini response:", response.text);
    throw new Error("Failed to get a valid analysis from the AI. Please try again.");
  }
};
