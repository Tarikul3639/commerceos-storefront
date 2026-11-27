import type {
  OrderStatus,
  PaymentStatus,
} from "@/features/account/orders/types/order.types"

export interface PublicOrderTracking {
  orderNumber: string
  status: OrderStatus
  paymentStatus: PaymentStatus
  total: string
  items: {
    productId: string
    productName: string
    imageUrl: string | null
    quantity: number
    unitPrice: string
    variantColor: string | null
    variantSize: string | null
  }[]
  createdAt: string
  updatedAt: string
}
