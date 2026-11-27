"use client"

import Link from "next/link"
import { AlertCircle, ArrowLeft, Package, ShoppingBag } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CartItem } from "@/features/cart/components/cart-item"
import { toReadOnlyCartItem } from "@/features/cart/utils/to-read-only-cart-item"
import { usePublicOrderTracking } from "@/features/orders-track/hooks/use-public-order-tracking"
import type { PublicOrderTracking } from "@/features/orders-track/types/order-tracking.types"
import type { OrderStatus } from "@/features/account/orders/types/order.types"
import {
  formatOrderCurrency,
  formatOrderDate,
  getPaymentStatusLabel,
} from "@/features/account/orders/utils/order-formatters"
import {
  PaymentStatusBadge,
  OrderStatusBadge,
} from "@/features/account/orders/components/order-status-badge"

import { OrderTrackingProgress } from "./order-tracking-progress"
import { OrderTrackingStatusMessage } from "./order-tracking-status-message"

interface PublicOrderTrackingPageProps {
  orderNumber: string
}

const ORDER_TRACKING_SAMPLE: PublicOrderTracking = {
  orderNumber: "ORD-20261126-000001",
  status: "PROCESSING",
  paymentStatus: "PAID",
  total: "2499.00",
  createdAt: "2026-11-26T10:00:00.000Z",
  updatedAt: "2026-11-26T12:30:00.000Z",
  items: [
    {
      productId: "sample-product-1",
      productName: "Everyday Essential T-Shirt",
      imageUrl: null,
      quantity: 1,
      unitPrice: "1499.00",
      variantColor: "Black",
      variantSize: "M",
    },
    {
      productId: "sample-product-2",
      productName: "Classic Cotton Cap",
      imageUrl: null,
      quantity: 1,
      unitPrice: "1000.00",
      variantColor: "Navy",
      variantSize: null,
    },
  ],
}

function OrderTrackingNotFound({ onRetry }: { onRetry: () => void }) {
  return (
    <section className="mx-auto w-full max-w-3xl space-y-5 px-4 py-12 sm:px-6">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link href="/track-order">
          <ArrowLeft className="mr-2 size-4" />
          Track another order
        </Link>
      </Button>
      <Card className="gap-3 rounded-none py-8 text-center shadow-none">
        <CardContent className="space-y-3 px-6">
          <div className="mx-auto flex size-12 items-center justify-center border bg-muted">
            <Package className="size-5 text-muted-foreground" />
          </div>
          <h1 className="text-lg font-semibold">Order not found</h1>
          <p className="text-sm text-muted-foreground">
            We couldn’t find an order with that number. Check it and try again.
          </p>
          <Button asChild size="sm" variant="outline">
            <Link href="/track-order">Try another order number</Link>
          </Button>
          <Button size="sm" variant="ghost" onClick={onRetry}>
            Retry
          </Button>
        </CardContent>
      </Card>
    </section>
  )
}

function CancelledOrderProgress() {
  return (
    <div className="flex items-start gap-3 border border-destructive/30 bg-destructive/5 p-4">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertCircle className="size-4" />
      </span>
      <div>
        <p className="text-sm font-semibold text-destructive">
          Order cancelled
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          No further delivery updates will be provided for this order.
        </p>
      </div>
    </div>
  )
}

