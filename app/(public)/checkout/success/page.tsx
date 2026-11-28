import type { Metadata } from "next"

import { CheckoutSuccessStatus } from "@/features/checkout/components/checkout-success-status"

export const metadata: Metadata = {
  title: "Checkout status",
  description: "View the status of your order and payment.",
}

type Props = {
  searchParams: Promise<{
    checkout_id?: string
    payment?: string
    total?: string
  }>
}

/** Displays the server-verified result of COD or hosted online checkout. */
export default async function CheckoutSuccessPage({ searchParams }: Props) {
  const params = await searchParams
  return (
    <CheckoutSuccessStatus
      checkoutId={params.checkout_id}
      cash={params.payment === "cash"}
      total={params.total}
    />
  )
}
