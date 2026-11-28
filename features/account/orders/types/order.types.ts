export type OrderStatus =
  | "PENDING" | "CONFIRMED" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED"
export type PaymentStatus =
  | "PENDING" | "PAID" | "FAILED" | "REFUNDED" | "CANCELLED"

export interface CustomerOrderItem {
  id: string
  quantity: number
  unitPrice: string
  subtotal: string
  productId: string
  product: { id: string; name: string; imageUrl: string | null }
  variantId: string | null
  variantSku: string | null
  variantColor: string | null
  variantSize: string | null
  createdAt: string
  updatedAt: string
}

export interface CustomerOrder {
  id: string
  orderNumber: string
  subtotal: string
  discount: string
  promoDiscount?: string
  discountCode?: string | null
  tax: string
  total: string
  paymentStatus: PaymentStatus
  status: OrderStatus
  cancellationReason: string | null
  items: CustomerOrderItem[]
  createdAt: string
  updatedAt: string
}

export interface CustomerOrdersResponse {
  data: CustomerOrder[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
    hasNextPage: boolean
    hasPreviousPage: boolean
  }
}
export interface CustomerOrderQuery {
  page?: number
  limit?: number
  search?: string
  status?: OrderStatus
}
