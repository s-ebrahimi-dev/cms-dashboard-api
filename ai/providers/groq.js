import { groq } from "@ai-sdk/groq";
import { generateText } from "ai";

export async function generateWithGroq(messages) {
  const result = await generateText({
    model: groq("openai/gpt-oss-120b"),
    messages
  });

  return result.text;
}
