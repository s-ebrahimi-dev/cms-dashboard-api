import { google } from "@ai-sdk/google";
import { generateText } from "ai";

export async function askAI(message) {

  const result = await generateText({
    model: google("gemini-2.5-flash"),

    prompt: message
  });

  return result.text;
}