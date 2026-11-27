"use client"

import { useState } from "react"

import type { PaymentMethod, PaymentProvider } from "../types/checkout.types"

export function useCheckoutPaymentSelection() {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("CASH")
  const [paymentProvider, setPaymentProvider] =
    useState<PaymentProvider>("MANUAL")
  const [hasSelectedPayment, setHasSelectedPayment] = useState(false)
  const [paymentError, setPaymentError] = useState("")

  const onPaymentMethodChange = (
    method: PaymentMethod,
    provider: PaymentProvider
  ) => {
    setPaymentMethod(method)
    setPaymentProvider(provider)
    setHasSelectedPayment(true)
    setPaymentError("")
  }

  return {
    paymentMethod,
    paymentProvider,
    hasSelectedPayment,
    paymentError,
    setPaymentError,
    onPaymentMethodChange,
  }
}