export function PublicOrderTrackingPage({
  orderNumber,
}: PublicOrderTrackingPageProps) {
  const {
    data: order,
    isLoading,
    isError,
    refetch,
  } = usePublicOrderTracking(orderNumber)

  if (!isLoading && (isError || !order)) {
    return <OrderTrackingNotFound onRetry={() => void refetch()} />
  }

  const trackingOrder = order ?? ORDER_TRACKING_SAMPLE
  const activeStatus =
    trackingOrder.status === "CANCELLED" ? null : trackingOrder.status
  const cancelled = activeStatus === null
  const currentDescription = activeStatus
    ? getCurrentDescription(activeStatus)
    : "This order has been cancelled. If you need help, please contact our support team."

  if (isLoading) {
    return (
      <section
        aria-label="Loading order tracking details"
        className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-12"
      >
        <Skeleton className="h-8 w-40" />
        <div className="space-y-3 border-b pb-6">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-8 w-64 max-w-full" />
          <Skeleton className="h-4 w-44" />
        </div>
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-64 w-full" />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <Skeleton className="h-72 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
      </section>
    )
  }

  return (
    <section className="relative isolate mx-auto w-full max-w-5xl space-y-6 overflow-hidden bg-background px-4 py-8 sm:px-6 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="absolute -top-16 -left-16 size-52 rounded-full bg-primary/10 blur-[90px]" />
        <div className="absolute -right-16 -bottom-16 size-56 rounded-full bg-primary/5 blur-[95px]" />
      </div>

      <div className="relative z-10 space-y-6">
        <Button asChild variant="ghost" size="sm" className="-ml-3">
          <Link href="/track-order">
            <ArrowLeft className="mr-2 size-4" />
            Track another order
          </Link>
        </Button>

        <div className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 space-y-1.5">
            <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
              Order tracking
            </p>
            <h1 className="text-xl font-semibold tracking-tight break-all sm:text-2xl">
              {trackingOrder.orderNumber}
            </h1>
            <p className="text-sm text-muted-foreground">
              Placed on {formatOrderDate(trackingOrder.createdAt)}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <OrderStatusBadge status={trackingOrder.status} />
            <PaymentStatusBadge status={trackingOrder.paymentStatus} />
          </div>
        </div>

        <OrderTrackingStatusMessage
          status={trackingOrder.status}
          description={currentDescription}
          updatedAt={trackingOrder.updatedAt}
          formatDate={formatOrderDate}
        />

        <Card className="gap-0 rounded-none py-0 shadow-none">
          <CardHeader className="border-b px-4 py-4 sm:px-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-base font-semibold">
                Delivery progress
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                {cancelled
                  ? "Tracking stopped"
                  : trackingOrder.status === "DELIVERED"
                    ? "All steps completed"
                    : `Step ${getTrackingStep(activeStatus!)} of 5`}
              </p>
            </div>
          </CardHeader>
          <CardContent className="px-4 py-6 sm:px-6 sm:py-7">
            {cancelled ? (
              <CancelledOrderProgress />
            ) : (
              <OrderTrackingProgress
                currentStatus={activeStatus!}
                updatedAt={trackingOrder.updatedAt}
                formatDate={formatOrderDate}
              />
            )}
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <Card className="gap-0 overflow-hidden rounded-none py-0 shadow-none">
            <CardHeader className="flex-row items-center justify-between gap-3 border-b px-4 py-4 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center border bg-muted">
                  <ShoppingBag className="size-4 text-muted-foreground" />
                </span>
                <div className="min-w-0">
                  <CardTitle className="text-base font-semibold">
                    Items in this order
                  </CardTitle>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {trackingOrder.items.length}{" "}
                    {trackingOrder.items.length === 1 ? "item" : "items"}{" "}
                    purchased
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 divide-y px-2 pt-2 sm:px-4 sm:pt-4">
              {trackingOrder.items.map((item, index) => (
                <CartItem
                  key={`${item.productId}-${index}`}
                  item={toReadOnlyCartItem({
                    id: `${item.productId}-${index}`,
                    productId: item.productId,
                    name: item.productName,
                    imageUrl: item.imageUrl,
                    price: Number(item.unitPrice),
                    quantity: item.quantity,
                    variantColor: item.variantColor,
                    variantSize: item.variantSize,
                  })}
                  readOnly
                />
              ))}
            </CardContent>
          </Card>

          <Card className="h-fit gap-0 rounded-none py-0 shadow-none">
            <CardHeader className="border-b px-4 py-4">
              <CardTitle className="text-base font-semibold">
                Order summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 px-4 py-4">
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-muted-foreground">Payment status</span>
                <span className="font-medium">
                  {getPaymentStatusLabel(trackingOrder.paymentStatus)}
                </span>
              </div>
              <div className="flex justify-between gap-3 border-t pt-3 text-sm font-semibold">
                <span>Order total</span>
                <span>{formatOrderCurrency(trackingOrder.total)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

function getCurrentDescription(status: Exclude<OrderStatus, "CANCELLED">) {
  const descriptions: Record<Exclude<OrderStatus, "CANCELLED">, string> = {
    PENDING: "We’ve received your order and it is in our system.",
    CONFIRMED: "Your order details and payment are being verified.",
    PROCESSING: "Our team is preparing your items for dispatch.",
    SHIPPED: "Your package has been dispatched and is on its way.",
    DELIVERED: "Your order has been successfully delivered.",
  }

  return descriptions[status]
}

function getTrackingStep(status: Exclude<OrderStatus, "CANCELLED">) {
  const steps: Exclude<OrderStatus, "CANCELLED">[] = [
    "PENDING",
    "CONFIRMED",
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
  ]

  return steps.indexOf(status) + 1
}
