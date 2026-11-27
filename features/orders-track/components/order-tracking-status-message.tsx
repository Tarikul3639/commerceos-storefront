import { AlertCircle, CheckCircle2 } from "lucide-react"

import type { OrderStatus } from "@/features/account/orders/types/order.types"
import { getOrderStatusLabel } from "@/features/account/orders/utils/order-formatters"

interface OrderTrackingStatusMessageProps {
  status: OrderStatus
  description: string
  updatedAt: string
  formatDate: (value: string) => string
}

export function OrderTrackingStatusMessage({
  status,
  description,
  updatedAt,
  formatDate,
}: OrderTrackingStatusMessageProps) {
  const cancelled = status === "CANCELLED"
  const delivered = status === "DELIVERED"

  return (
    <div
      className={
        cancelled
          ? "flex items-start gap-3 border border-destructive/30 bg-destructive/5 p-4 text-destructive sm:p-5"
          : "flex items-start gap-3 border border-primary/20 bg-primary/5 p-4 text-foreground sm:p-5"
      }
    >
      <div className="mt-0.5 shrink-0">
        {cancelled ? (
          <AlertCircle className="size-5 text-destructive" />
        ) : (
          <CheckCircle2 className="size-5 text-primary" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">
          {cancelled
            ? "This order was cancelled"
            : delivered
              ? "Your order has been delivered!"
              : `Your order is ${getOrderStatusLabel(status).toLowerCase()}`}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        <p className="mt-2 text-xs text-muted-foreground">
          Last updated {formatDate(updatedAt)}
        </p>
      </div>
    </div>
  )
}
