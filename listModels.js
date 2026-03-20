// listModels.js

import { GoogleGenerativeAI } from "@google/generative-ai";

// Replace this with your actual API key
const genAI = new GoogleGenerativeAI("AIzaSyDoZfxsNxuMFz-rvUxSHzenWVNraI75cKs");

async function run() {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro-latest" }); // ✅ Correct model ID

  const result = await model.generateContent("Write a short poem about stars.");
  const response = await result.response;
  const text = response.text();

  console.log(text);
}

run().catch(console.error);
