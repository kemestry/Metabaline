import { appendMessages, getRecentContext } from "@/lib/firebase/firestore";
import { buildCoachPrompt } from "@/lib/ai/prompts";
import { generateTextResponse } from "@/lib/ai/client";
import { sanitizeAiOutput } from "@/lib/safety/policy";

export async function sendCoachMessage({
  userId,
  content
}: {
  userId: string;
  content: string;
}) {
  const context = await getRecentContext(userId);
  const prompt = buildCoachPrompt({
    question: content,
    context
  });

  const response = sanitizeAiOutput(await generateTextResponse(prompt));

  await appendMessages(userId, [
    { role: "user", content },
    { role: "assistant", content: response }
  ]);

  return { response };
}
