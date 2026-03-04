import { z } from "zod";
import {
  ACCEPTED_IMAGE_TYPES,
  ACCEPTED_PDF_TYPES,
  MAX_FILE_SIZE,
  MAX_IMAGE_SIZE,
} from "@/lib/constants";

export const uploadSchema = z.object({
  pdfFile: z
    .instanceof(File, { message: "PDF file is required." })
    .refine((file) => ACCEPTED_PDF_TYPES.includes(file.type), {
      message: "Only PDF files are supported.",
    })
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: "PDF file must be 50MB or less.",
    }),
  coverImage: z
    .instanceof(File)
    .optional()
    .refine((file) => !file || ACCEPTED_IMAGE_TYPES.includes(file.type), {
      message: "Cover image must be JPG, PNG, or WebP.",
    })
    .refine((file) => !file || file.size <= MAX_IMAGE_SIZE, {
      message: "Cover image must be 10MB or less.",
    }),
  title: z.string().min(2, "Title is required."),
  author: z.string().min(2, "Author name is required."),
  voice: z.string().min(1, "Please select a voice."),
});
