export type PromoPreview = {
  valid: boolean
  code: string
  promoDiscount: string
  subtotal: string
  total: string
  message: string
}

export type PaymentMethod = "CASH" | "CARD" | "BKASH" | "NAGAD" | "ROCKET"

export type PaymentProvider =
  "MANUAL" | "STRIPE" | "SSL_COMMERZ" | "BKASH" | "NAGAD" | "ROCKET"

export type PaymentGateway = {
  id: string
  provider: PaymentProvider
  displayName: string
  isAvailable: boolean
}
