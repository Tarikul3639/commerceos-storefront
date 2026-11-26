import { z } from "zod"

const bangladeshPhonePattern = /^(?:\+?8801|01)[3-9]\d{8}$/

export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name cannot exceed 100 characters."),
  phone: z.union([
    z.literal(""),
    z
      .string()
      .trim()
      .regex(bangladeshPhonePattern, "Enter a valid Bangladesh phone number."),
  ]),
  avatarUrl: z.string().nullable(),
  publicId: z.string().nullable(),
})

export type ProfileFormValues = z.infer<typeof profileSchema>
