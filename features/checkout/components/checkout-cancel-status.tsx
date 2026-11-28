"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, CreditCard, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { baseApi } from "@/lib/api/base-api"

/** Closes an abandoned Stripe Checkout session so server-side stock/coupon holds can be released. */
export function CheckoutCancelStatus({ checkoutId }: { checkoutId?: string }) {
  const [message, setMessage] = useState(
    "Your checkout is being closed safely."
  )
  const [loading, setLoading] = useState(Boolean(checkoutId))

  useEffect(() => {
    if (!checkoutId) return
    let active = true

    void baseApi
      .post<{ cancelled: boolean }>(
        `/auth/customer/checkouts/${checkoutId}/cancel`,
        {}
      )
      .then((result) => {
        if (active)
          setMessage(
            result.cancelled
              ? "Your checkout was cancelled and its reserved stock has been released."
              : "This checkout is no longer pending. Check your order history for the latest status."
          )
      })
      .catch(() => {
        if (active)
          setMessage(
            "We could not close the checkout right now. Any remaining reservation will be released automatically when it expires."
          )
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [checkoutId])

  return (
    <main className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
        {loading ? (
          <Loader2 className="size-8 animate-spin" />
        ) : (
          <CreditCard className="size-8" />
        )}
      </div>
      <h1 className="text-2xl font-semibold">Payment was not completed</h1>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
        {message}
      </p>
      <Button asChild className="mt-6 rounded-sm">
        <Link href="/cart">
          <ArrowLeft className="mr-2 size-4" />
          Return to cart
        </Link>
      </Button>
    </main>
  )
}
