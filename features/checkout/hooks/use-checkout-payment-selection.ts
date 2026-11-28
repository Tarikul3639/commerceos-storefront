"use client"

import { useState } from "react"

import type {
  PaymentMethod,
  PaymentProvider,
} from "../types/checkout.types"

type PaymentSelection = {
  method: PaymentMethod
  provider: PaymentProvider
}

/** Tracks an explicit customer choice; checkout never preselects a payment gateway. */
export function useCheckoutPaymentSelection() {
  const [selection, setSelection] = useState<PaymentSelection | null>(null)
  const [paymentError, setPaymentError] = useState("")


  const onPaymentMethodChange = (
    method: PaymentMethod,
    provider: PaymentProvider
  ) => {
    setSelection({ method, provider })
    setPaymentError("")
  }

  return {
    paymentMethod: selection?.method ?? "CASH",
    paymentProvider: selection?.provider ?? "MANUAL",
    hasSelectedPayment: Boolean(selection),
    paymentError,
    setPaymentError,
    onPaymentMethodChange,
  }
}
