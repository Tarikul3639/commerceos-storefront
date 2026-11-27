"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { useCartStore } from "@/features/cart/store/cart-store"
import { baseApi } from "@/lib/api/base-api"
import { getApiErrorMessage } from "@/lib/utils/api-error"

import type {
  CheckoutReservation,
  CreatedOrder,
  CreatedPayment,
  PaymentGateway,
  PaymentMethod,
  PaymentProvider,
  PromoPreview,
} from "../types/checkout.types"

type CheckoutOrderLine = {
  productId: string
  variantId?: string
  quantity: number
}

type UsePlaceCheckoutOrderOptions = {
  customer: { id: string } | null | undefined
  items: unknown[]
  orderLines: CheckoutOrderLine[]
  activeAddressId: string
  addressesFailed: boolean
  addressesQueryError: unknown
  paymentGateways: PaymentGateway[]
  paymentGatewaysFailed: boolean
  paymentGatewaysQueryError: unknown
  paymentMethod: PaymentMethod
  paymentProvider: PaymentProvider
  hasSelectedPayment: boolean
  reservation: CheckoutReservation | null
  reservationSeconds: number
  reservationLoading: boolean
  reservationError: string
  promo: PromoPreview | null
}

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
      const message = getApiErrorMessage(
        options.paymentGatewaysQueryError,
        "Could not load payment methods. Please try again."
      )
      toast.error(message)
      return
    }

    if (!options.hasSelectedPayment) {
      const message = "Please select a payment method to continue."
      toast.error(message)
      return
    }

    const selectedGateway = options.paymentGateways.find(
      (gateway) => gateway.provider === options.paymentProvider
    )
    if (!selectedGateway?.isAvailable) {
      const message = selectedGateway
        ? "This payment option is coming soon"
        : "This payment method is no longer available"
      toast.error(message)
      return
    }

    const activeReservation = options.reservation
    if (
      !activeReservation ||
      options.reservationSeconds <= 0 ||
      options.reservationLoading
    ) {
      const message =
        options.reservationError ||
        "Your items are not reserved yet. Please wait and try again."
      setOrderError(message)
      toast.error(message)
      return
    }

    setPlacingOrder(true)
    let orderCreated = false

    try {
      const order = await baseApi.post<CreatedOrder>("/auth/customer/orders", {
        customerId: options.customer.id,
        items: options.orderLines,
        reservationId: activeReservation.id,
        shippingAddressId: options.activeAddressId,
        ...(options.promo?.code ? { promoCode: options.promo.code } : {}),
      })
      orderCreated = true

      const payment = await baseApi.post<CreatedPayment>("/payments", {
        orderId: order.id,
        reservationId: activeReservation.id,
        method: options.paymentMethod,
        ...(options.paymentProvider !== "MANUAL"
          ? { provider: options.paymentProvider }
          : {}),
        amount: order.total,
        idempotencyKey: `checkout-${order.id}`,
      })

      if (options.paymentProvider !== "MANUAL") {
        if (!payment.checkoutUrl) {
          throw new Error("The payment gateway did not return a checkout URL.")
        }
        window.location.assign(payment.checkoutUrl)
        return
      }

      try {
        await baseApi.delete("/cart")
      } finally {
        useCartStore.getState().clear()
      }

      router.push(
        `/checkout/success?order=${encodeURIComponent(order.orderNumber)}&total=${encodeURIComponent(order.total)}&payment=cash`
      )
    } catch (error) {
      if (!orderCreated) {
        try {
          await baseApi.post("/auth/customer/stock-reservations/release", {
            reservationId: activeReservation.id,
          })
        } catch {
          // The scheduled expiry worker remains the fallback release path.
        }
      }

      const message = getApiErrorMessage(error, "Could not place your order")
      setOrderError(message)
      toast.error(message)
    } finally {
      setPlacingOrder(false)
    }
  }

  return {
    placingOrder,
    orderError,
    addressError,
    placeOrder,
  }
}
