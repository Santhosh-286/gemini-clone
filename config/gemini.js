// import { GoogleGenerativeAI } from "@google/generative-ai";

// const MODEL_NAME = "gemini-1.5-flash";

// async function runChat(prompt) {
//   const genAI = new GoogleGenerativeAI(import.meta.env.GEMINI_API_KEY);
//   const model = genAI.getGenerativeModel({ model: MODEL_NAME });

//   const chat = model.startChat({
//     generationConfig: {
//       temperature: 0.9,
//       topK: 1,
//       topP: 1,
//       maxOutputTokens: 2048,
//     },
//     history: [],
//   });

//   const result = await chat.sendMessage(prompt);
//   console.log(result.response.text());
// }

// export default runChat;

// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({
//   apiKey: "AIzaSyAZAcXrBT0xfGxcBHFSzUoFirK6K_KgJDE",
// });

// async function main() {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: "Explain how AI works in a few words",
//   });
//   console.log(response.text);
// }

// main();

// src/config/gemini.js
// import { GoogleGenerativeAI } from "@google/generative-ai";
// import { GoogleGenAI } from "@google/genai";
// import dotenv from "dotenv";
// dotenv.config();
// // const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

// const ai = new GoogleGenAI({
//   apiKey: process.env.VITE_GEMINI_API_KEY,
// });

// const runChat = async (prompt) => {
//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-1.5-flash",
//       contents: prompt,
//     });

//     return response.output_text;
//   } catch (err) {
//     console.error("Gemini API error:", err);
//     return "Error fetching response";
//   }
// };

// // ✅ Default export
// export default runChat;

// node --version # Should be >= 18
// npm install @google/generative-ai

// import {
//   GoogleGenerativeAI,
//   HarmCategory,
//   HarmBlockThreshold,
// } from"@google/generative-ai";

// const MODEL_NAME = "gemini-1.0-pro";
// const API_KEY = "YOUR_API_KEY_HERE"; // replace with valid key

// async function runChat(prompt) {
//   const genAI = new GoogleGenerativeAI(API_KEY);
//   const model = genAI.getGenerativeModel({ model: MODEL_NAME });

//   const generationConfig = {
//     temperature: 0.9,
//     topK: 1,
//     topP: 1,
//     maxOutputTokens: 2048,
//   };

//   const safetySettings = [
//     {
//       category: HarmCategory.HARM_CATEGORY_HARASSMENT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//   ];

//   const chat = model.startChat({
//     generationConfig,
//     safetySettings,
//     history: [],
//   });

//   const result = await chat.sendMessage(prompt);
//   const response = result.response;
//   console.log(response.text());
// }

// export default runChat();

// gemini.js
// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

// async function runChat(prompt) {
//   if (!prompt) return "No prompt provided";

//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-2.5-flash", // replace with a valid model from listModels()
//       contents: prompt,
//     });

//     return response.text; // the generated text
//   } catch (err) {
//     console.error("Gemini API error:", err);
//     return "Error generating response.";
//   }
// }
// console.log(`apikey: ${import.meta.env.VITE_GEMINI_API_KEY}`);

// // Export for use in other files
// export default runChat;

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});
console.log(import.meta.env.VITE_GEMINI_API_KEY);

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
      })
    }
    if (image) {
      const base64Data = image.split(",")[1];
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: base64Data,
        },
      })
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
