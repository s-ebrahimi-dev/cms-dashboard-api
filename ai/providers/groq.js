
import { groq } from "@ai-sdk/groq";
import { generateText } from "ai";

export async function generateWithGroq(message) {
  const result = await generateText({
    model: groq("llama-3.3-70b-versatile"),
    prompt: message,
  });

  return result.text;
}
