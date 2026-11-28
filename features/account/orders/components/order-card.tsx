import Link from "next/link"
import { ArrowRight, CalendarDays } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { CartItem } from "@/features/cart/components/cart-item"
import { toReadOnlyCartItem } from "@/features/cart/utils/to-read-only-cart-item"
import type { CustomerOrder } from "../types/order.types"
import { formatOrderCurrency, formatOrderDate } from "../utils/order-formatters"
import { OrderStatusBadge, PaymentStatusBadge } from "./order-status-badge"

export function OrderCard({ order }: { order: CustomerOrder }) {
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
          <CalendarDays className="size-3.5" /> Placed on{" "}
          {formatOrderDate(order.createdAt)}
        </div>
      </CardHeader>
      <CardContent className="space-y-4 px-4 py-4 sm:px-5">
        {order.status === "CANCELLED" && order.cancellationReason && (
          <Alert variant="destructive">
            <AlertTitle>Cancellation reason</AlertTitle>
            <AlertDescription>{order.cancellationReason}</AlertDescription>
          </Alert>
        )}
        <p className="text-xs font-medium text-muted-foreground">
          {order.items.length}{" "}
          {order.items.length === 1 ? "product" : "products"}
        </p>
        {order.items.map((item) => (
          <CartItem
            key={item.id}
            item={toReadOnlyCartItem({
              id: item.id,
              productId: item.productId,
              name: item.product.name,
              imageUrl: item.product.imageUrl,
              price: Number(item.unitPrice),
              quantity: item.quantity,
              variantId: item.variantId,
              variantSku: item.variantSku,
              variantColor: item.variantColor,
              variantSize: item.variantSize,
            })}
            readOnly
          />
        ))}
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
          className="w-full rounded-sm sm:w-auto"
        >
          <Link href={`/account/orders/${order.id}`}>
            View order details <ArrowRight className="ml-2 size-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
