
import { GoogleGenAI } from "@google/genai";
import { AspectRatio } from "../types";

const MODEL_NAME = 'gemini-2.5-flash-image';

export class GeminiService {
  private static getClient() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  static async generateImageFromText(prompt: string, aspectRatio: AspectRatio): Promise<string> {
    const ai = this.getClient();
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image was generated in the response.");
  }

  static async remixPoster(base64Image: string, styleInstruction: string): Promise<string[]> {
    const ai = this.getClient();
    
    // Specifically crafted prompts to ensure "Different but Similar" results
    // Variation 1: Structural focus (Same layout, different artistic medium)
    // Variation 2: Atmospheric focus (Same subject, different lighting and mood)
    // Variation 3: Evolution focus (The next version of this design)
    const variationPrompts = [
      `Create a new design that follows the exact structural layout and composition of the attached image, but render it in a clean, modern "Minimalist Flat Design" style. Keep the primary elements in their same relative positions.`,
      `Create a "Cinematic and Dynamic" alternative to this poster. Use the same core characters/subjects and theme, but drastically change the color palette to high-contrast neon and change the lighting to be dramatic and moody. It should be a different design but clearly part of the same series.`,
      `Re-imagine this design in a "High-End 3D Render" or "Artistic Illustration" style. Keep the concept and message the same, but change the specific textures, fonts, and background elements to create a premium, fresh version. Different but similar essence.`
    ];

    const tasks = variationPrompts.map(async (basePrompt) => {
      const fullPrompt = `${basePrompt} ${styleInstruction ? `Additionally, follow this user direction: ${styleInstruction}` : ""}`;
      
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Image.split(',')[1] || base64Image,
                mimeType: 'image/png',
              },
            },
            { text: fullPrompt },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: '3:4', // Typical poster ratio
          },
          // Adding systemInstruction-like clarity directly in prompt as the model handles multi-modal instructions well
        },
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      throw new Error("Failed to generate a remix variation.");
    });

    return Promise.all(tasks);
  }
}
