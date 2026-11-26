import Link from "next/link"
import { ArrowRight, CalendarDays, Package } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import type { CustomerOrder } from "../types/order.types"
import { formatOrderCurrency, formatOrderDate } from "../utils/order-formatters"
import { OrderStatusBadge, PaymentStatusBadge } from "./order-status-badge"

export function OrderCard({ order }: { order: CustomerOrder }) {
  const visibleItems = order.items.slice(0, 2)
  const remainingItems = order.items.length - visibleItems.length

  return (
    <Card className="gap-0 rounded-none py-0 shadow-none">
      <CardHeader className="gap-3 border-b px-4 py-4 sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-1">
            <p className="text-xs text-muted-foreground">Order number</p>
            <p className="text-sm font-semibold break-all">
              {order.orderNumber}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <OrderStatusBadge status={order.status} />
            <PaymentStatusBadge status={order.paymentStatus} />
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarDays className="size-3.5" />
          Placed on {formatOrderDate(order.createdAt)}
        </div>
      </CardHeader>

      <CardContent className="space-y-3 px-4 py-4 sm:px-5">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="flex min-w-0 items-start justify-between gap-4 text-sm"
          >
            <div className="flex min-w-0 items-start gap-2">
              <Package className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0">
                <p className="line-clamp-2 font-medium">{item.product.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {[
                    item.variantColor,
                    item.variantSize,
                    `Qty: ${item.quantity}`,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
            </div>
            <p className="shrink-0 text-sm font-medium">
              {formatOrderCurrency(item.subtotal)}
            </p>
          </div>
        ))}
        {remainingItems > 0 && (
          <p className="text-xs text-muted-foreground">
            +{remainingItems} more {remainingItems === 1 ? "item" : "items"}
          </p>
        )}
      </CardContent>

      <CardFooter className="flex flex-col items-stretch justify-between gap-3 border-t px-4 py-4 sm:flex-row sm:items-center sm:px-5">
        <div className="flex items-center justify-between gap-3 sm:justify-start">
          <span className="text-sm text-muted-foreground">Order total</span>
          <span className="text-base font-semibold">
            {formatOrderCurrency(order.total)}
          </span>
        </div>
        <Button
          asChild
          variant="outline"
          size="sm"
          className="w-full sm:w-auto"
        >
          <Link href={`/account/orders/${order.id}`}>
            View order details <ArrowRight className="ml-2 size-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
