import { GoogleGenAI } from "@google/genai";

// Ensure API Key exists
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API Key is missing. Please ensure process.env.API_KEY is available.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

/**
 * Transforms an image based on a text prompt using Gemini.
 * @param base64Image The source image in base64 format (no data URI prefix).
 * @param mimeType The mime type of the image (e.g., 'image/jpeg').
 * @param prompt The text prompt describing the transformation.
 * @returns The generated image as a base64 data URI string.
 */
export const transformImage = async (
  base64Image: string,
  mimeType: string,
  prompt: string
): Promise<string> => {
  try {
    // Using gemini-2.5-flash-image for efficient image editing/generation
    const model = 'gemini-2.5-flash-image';

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    // Extract image from response
    // The response structure for images usually contains inlineData in one of the parts
    const parts = response.candidates?.[0]?.content?.parts;
    
    if (!parts) {
      throw new Error("No content generated.");
    }

    let generatedImageBase64: string | undefined;

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        generatedImageBase64 = part.inlineData.data;
        break; 
      }
    }

    if (!generatedImageBase64) {
      // Sometimes models might return text if it refuses or fails to generate an image
      const textPart = parts.find(p => p.text);
      if (textPart) {
        throw new Error(`AI generated text instead of image: ${textPart.text}`);
      }
      throw new Error("No image data found in response.");
    }

    // Return as a usable data URI
    return `data:image/png;base64,${generatedImageBase64}`;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};