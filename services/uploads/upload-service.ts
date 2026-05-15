import { randomUUID } from "crypto";

import { createUploadDocument } from "@/lib/firebase/firestore";
import type { UploadType } from "@/types/domain";

export async function createUpload({
  userId,
  uploadType,
  fileUrl,
  userNote
}: {
  userId: string;
  uploadType: UploadType;
  fileUrl: string;
  userNote?: string;
}) {
  const filePath = `uploads/${userId}/${randomUUID()}`;

  const id = await createUploadDocument({
    userId,
    uploadType,
    fileUrl,
    filePath,
    userNote,
    processingStatus: "queued"
  });

  return { id, filePath };
}
