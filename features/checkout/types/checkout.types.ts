export type CustomerAddress = {
  id: string
  label: "HOME" | "WORK" | "OTHER"
  recipientName: string
  phone: string
  addressLine: string
  area: string | null
  districtCity: string
  postalCode: string | null
  country: string
  isDefault: boolean
}

export type PromoPreview = {
  valid: boolean
  code: string
  promoDiscount: string
  subtotal: string
  total: string
  message: string
}

export type CreatedOrder = {
  id: string
  orderNumber: string
  total: string
}

export type CreatedPayment = {
  id: string
  checkoutUrl?: string
  status: string
}

export type PaymentMethod = "CASH" | "CARD"
