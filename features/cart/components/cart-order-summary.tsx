
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

interface CartOrderSummaryProps {
  totalItems: number
  subtotal: number
}

export function CartOrderSummary({
  totalItems,
  subtotal,
}: CartOrderSummaryProps) {
  return (
    <Card className="h-fit p-5">
      <h2 className="text-lg font-semibold">Order Summary</h2>

      <div className="mt-4 divide-y divide-border">
        <div className="flex justify-between gap-4 py-3 text-sm">
          <span className="text-muted-foreground">
            Subtotal ({totalItems} items)
          </span>

          <span className="shrink-0 font-semibold tabular-nums">
            ৳{subtotal.toLocaleString("en-BD")}
          </span>
        </div>

        <p className="py-3 text-xs text-muted-foreground">
          Shipping and applicable taxes are calculated at checkout.
        </p>
      </div>

      <div className="flex flex-wrap flex-row-reverse lg:flex-col gap-2">
        <Button asChild >
          <Link href="/checkout">Proceed to Checkout</Link>
        </Button>

        <Button asChild variant="outline">
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </div>
    </Card>
  )
}

export function CartOrderSummarySkeleton() {
  return (
    <Card
      aria-busy="true"
      aria-label="Loading order summary"
      className="h-fit p-5"
    >
      <Skeleton className="h-6 w-36" />

      <div className="mt-4 divide-y divide-border">
        <div className="flex items-center justify-between gap-4 py-3">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-16" />
        </div>

        <div className="space-y-2 py-3">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
        </div>
      </div>

      <div className="mt-3 space-y-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </Card>
  )
}
