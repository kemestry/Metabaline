import { FieldValue } from "firebase-admin/firestore";

import { analyzeImageWithVision, generateTextResponse } from "@/lib/ai/client";
import { buildAnalysisPrompt } from "@/lib/ai/prompts";
import { getAdminDb } from "@/lib/firebase/admin";
import { sanitizeAiOutput } from "@/lib/safety/policy";
import type { UploadType } from "@/types/domain";

function buildVisionPrompt(uploadType: UploadType) {
  return `Extract concise structured context from this ${uploadType} image. Include visible text, likely items, and notable patterns.`;
}

export async function analyzeUpload({
  uploadId,
  userId,
  uploadType,
  imageUrl,
  fastingEnabled,
  goals
}: {
  uploadId: string;
  userId: string;
  uploadType: UploadType;
  imageUrl: string;
  fastingEnabled: boolean;
  goals: string[];
}) {
  await getAdminDb().collection("uploads").doc(uploadId).update({
    processingStatus: "processing"
  });

  const extractedText = await analyzeImageWithVision({
    imageUrl,
    prompt: buildVisionPrompt(uploadType)
  });

  const summary = await generateTextResponse(
    buildAnalysisPrompt({
      uploadType,
      extractedText,
      structuredData: { uploadType },
      fastingEnabled,
      goals
    })
  );

  const safeSummary = sanitizeAiOutput(summary, {
    sensitive: uploadType === "bloodwork" || uploadType === "supplement"
  });

  const ref = getAdminDb().collection("analyses").doc();
  await ref.set({
    uploadId,
    userId,
    summary: safeSummary,
    context: extractedText,
    extractedText,
    disclaimerShown: uploadType !== "meal",
    createdAt: FieldValue.serverTimestamp()
  });

  await getAdminDb().collection("uploads").doc(uploadId).update({
    processingStatus: "complete"
  });

  return {
    analysisId: ref.id,
    summary: safeSummary
  };
}
