import OpenAI from "openai";

let openAiClient: OpenAI | null = null;

function getOpenAiClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  if (!openAiClient) {
    openAiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }

  return openAiClient;
}

export async function generateTextResponse(prompt: string) {
  const response = await getOpenAiClient().responses.create({
    model: process.env.OPENAI_ANALYSIS_MODEL || "gpt-4.1-mini",
    input: prompt
  });

  return response.output_text;
}

export async function analyzeImageWithVision({
  imageUrl,
  prompt
}: {
  imageUrl: string;
  prompt: string;
}) {
  const response = await getOpenAiClient().responses.create({
    model: process.env.OPENAI_VISION_MODEL || "gpt-4.1-mini",
    input: [
      {
        role: "user",
        content: [
          { type: "input_text", text: prompt },
          { type: "input_image", image_url: imageUrl, detail: "auto" }
        ]
      }
    ]
  });

  return response.output_text;
}
