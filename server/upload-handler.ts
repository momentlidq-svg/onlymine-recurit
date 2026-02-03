import { storagePut } from "./storage";
import { createKOL, updateKOL, getActiveKOLs } from "./kol";
import { InsertKOL } from "../drizzle/schema";

/**
 * Generate a unique filename for avatar storage
 */
export function generateAvatarFilename(originalName: string, kolId?: number): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  const ext = originalName.split(".").pop() || "jpg";
  
  if (kolId) {
    return `avatars/kol-${kolId}-${timestamp}-${random}.${ext}`;
  }
  return `avatars/batch-${timestamp}-${random}.${ext}`;
}

/**
 * Upload avatar for existing KOL
 */
export async function uploadKOLAvatar(
  kolId: number,
  fileBuffer: Buffer,
  fileName: string,
  mimeType: string = "image/jpeg"
): Promise<{ url: string; key: string }> {
  try {
    const fileKey = generateAvatarFilename(fileName, kolId);
    const result = await storagePut(fileKey, fileBuffer, mimeType);

    // Update KOL with new avatar URL
    await updateKOL(kolId, { avatarUrl: result.url });

    return result;
  } catch (error) {
    console.error("[Upload] Failed to upload KOL avatar:", error);
    throw error;
  }
}

/**
 * Batch upload avatars and create/update KOL profiles
 * If KOL with same name exists, update it; otherwise create new
 */
export async function batchUploadAvatars(
  files: Array<{ buffer: Buffer; fileName: string; mimeType: string }>,
  kolNames: string[]
): Promise<Array<{ success: boolean; kolName: string; url?: string; error?: string }>> {
  const results: Array<{ success: boolean; kolName: string; url?: string; error?: string }> = [];

  // Get existing KOLs for lookup
  const existingKOLs = await getActiveKOLs();
  const kolMap = new Map(existingKOLs.map(k => [k.name.toLowerCase(), k]));

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const kolName = kolNames[i] || file.fileName.split(".")[0];

    try {
      const fileKey = generateAvatarFilename(file.fileName);
      const uploadResult = await storagePut(fileKey, file.buffer, file.mimeType);

      // Check if KOL exists
      const existingKOL = kolMap.get(kolName.toLowerCase());

      if (existingKOL) {
        // Update existing KOL
        await updateKOL(existingKOL.id, { avatarUrl: uploadResult.url });
        results.push({
          success: true,
          kolName,
          url: uploadResult.url,
        });
      } else {
        // Create new KOL
        const newKOLData: InsertKOL = {
          name: kolName,
          avatarUrl: uploadResult.url,
          email: `${kolName.toLowerCase().replace(/\s+/g, "-")}@onlymine.local`,
          isActive: 1,
        };

        await createKOL(newKOLData);
        results.push({
          success: true,
          kolName,
          url: uploadResult.url,
        });
      }
    } catch (error) {
      results.push({
        success: false,
        kolName,
        error: error instanceof Error ? error.message : "Unknown error",
      });
      console.error(`[Upload] Failed to upload avatar for ${kolName}:`, error);
    }
  }

  return results;
}
