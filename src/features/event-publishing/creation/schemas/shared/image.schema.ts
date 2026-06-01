import z from "zod";

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8MB
export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const uploadedImageSchema = z.object({
  url: z.string().url(),
  name: z.string(),
  size: z.number().int().positive().max(MAX_IMAGE_BYTES),
  type: z.enum(ACCEPTED_IMAGE_TYPES),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
});

export type UploadedImage = z.infer<typeof uploadedImageSchema>;
