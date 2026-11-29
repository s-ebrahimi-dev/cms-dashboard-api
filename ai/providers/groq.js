
import { groq } from "@ai-sdk/groq";
import { generateText } from "ai";

export async function generateWithGroq(message) {
  const result = await generateText({
    model: groq("openai/gpt-oss-120b"),
    prompt: message,
  });

  return result.text;
}
