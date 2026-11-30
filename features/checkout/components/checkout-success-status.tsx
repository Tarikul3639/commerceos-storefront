"use client"

import { useEffect } from "react"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { CheckCircle2, Clock3, PackageCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useCartStore } from "@/features/cart/store/cart-store"
import { baseApi } from "@/lib/api/base-api"

type CheckoutStatusResponse = {
  id: string
  status: "PAYMENT_PENDING" | "COMPLETED" | "EXPIRED" | "CANCELLED"
  orderId?: string
  total: string
  currency: string
}

/** Polls the server-owned Checkout until the verified webhook commits the Order. */
export function CheckoutSuccessStatus({
  checkoutId,
  cash,
  total,
}: {
  checkoutId?: string
  cash: boolean
  total?: string
}) {
  const query = useQuery({
    queryKey: ["customer-checkout-status", checkoutId],
    queryFn: () =>
      baseApi.get<CheckoutStatusResponse>(
        `/auth/customer/checkouts/${checkoutId}`
      ),
    enabled: Boolean(checkoutId),
    refetchInterval: (state) =>
      state.state.data?.status === "COMPLETED" ||
      state.state.data?.status === "EXPIRED" ||
      state.state.data?.status === "CANCELLED"
        ? false
        : 2000,
    retry: 2,
  })

  useEffect(() => {
    if (query.data?.status === "COMPLETED") {
      // The server cart is cleared during settlement; mirror that state locally.
      useCartStore.getState().clear()
    }
  }, [query.data?.status])

  const completed = query.data?.status === "COMPLETED"
  const missingCheckout = !checkoutId
  const displayedTotal = query.data?.total ?? total
  const currency = query.data?.currency ?? "BDT"
  const failed =
    query.data?.status === "EXPIRED" || query.data?.status === "CANCELLED"
  const orderId = completed ? query.data?.orderId : undefined

  return (
    <main className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-muted text-primary">
        {completed ? (
          <CheckCircle2 className="size-9" />
        ) : (
          <Clock3 className="size-9" />
        )}
      </div>
      <p className="text-sm font-medium text-primary">
        {completed
          ? cash
            ? "Order placed"
            : "Payment confirmed"
          : failed
            ? "Checkout not completed"
            : "Confirming payment"}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        {completed
          ? "Thank you for your order!"
          : failed || missingCheckout
            ? "We could not find this checkout"
            : "We are confirming your payment"}
      </h1>
      {orderId && (
        <p className="mt-3 text-sm text-muted-foreground">
          Order ID:{" "}
          <span className="font-semibold text-foreground">{orderId}</span>
        </p>
      )}
      {displayedTotal && (
        <p className="mt-2 text-sm text-muted-foreground">
          Order total:{" "}
          <span className="font-semibold text-foreground">
            {new Intl.NumberFormat("en-BD", {
              style: "currency",
              currency,
              maximumFractionDigits: 2,
            }).format(Number(displayedTotal))}
          </span>
        </p>
      )}
      <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
        {completed
          ? cash
            ? "Your order has been received. You can pay in cash when it is delivered."
            : "Your payment is confirmed and the order is now available in your account."
          : missingCheckout
            ? "The checkout reference is missing. Open your order history or return to the cart to continue."
            : failed
              ? "No order was created for this online checkout. You can return to your cart and try again."
              : query.isError
                ? "We could not refresh the checkout status. Check your order history in a moment; do not submit payment again."
                : "Your payment provider returned you to the store. This page will update automatically after the server verifies the payment."}
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button asChild className="rounded-sm">
          <Link
            href={orderId ? `/account/orders/${orderId}` : "/account/orders"}
          >
            <PackageCheck className="mr-2 size-4" />
            {orderId ? "View order details" : "View my orders"}
          </Link>
        </Button>
        <Button asChild variant="outline" className="rounded-sm">
          <Link href={failed ? "/cart" : "/products"}>
            {failed ? "Return to cart" : "Continue shopping"}
          </Link>
        </Button>
      </div>
    </main>
  )
}
