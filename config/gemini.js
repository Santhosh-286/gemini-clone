import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

/**
 * Run Gemini AI with optional text and Base64 image
 * @param {Object} param0
 * @param {string} param0.text - User prompt
 * @param {string} param0.image - Base64 image string (optional)
 */
async function runChat({ text, image }) {
  if (!text && !image) return "No prompt provided";

  try {
    const parts = [];
    if (text) {
      parts.push({
        text,
      });
    }
    if (image) {
      const base64Data = image.split(",")[1];
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: base64Data,
        },
      });
    }
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts,
        },
      ],
    });

    const textResponse =
      response.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response text found";

    return textResponse;
  } catch (err) {
    console.error("Gemini API error:", err);
    return "Error generating response.";
  }
}

export default runChat;
