// run.js

// import { GoogleGenerativeAI } from "@google/generative-ai";
// WARNING: Storing your API key directly in code is insecure and not recommended for production.
// For quick tests, it's okay, but for any real application, use environment variables.
// const apiKey = "AIzaSyCXQmZZuFm-fpGQNv6aDnILpX1uHa4SqDQ"; 
import {GoogleGenAI} from '@google/genai';
const GEMINI_API_KEY = "AIzaSyCXQmZZuFm-fpGQNv6aDnILpX1uHa4SqDQ";

const ai = new GoogleGenAI({apiKey: GEMINI_API_KEY});

async function main() {
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash-001',
    contents: 'Why is the sky blue?',
  });
  console.log(response.text);
}

main();