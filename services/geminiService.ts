
import { GoogleGenAI, GenerateImagesResponse } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generatePortrait(prompt: string): Promise<string> {
    try {
        const detailedPrompt = `A masterpiece oil painting portrait of ${prompt}, hyper-detailed, dramatic lighting, intricate details, photorealistic, by a master artist, golden hour, artstation, concept art.`;

        const response: GenerateImagesResponse = await ai.models.generateImages({
            model: 'imagen-3.0-generate-002',
            prompt: detailedPrompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '3:4', // Classic portrait aspect ratio
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        } else {
            throw new Error("No image was generated. The response may have been blocked.");
        }
    } catch (error) {
        console.error("Error generating portrait with Gemini:", error);
        throw new Error("Failed to generate portrait. Please check the prompt or try again later.");
    }
}
