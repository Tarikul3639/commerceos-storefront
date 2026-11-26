"use client"

import Link from "next/link"
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock3,
  Loader2,
  Package,
  PackageCheck,
  Truck,
  type LucideIcon,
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

const trackingSteps: {
  status: OrderStatus
  description: string
  Icon: LucideIcon
}[] = [
  {
    status: "PENDING",
    description: "We’ve received your order and it is in our system.",
    Icon: Clock3,
  },
  {
    status: "CONFIRMED",
    description: "Your order details and payment are being verified.",
    Icon: Check,
  },
  {
    status: "PROCESSING",
    description: "Our team is preparing your items for dispatch.",
    Icon: Package,
  },
  {
    status: "SHIPPED",
    description: "Your package has been dispatched and is on its way.",
    Icon: Truck,
  },
  {
    status: "DELIVERED",
    description: "Your order has been successfully delivered.",
    Icon: PackageCheck,
  },
]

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
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Loader2 className="size-5 animate-spin" />
          Loading your order tracking...
        </div>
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
            <div className="mx-auto flex size-12 items-center justify-center border bg-muted">
              <Package className="size-5 text-muted-foreground" />
            </div>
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

  const currentStep = trackingSteps.findIndex(
    (step) => step.status === order.status
  )
  const cancelled = order.status === "CANCELLED"
  const delivered = order.status === "DELIVERED"
  const currentDescription = cancelled
    ? "This order has been cancelled. If you need help, please contact our support team."
    : trackingSteps[currentStep]?.description

  return (
    <section className="relative isolate mx-auto w-full max-w-5xl space-y-6 bg-background px-4 py-8 sm:px-6 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="absolute -top-16 -left-16 size-52 rounded-full bg-primary/10 blur-[90px]" />
        <div className="absolute -right-16 -bottom-16 size-56 rounded-full bg-chart-1/10 blur-[95px]" />
      </div>
      <div className="relative z-10 space-y-6">
        <Button asChild variant="ghost" size="sm" className="-ml-3">
          <Link href="/track-order">
            <ArrowLeft className="mr-2 size-4" /> Track another order
          </Link>
        </Button>

        <div className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 space-y-1.5">
            <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
              Order tracking
            </p>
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

        <div
          className={
            cancelled
              ? "flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-red-800 sm:p-5 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300"
              : delivered
                ? "flex items-start gap-3 border border-emerald-200 bg-emerald-50 p-4 text-emerald-900 sm:p-5 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300"
                : "flex items-start gap-3 border border-emerald-200 bg-emerald-50/70 p-4 text-emerald-900 sm:p-5 dark:border-emerald-900/60 dark:bg-emerald-950/20 dark:text-emerald-300"
          }
        >
          <div className="mt-0.5 shrink-0">
            {cancelled ? (
              <AlertCircle className="size-5 text-red-600 dark:text-red-400" />
            ) : (
              <CheckCircle2 className="size-5 text-emerald-600 dark:text-emerald-400" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">
              {cancelled
                ? "This order was cancelled"
                : delivered
                  ? "Your order has been delivered!"
                  : `Your order is ${getOrderStatusLabel(order.status).toLowerCase()}`}
            </p>
            <p className="mt-1 text-sm opacity-80">{currentDescription}</p>
            <p className="mt-2 text-xs opacity-70">
              Last updated {formatOrderDate(order.updatedAt)}
            </p>
          </div>
        </div>

        <Card className="gap-0 rounded-none py-0 shadow-none">
          <CardHeader className="border-b px-4 py-4 sm:px-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-base font-semibold">
                Delivery progress
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                {cancelled
                  ? "Tracking stopped"
                  : delivered
                    ? "All steps completed"
                    : `Step ${Math.max(currentStep + 1, 1)} of ${trackingSteps.length}`}
              </p>
            </div>
          </CardHeader>
          <CardContent className="px-4 py-6 sm:px-6 sm:py-7">
            {cancelled ? (
              <div className="flex items-start gap-3 border border-red-200 bg-red-50/70 p-4 dark:border-red-900/60 dark:bg-red-950/20">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
                  <AlertCircle className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-red-800 dark:text-red-300">
                    Order cancelled
                  </p>
                  <p className="mt-1 text-sm text-red-700/80 dark:text-red-300/80">
                    No further delivery updates will be provided for this order.
                  </p>
                </div>
              </div>
            ) : (
              <ol aria-label="Order delivery timeline" className="space-y-0">
                {trackingSteps.map((step, index) => {
                  const completed = index <= currentStep
                  const current = index === currentStep
                  const isLast = index === trackingSteps.length - 1
                  const Icon = step.Icon

                  return (
                    <li
                      key={step.status}
                      aria-current={current ? "step" : undefined}
                      className="grid min-h-22 grid-cols-[40px_minmax(0,1fr)] gap-x-3"
                    >
                      <div className="flex h-full flex-col items-center">
                        <span
                          className={
                            completed
                              ? "relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-emerald-600 bg-emerald-600 text-white shadow-sm shadow-emerald-600/20"
                              : "relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-slate-200 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-500"
                          }
                        >
                          {completed && !current ? (
                            <Check className="size-4" strokeWidth={2.5} />
                          ) : (
                            <Icon className="size-4" />
                          )}
                        </span>
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className={
                              index < currentStep
                                ? "w-0.5 flex-1 bg-emerald-500"
                                : "w-0.5 flex-1 bg-slate-200 dark:bg-slate-800"
                            }
                          />
                        )}
                      </div>

                      <div className={isLast ? "pb-0" : "pb-7"}>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <p
                            className={
                              completed
                                ? "text-sm font-semibold text-emerald-800 dark:text-emerald-300"
                                : "text-sm font-medium text-foreground"
                            }
                          >
                            {getOrderStatusLabel(step.status)}
                          </p>
                          {current && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-emerald-800 uppercase dark:bg-emerald-950 dark:text-emerald-300">
                              <span className="size-1.5 animate-pulse rounded-full bg-emerald-600" />
                              Current status
                            </span>
                          )}
                          {completed && !current && (
                            <span className="text-[10px] font-medium tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                              Completed
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            )}
            <div className="mt-3 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground">
              <Clock3 className="size-3.5 shrink-0" />
              <span>
                Last status update: {formatOrderDate(order.updatedAt)}
              </span>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <Card className="gap-0 rounded-none py-0 shadow-none">
            <CardHeader className="border-b px-4 py-4 sm:px-5">
              <CardTitle className="text-base font-semibold">
                Items in this order ({order.items.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="divide-y px-4 sm:px-5">
              {order.items.map((item, index) => (
                <div
                  key={`${item.productName}-${index}`}
                  className="flex items-start justify-between gap-4 py-4"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center border bg-muted">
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
              <CardTitle className="text-base font-semibold">
                Order summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 px-4 py-4">
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-muted-foreground">Payment status</span>
                <span className="font-medium">
                  {getPaymentStatusLabel(order.paymentStatus)}
                </span>
              </div>
              <div className="flex justify-between gap-3 border-t pt-3 text-sm font-semibold">
                <span>Order total</span>
                <span>{formatOrderCurrency(order.total)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
