"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { useCartStore } from "@/features/cart/store/cart-store"
import { baseApi } from "@/lib/api/base-api"
import { getApiErrorMessage } from "@/lib/utils/api-error"

import type {
  PaymentGateway,
  PaymentMethod,
  PaymentProvider,
  PromoPreview,
} from "../types/checkout.types"

type UsePlaceCheckoutOrderOptions = {
  customer: { id: string } | null | undefined
  items: unknown[]
  activeAddressId: string
  addressesFailed: boolean
  addressesQueryError: unknown
  paymentGateways: PaymentGateway[]
  paymentGatewaysFailed: boolean
  paymentGatewaysQueryError: unknown
  paymentMethod: PaymentMethod
  paymentProvider: PaymentProvider
  hasSelectedPayment: boolean
  promo: PromoPreview | null
}

/** Starts the server-owned Checkout lifecycle; Orders are created only by COD or verified payment settlement. */
export function usePlaceCheckoutOrder(options: UsePlaceCheckoutOrderOptions) {
  const router = useRouter()
  const [placingOrder, setPlacingOrder] = useState(false)
  const [orderError, setOrderError] = useState("")
  const [addressError, setAddressError] = useState("")

  const placeOrder = async () => {
    setOrderError("")

    if (!options.customer) {
      router.push("/login?callbackUrl=%2Fcheckout")
      return
    }

    if (!options.items.length) {
      const message =
        "Your cart is empty. Add a product before placing your order."
      setOrderError(message)
      toast.error(message)
      return
    }

    if (options.addressesFailed) {
      const message = getApiErrorMessage(
        options.addressesQueryError,
        "Could not load your delivery addresses. Please try again."
      )
      setAddressError(message)
      toast.error(message)
      return
    }

    if (!options.activeAddressId) {
      const message =
        "Please add and select a delivery address before placing your order."
      setAddressError(message)
      toast.error(message)
      return
    }
    setAddressError("")

    if (options.paymentGatewaysFailed) {
      toast.error(
        getApiErrorMessage(
          options.paymentGatewaysQueryError,
          "Could not load payment methods. Please try again."
        )
      )
      return
    }

    if (!options.hasSelectedPayment) {
      toast.error("Please select a payment method to continue.")
      return
    }

    const selectedGateway = options.paymentGateways.find(
      (gateway) => gateway.provider === options.paymentProvider
    )
    if (!selectedGateway?.isAvailable) {
      toast.error(
        selectedGateway
          ? "This payment option is coming soon"
          : "This payment method is no longer available"
      )
      return
    }

    // The checkout API currently supports only COD and Stripe hosted checkout.
    if (
      options.paymentMethod !== "CASH" &&
      options.paymentProvider !== "STRIPE"
    ) {
      toast.error("This online payment provider is not available yet.")
      return
    }

    setPlacingOrder(true)
    try {
      const checkout = await baseApi.post<{
        id: string
        status: string
        total: string
        currency: string
        checkoutUrl?: string
        orderId?: string
      }>("/auth/customer/checkouts", {
        shippingAddressId: options.activeAddressId,
        paymentMethod: options.paymentMethod === "CASH" ? "CASH" : "CARD",
        ...(options.promo?.code ? { discountCode: options.promo.code } : {}),
      })

      if (options.paymentMethod !== "CASH") {
        if (!checkout.checkoutUrl) {
          throw new Error("The payment gateway did not return a checkout URL.")
        }
        window.location.assign(checkout.checkoutUrl)
        return
      }

      // The backend commits the COD Order and clears the server cart atomically.
      useCartStore.getState().clear()
      router.push(
        `/checkout/success?checkout_id=${encodeURIComponent(checkout.id)}&payment=cash&total=${encodeURIComponent(checkout.total)}`
      )
    } catch (error) {
      const message = getApiErrorMessage(error, "Could not start checkout")
      setOrderError(message)
      toast.error(message)
    } finally {
      setPlacingOrder(false)
    }
  }

  return { placingOrder, orderError, addressError, placeOrder }
}
