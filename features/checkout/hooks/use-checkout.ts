"use client"

import { useCallback, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { toast } from "sonner"

import { useCurrentCustomerQuery } from "@/features/auth/auth.api"
import { useCart } from "@/features/cart/hooks/use-cart"
import { useCartStore } from "@/features/cart/store/cart-store"
import { baseApi } from "@/lib/api/base-api"

import type {
  CreatedOrder,
  CreatedPayment,
  CustomerAddress,
  PaymentGateway,
  PaymentMethod,
  PaymentProvider,
  PromoPreview,
} from "../types/checkout.types"

export function useCheckout() {
  const router = useRouter()
  const { items, subtotal, totalItems, hydrated, removeItem, updateQuantity } =
    useCart()
  const { data: customer, isLoading: customerLoading } =
    useCurrentCustomerQuery()
  const [addressId, setAddressId] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("CASH")
  const [paymentProvider, setPaymentProvider] =
    useState<PaymentProvider>("MANUAL")
  const [promo, setPromo] = useState<PromoPreview | null>(null)
  const [placingOrder, setPlacingOrder] = useState(false)

  const { data: addressResponse, isLoading: addressesLoading } = useQuery({
    queryKey: ["customer", "addresses"],
    queryFn: () =>
      baseApi.get<{ data: CustomerAddress[] }>("/auth/customer/addresses"),
    enabled: Boolean(customer),
    retry: false,
  })

  const addresses = addressResponse?.data ?? []

  const {
    data: gatewayResponse,
    isLoading: paymentGatewaysLoading,
  } = useQuery({
    queryKey: ["storefront", "payment-gateways"],
    queryFn: () =>
      baseApi.get<PaymentGateway[]>("/storefront/payment-gateways"),
    staleTime: 60_000,
    retry: 1,
  })

  const paymentGateways = gatewayResponse ?? []
  const selectedAddress = addresses.find((address) => address.id === addressId)
  const activeAddressId =
    selectedAddress?.id ??
    addresses.find((address) => address.isDefault)?.id ??
    addresses[0]?.id ??
    ""

  const effectiveSubtotal = promo ? Number(promo.subtotal) : subtotal
  const promoDiscount = promo ? Number(promo.promoDiscount) : 0
  const payable = promo ? Number(promo.total) : effectiveSubtotal

  const onPromoChange = useCallback((result: PromoPreview | null) => {
    setPromo(result)
  }, [])

  const onPaymentMethodChange = useCallback(
    (method: PaymentMethod, provider: PaymentProvider) => {
      setPaymentMethod(method)
      setPaymentProvider(provider)
    },
    []
  )

  const orderLines = useMemo(
    () =>
      items.map((item) => ({
        productId: item.productId,
        ...(item.variantId ? { variantId: item.variantId } : {}),
        quantity: item.quantity,
      })),
    [items]
  )

  const placeOrder = async () => {
    if (!customer) {
      router.push("/login?callbackUrl=%2Fcheckout")
      return
    }
    if (!items.length) {
      toast.error("Your cart is empty")
      return
    }
    if (!activeAddressId) {
      toast.error("Please add and select a delivery address")
      return
    }
    if (
      paymentProvider !== "MANUAL" &&
      !paymentGateways.some((gateway) => gateway.provider === paymentProvider)
    ) {
      toast.error("This payment method is no longer available")
      return
    }

    setPlacingOrder(true)
    try {
      const order = await baseApi.post<CreatedOrder>("/auth/customer/orders", {
        customerId: customer.id,
        items: orderLines,
        shippingAddressId: activeAddressId,
        ...(promo?.code ? { promoCode: promo.code } : {}),
      })

      const payment = await baseApi.post<CreatedPayment>("/payments", {
        orderId: order.id,
        method: paymentMethod,
        ...(paymentProvider !== "MANUAL" ? { provider: paymentProvider } : {}),
        amount: order.total,
        idempotencyKey: `checkout-${order.id}`,
      })

      if (paymentProvider !== "MANUAL") {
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
      toast.error(
        error instanceof Error ? error.message : "Could not place your order"
      )
    } finally {
      setPlacingOrder(false)
    }
  }

  return {
    items,
    subtotal,
    totalItems,
    hydrated,
    removeItem,
    updateQuantity,
    customer,
    customerLoading,
    addresses,
    addressesLoading,
    addressId,
    setAddressId,
    activeAddressId,
    paymentMethod,
    paymentProvider,
    paymentGateways,
    paymentGatewaysLoading,
    onPaymentMethodChange,
    promo,
    onPromoChange,
    effectiveSubtotal,
    promoDiscount,
    payable,
    placingOrder,
    placeOrder,
  }
}
