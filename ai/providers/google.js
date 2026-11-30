
import { google } from "@ai-sdk/google";
import { generateText } from "ai";

export async function generateWithGoogle(messages) {
  const result = await generateText({
    model: google("gemini-3.8-flash"),
    messages
  });

  return result.text;
}
