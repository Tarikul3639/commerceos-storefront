"use client"

import { useQuery } from "@tanstack/react-query"

import { baseApi } from "@/lib/api/base-api"
import type { PaymentGateway } from "../types/checkout.types"

/**
 * Loads the payment methods currently exposed by the storefront API.
 */
export function useCheckoutPaymentGateways() {
  const query = useQuery({
    queryKey: ["storefront", "payment-gateways"],
    queryFn: () =>
      baseApi.get<PaymentGateway[]>("/storefront/payment-gateways"),
    staleTime: 60_000,
    retry: 1,
  })

  return {
    paymentGateways: query.data ?? [],
    paymentGatewaysLoading: query.isLoading,
    paymentGatewaysFailed: query.isError,
    paymentGatewaysQueryError: query.error,
  }
}
