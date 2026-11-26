import { z } from "zod"

const bangladeshPhonePattern = /^(?:\+?8801|01)[3-9]\d{8}$/

export const addressSchema = z.object({
  label: z.enum(["HOME", "WORK", "OTHER"]),
  recipientName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100),
  phone: z
    .string()
    .trim()
    .regex(bangladeshPhonePattern, "Enter a valid Bangladesh phone number."),
  addressLine: z
    .string()
    .trim()
    .min(5, "Address must be at least 5 characters.")
    .max(500),
  area: z.string().trim().max(100).optional(),
  districtCity: z
    .string()
    .trim()
    .min(2, "District / city is required.")
    .max(100),
  postalCode: z.string().trim().max(20).optional(),
  country: z.string().trim().min(2, "Country is required.").max(100),
  isDefault: z.boolean(),
})

export type AddressFormValues = z.infer<typeof addressSchema>
