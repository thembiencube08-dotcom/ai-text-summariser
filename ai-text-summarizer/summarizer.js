require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const apiKey = process.env.GOOGLE_API_KEY;
console.log("API Key loaded:", apiKey ? "YES" : "NO");


if (!apiKey) {
  throw new Error("API_KEY_MISSING");
}

const genAI = new GoogleGenerativeAI(apiKey);

async function summarizeText(text) {
  try {
    const model = genAI.getGenerativeModel({
      model:   "gemini-2.5-flash",
      generationConfig: { temperature: 0.3 },
    });

    const prompt = `Summarize the following text clearly and concisely:\n\n${text}`;
    const result = await model.generateContent(prompt);
    const summary = result.response.text();

    console.log("✅ Summary:", summary);
    return summary;

  } catch (error) {
    if (error.message === "API_KEY_MISSING") {
      console.error("❌ Error: API key is missing. Please configure OPENAI_API_KEY or GOOGLE_API_KEY in your .env file.");
    } else if (error.status === 401 || error.message.includes("401") || error.message.includes("API key")) {
      console.error("❌ Error: Invalid API key. Please check your API key in .env");
    } else if (error.status === 429 || error.message.includes("429")) {
      console.error("❌ Error: Rate limit exceeded. Please try again later.");
    } else {
      console.error("❌ Error:", error.message || error);
    }
    throw error;
  }
}

// Test with sample textnode summarizer.js
const sampleText = `Artificial intelligence (AI) is intelligence demonstrated by machines, 
as opposed to natural intelligence displayed by animals including humans. 
Leading AI textbooks define the field as the study of intelligent agents: 
any system that perceives its environment and takes actions that maximize its 
chance of achieving its goals.`;

summarizeText(sampleText);