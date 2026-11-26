import type { OrderStatus, PaymentStatus } from "./order.types"

export interface PublicOrderTracking {
  orderNumber: string
  status: OrderStatus
  paymentStatus: PaymentStatus
  total: string
  items: {
    productName: string
    quantity: number
    variantColor: string | null
    variantSize: string | null
  }[]
  createdAt: string
  updatedAt: string
}
