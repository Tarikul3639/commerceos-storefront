import { z } from "zod"

export const trackOrderSchema = z.object({
  orderNumber: z
    .string()
    .trim()
    .min(1, "Enter your order number.")
    .max(100, "Order number is too long."),
})

export type TrackOrderFormValues = z.infer<typeof trackOrderSchema>
