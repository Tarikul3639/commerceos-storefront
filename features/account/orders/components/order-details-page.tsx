"use client"

import Link from "next/link"
import { ArrowLeft, CalendarDays, Loader2, Package } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useCustomerOrderQuery } from "../hooks/use-customer-orders"
import { formatOrderCurrency, formatOrderDate } from "../utils/order-formatters"
import { OrderStatusBadge, PaymentStatusBadge } from "./order-status-badge"

export function OrderDetailsPage({ orderId }: { orderId: string }) {
  const {
    data: order,
    isLoading,
    isError,
    refetch,
  } = useCustomerOrderQuery(orderId)

  if (isLoading) {
    return (
      <section className="mx-auto w-full max-w-5xl space-y-6">
        <div className="h-8 w-40 animate-pulse bg-muted" />
        <div className="h-56 animate-pulse border bg-muted/40" />
        <div className="h-64 animate-pulse border bg-muted/40" />
      </section>
    )
  }

  if (isError || !order) {
    return (
      <section className="mx-auto w-full max-w-5xl space-y-4">
        <Button asChild variant="ghost" size="sm" className="-ml-3">
          <Link href="/account/orders">
            <ArrowLeft className="mr-2 size-4" /> Back to my orders
          </Link>
        </Button>
        <div className="border px-6 py-12 text-center">
          <h1 className="text-base font-semibold">Order not found</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            We couldn’t load this order. It may not exist or may not belong to
            your account.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => void refetch()}
          >
            Try again
          </Button>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link href="/account/orders">
          <ArrowLeft className="mr-2 size-4" /> Back to my orders
        </Link>
      </Button>

      <div className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-1">
          <p className="text-xs text-muted-foreground">Order number</p>
          <h1 className="text-xl font-semibold tracking-tight break-all">
            {order.orderNumber}
          </h1>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="size-4" />
            Placed on {formatOrderDate(order.createdAt)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <OrderStatusBadge status={order.status} />
          <PaymentStatusBadge status={order.paymentStatus} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="gap-0 rounded-none py-0 shadow-none">
          <CardHeader className="border-b px-4 py-4 sm:px-5">
            <CardTitle className="text-base font-medium">
              Items in this order ({order.items.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="divide-y px-4 sm:px-5">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex min-w-0 items-start justify-between gap-4 py-4"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center border bg-muted">
                    <Package className="size-4 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-medium">{item.product.name}</p>
                    {(item.variantColor ||
                      item.variantSize ||
                      item.variantSku) && (
                      <p className="text-xs text-muted-foreground">
                        {[item.variantColor, item.variantSize, item.variantSku]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      Qty: {item.quantity} ×{" "}
                      {formatOrderCurrency(item.unitPrice)}
                    </p>
                  </div>
                </div>
                <p className="shrink-0 text-sm font-medium">
                  {formatOrderCurrency(item.subtotal)}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="h-fit gap-0 rounded-none py-0 shadow-none">
          <CardHeader className="border-b px-4 py-4">
            <CardTitle className="text-base font-medium">
              Order summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 px-4 py-4">
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatOrderCurrency(order.subtotal)}</span>
            </div>
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-muted-foreground">Discount</span>
              <span>-{formatOrderCurrency(order.discount)}</span>
            </div>
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span>{formatOrderCurrency(order.tax)}</span>
            </div>
            <div className="flex justify-between gap-3 border-t pt-3 text-sm font-semibold">
              <span>Order total</span>
              <span>{formatOrderCurrency(order.total)}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
