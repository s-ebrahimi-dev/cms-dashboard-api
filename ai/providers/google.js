
import { google } from "@ai-sdk/google";
import { generateText } from "ai";

export async function generateWithGoogle(message) {
  const result = await generateText({
    model: google("gemini-3.8-flash"),
    prompt: message,
  });

  return result.text;
}
