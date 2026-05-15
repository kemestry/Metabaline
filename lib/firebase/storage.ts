import { getAdminStorage } from "@/lib/firebase/admin";

export async function generateSignedUploadUrl(filePath: string) {
  const bucket = getAdminStorage().bucket();
  const file = bucket.file(filePath);

  const [url] = await file.getSignedUrl({
    action: "write",
    expires: Date.now() + 1000 * 60 * 15,
    contentType: "image/jpeg"
  });

  return url;
}

export async function deleteUploadFile(filePath: string) {
  await getAdminStorage().bucket().file(filePath).delete({ ignoreNotFound: true });
}
