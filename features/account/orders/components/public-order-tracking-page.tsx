"use client"

import Link from "next/link"
import {
  ArrowLeft,
  Check,
  Clock3,
  Loader2,
  Package,
  PackageCheck,
  Truck,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { usePublicOrderTracking } from "../hooks/use-public-order-tracking"
import type { OrderStatus } from "../types/order.types"
import {
  formatOrderCurrency,
  formatOrderDate,
  getOrderStatusLabel,
  getPaymentStatusLabel,
} from "../utils/order-formatters"
import { OrderStatusBadge, PaymentStatusBadge } from "./order-status-badge"

const trackingSteps: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
]

const stepDescriptions: Record<OrderStatus, string> = {
  PENDING: "Your order has been received.",
  CONFIRMED: "Your order has been confirmed.",
  PROCESSING: "Your order is being prepared.",
  SHIPPED: "Your order is on its way.",
  DELIVERED: "Your order has been delivered.",
  CANCELLED: "This order has been cancelled.",
}

const stepIcons = [Clock3, Check, Package, Truck, PackageCheck]

export function PublicOrderTrackingPage({
  orderNumber,
}: {
  orderNumber: string
}) {
  const {
    data: order,
    isLoading,
    isError,
    refetch,
  } = usePublicOrderTracking(orderNumber)

  if (isLoading) {
    return (
      <section className="mx-auto flex min-h-96 max-w-4xl items-center justify-center px-4">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </section>
    )
  }

  if (isError || !order) {
    return (
      <section className="mx-auto w-full max-w-3xl space-y-5 px-4 py-12 sm:px-6">
        <Button asChild variant="ghost" size="sm" className="-ml-3">
          <Link href="/track-order">
            <ArrowLeft className="mr-2 size-4" /> Track another order
          </Link>
        </Button>
        <Card className="gap-3 rounded-none py-8 text-center shadow-none">
          <CardContent className="space-y-3 px-6">
            <PackageSearchIcon />
            <h1 className="text-lg font-semibold">Order not found</h1>
            <p className="text-sm text-muted-foreground">
              We couldn’t find an order with that number. Check it and try
              again.
            </p>
            <Button asChild size="sm" variant="outline">
              <Link href="/track-order">Try another order number</Link>
            </Button>
            <Button size="sm" variant="ghost" onClick={() => void refetch()}>
              Retry
            </Button>
          </CardContent>
        </Card>
      </section>
    )
  }

  const currentStep = trackingSteps.indexOf(order.status)
  const cancelled = order.status === "CANCELLED"

  return (
    <section className="mx-auto w-full max-w-4xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link href="/track-order">
          <ArrowLeft className="mr-2 size-4" /> Track another order
        </Link>
      </Button>

      <div className="flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 space-y-1">
          <p className="text-xs text-muted-foreground">Order number</p>
          <h1 className="text-xl font-semibold tracking-tight break-all sm:text-2xl">
            {order.orderNumber}
          </h1>
          <p className="text-sm text-muted-foreground">
            Placed on {formatOrderDate(order.createdAt)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <OrderStatusBadge status={order.status} />
          <PaymentStatusBadge status={order.paymentStatus} />
        </div>
      </div>

      <Card className="gap-0 rounded-none py-0 shadow-none">
        <CardHeader className="border-b px-4 py-4 sm:px-5">
          <CardTitle className="text-base font-medium">
            Order progress
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 py-5 sm:px-6 sm:py-7">
          {cancelled ? (
            <div className="border border-destructive/30 bg-destructive/5 p-4">
              <p className="font-medium text-destructive">Order cancelled</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {stepDescriptions.CANCELLED}
              </p>
            </div>
          ) : (
            <ol className="space-y-5">
              {trackingSteps.map((step, index) => {
                const Icon = stepIcons[index]
                const completed = index <= currentStep
                const current = index === currentStep
                return (
                  <li key={step} className="flex items-start gap-3">
                    <div
                      className={`flex size-9 shrink-0 items-center justify-center border ${completed ? "border-foreground bg-foreground text-background" : "border-border bg-muted text-muted-foreground"}`}
                    >
                      <Icon className="size-4" />
                    </div>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-medium">
                          {getOrderStatusLabel(step)}
                        </p>
                        {current && (
                          <span className="text-xs text-muted-foreground">
                            Current status
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {stepDescriptions[step]}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ol>
          )}
          <p className="mt-5 border-t pt-4 text-xs text-muted-foreground">
            Last status update: {formatOrderDate(order.updatedAt)}
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <Card className="gap-0 rounded-none py-0 shadow-none">
          <CardHeader className="border-b px-4 py-4 sm:px-5">
            <CardTitle className="text-base font-medium">
              Items in this order ({order.items.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="divide-y px-4 sm:px-5">
            {order.items.map((item, index) => (
              <div
                key={index}
                className="flex items-start justify-between gap-4 py-4"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center border bg-muted">
                    <Package className="size-4 text-muted-foreground" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{item.productName}</p>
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
              <span className="text-muted-foreground">Payment status</span>
              <span>{getPaymentStatusLabel(order.paymentStatus)}</span>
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

function PackageSearchIcon() {
  return (
    <div className="mx-auto flex size-12 items-center justify-center border bg-muted">
      <Package className="size-5 text-muted-foreground" />
    </div>
  )
}
