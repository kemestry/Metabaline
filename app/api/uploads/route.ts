import { NextResponse } from "next/server";
import { z } from "zod";

import { analyzeUpload } from "@/services/analysis/analysis-service";
import { createUpload } from "@/services/uploads/upload-service";

const uploadSchema = z.object({
  userId: z.string(),
  uploadType: z.enum(["meal", "bloodwork", "supplement"]),
  fileUrl: z.string().url(),
  userNote: z.string().optional(),
  fastingEnabled: z.boolean().default(false),
  goals: z.array(z.string()).default([])
});

export async function POST(request: Request) {
  const body = uploadSchema.parse(await request.json());
  const upload = await createUpload(body);
  const analysis = await analyzeUpload({
    uploadId: upload.id,
    userId: body.userId,
    uploadType: body.uploadType,
    imageUrl: body.fileUrl,
    fastingEnabled: body.fastingEnabled,
    goals: body.goals
  });

  return NextResponse.json({
    upload,
    analysis
  });
}
