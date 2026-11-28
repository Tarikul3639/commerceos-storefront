import type { Metadata } from "next"

import { CheckoutCancelStatus } from "@/features/checkout/components/checkout-cancel-status"

export const metadata: Metadata = {
  title: "Payment cancelled",
  description: "Your payment was not completed.",
}

type Props = {
  searchParams: Promise<{ checkout_id?: string }>
}

/** Cancels the pending server checkout when the customer returns from Stripe. */
export default async function CheckoutCancelPage({ searchParams }: Props) {
  const params = await searchParams
  return <CheckoutCancelStatus checkoutId={params.checkout_id} />
}
