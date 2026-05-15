import { NextResponse } from "next/server";
import { z } from "zod";

import { sendCoachMessage } from "@/services/chat/chat-service";

const chatSchema = z.object({
  userId: z.string(),
  content: z.string().min(1)
});

export async function POST(request: Request) {
  const body = chatSchema.parse(await request.json());
  const result = await sendCoachMessage(body);
  return NextResponse.json(result);
}
