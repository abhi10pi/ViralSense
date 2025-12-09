import OpenAI from "openai";
import { CAMPAIGN_GENERATOR_PROMPT } from "./prompts";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export async function generateCampaignPack({ brand, cluster, platform }: any) {
  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: CAMPAIGN_GENERATOR_PROMPT,
        },
        {
          role: "user",
          content: JSON.stringify({ brand, trend: cluster, platform }),
        },
      ],
      response_format: { type: "json_object" },
    });

    const text = completion.choices[0]?.message?.content;
    if (!text) throw new Error("No response from OpenAI");
    
    const result = JSON.parse(text);
    return Array.isArray(result) ? result : result.campaigns || [];
  } catch (error) {
    console.error("Campaign generation error:", error);
    return [];
  }
}