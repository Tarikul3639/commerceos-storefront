import { Badge } from "@/components/ui/badge"

import type { OrderStatus, PaymentStatus } from "../types/order.types"
import {
  getOrderStatusLabel,
  getPaymentStatusLabel,
} from "../utils/order-formatters"

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const variant =
    status === "CANCELLED"
      ? "destructive"
      : status === "DELIVERED"
        ? "default"
        : status === "PENDING"
          ? "secondary"
          : "outline"

  return <Badge variant={variant}>{getOrderStatusLabel(status)}</Badge>
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const variant =
    status === "FAILED" || status === "CANCELLED"
      ? "destructive"
      : status === "PAID"
        ? "default"
        : "secondary"

  return <Badge variant={variant}>{getPaymentStatusLabel(status)}</Badge>
}
