"use client"

import {
  Check,
  Clock3,
  Package,
  PackageCheck,
  Truck,
  type LucideIcon,
} from "lucide-react"

import { getOrderStatusLabel } from "@/features/account/orders/utils/order-formatters"
import type { OrderStatus } from "@/features/account/orders/types/order.types"

const TRACKING_STEPS: {
  status: Exclude<OrderStatus, "CANCELLED">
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

interface OrderTrackingProgressProps {
  currentStatus: Exclude<OrderStatus, "CANCELLED">
  updatedAt: string
  formatDate: (value: string) => string
}

export function OrderTrackingProgress({
  currentStatus,
  updatedAt,
  formatDate,
}: OrderTrackingProgressProps) {
  const currentStep = TRACKING_STEPS.findIndex(
    ({ status }) => status === currentStatus
  )
  const progress = (currentStep / (TRACKING_STEPS.length - 1)) * 100

  return (
    <div>
      <ol
        aria-label="Order delivery timeline"
        className="relative space-y-5 md:grid md:grid-cols-5 md:gap-3 md:space-y-0"
      >
        <span
          aria-hidden="true"
          className="absolute top-5 right-[10%] left-[10%] hidden h-0.5 bg-border md:block"
        />
        <span
          aria-hidden="true"
          className="absolute top-5 left-[10%] hidden h-0.5 bg-primary transition-[width] md:block"
          style={{
            width: `${(80 * currentStep) / (TRACKING_STEPS.length - 1)}%`,
          }}
        />
        {TRACKING_STEPS.map(({ status, description, Icon }, index) => {
          const completed = index <= currentStep
          const current = index === currentStep

          return (
            <li
              key={status}
              aria-current={current ? "step" : undefined}
              className={[
                "relative grid grid-cols-[45px_minmax(0,1fr)] gap-x-3 md:flex md:min-w-0 md:flex-col md:items-center md:text-center",
                index < TRACKING_STEPS.length - 1
                  ? "after:absolute after:top-10 after:-bottom-5 after:left-4.75 after:w-0.5 after:bg-border after:content-[''] md:after:hidden"
                  : "",
                index < currentStep ? "after:bg-primary" : "",
              ].join(" ")}
            >
              <span
                className={
                  completed
                    ? "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-primary text-primary-foreground shadow-sm"
                    : "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-border bg-background text-muted-foreground"
                }
              >
                {completed && !current ? (
                  <Check className="size-4" strokeWidth={2.5} />
                ) : (
                  <Icon className="size-4" />
                )}
              </span>

              <div className="min-w-0 pb-1 md:pt-3">
                <div className="flex flex-wrap items-center gap-2 md:justify-center">
                  <p
                    className={
                      completed
                        ? "text-sm font-semibold text-primary"
                        : "text-sm font-medium text-foreground"
                    }
                  >
                    {getOrderStatusLabel(status)}
                  </p>
                  {current && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-primary uppercase">
                      <span className="size-1.5 animate-pulse rounded-full bg-primary" />
                      Current
                    </span>
                  )}
                  {completed && !current && (
                    <span className="text-[10px] font-medium tracking-wide text-primary uppercase">
                      Completed
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground md:mx-auto md:max-w-40">
                  {description}
                </p>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="mt-6 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground">
        <Clock3 className="size-3.5 shrink-0" />
        <span>Last status update: {formatDate(updatedAt)}</span>
      </div>
    </div>
  )
}
