"use client"

import { useCallback, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { toast } from "sonner"

import { useCurrentCustomerQuery } from "@/features/auth/auth.api"
import { useCustomerAddressesQuery } from "@/features/account/addresses/hooks/use-customer-addresses"
import { useCart } from "@/features/cart/hooks/use-cart"
import { useCartStore } from "@/features/cart/store/cart-store"
import { baseApi } from "@/lib/api/base-api"
import { getApiErrorMessage } from "@/lib/utils/api-error"

import type {
  CreatedOrder,
  CreatedPayment,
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
  const [orderError, setOrderError] = useState("")
  const [addressError, setAddressError] = useState("")
  const [paymentError, setPaymentError] = useState("")
  const [hasSelectedPayment, setHasSelectedPayment] = useState(false)

  const {
    data: addresses = [],
    isLoading: addressesLoading,
    isError: addressesFailed,
    error: addressesQueryError,
  } = useCustomerAddressesQuery(Boolean(customer))

  const {
    data: gatewayResponse,
    isLoading: paymentGatewaysLoading,
    isError: paymentGatewaysFailed,
    error: paymentGatewaysQueryError,
  } = useQuery(
    {
      queryKey: ["storefront", "payment-gateways"],
      queryFn: () =>
        baseApi.get<PaymentGateway[]>("/storefront/payment-gateways"),
      staleTime: 60_000,
      retry: 1,
    }
  )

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
      setHasSelectedPayment(true)
      setPaymentError("")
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
    setOrderError("")
    if (!customer) {
      router.push("/login?callbackUrl=%2Fcheckout")
      return
    }
    if (!items.length) {
      const message = "Your cart is empty. Add a product before placing your order."
      setOrderError(message)
      toast.error(message)
      return
    }
    if (addressesFailed) {
      const message = getApiErrorMessage(addressesQueryError, "Could not load your delivery addresses. Please try again.")
      setAddressError(message)
      toast.error(message)
      return
    }
    if (!activeAddressId) {
      const message = "Please add and select a delivery address before placing your order."
      setAddressError(message)
      toast.error(message)
      return
    }
    setAddressError("")
    if (paymentGatewaysFailed) {
      const message = getApiErrorMessage(paymentGatewaysQueryError, "Could not load payment methods. Please try again.")
      setPaymentError(message)
      toast.error(message)
      return
    }
    if (!hasSelectedPayment) {
      const message = "Please select a payment method to continue."
      setPaymentError(message)
      toast.error(message)
      return
    }
    setPaymentError("")
    const selectedGateway = paymentGateways.find(
      (gateway) => gateway.provider === paymentProvider
    )
    if (!selectedGateway?.isAvailable) {
      const message = selectedGateway
        ? "This payment option is coming soon"
        : "This payment method is no longer available"
      setPaymentError(message)
      toast.error(message)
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
      const message =
        getApiErrorMessage(error, "Could not place your order")
      setOrderError(message)
      toast.error(message)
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
    setAddressId: (id: string) => {
      setAddressId(id)
      setAddressError("")
    },
    addressError,
    addressesFailed,
    addressesQueryError,
    paymentError,
    paymentGatewaysFailed,
    paymentGatewaysQueryError,
    activeAddressId,
    paymentMethod,
    paymentProvider,
    paymentGateways,
    paymentGatewaysLoading,
    onPaymentMethodChange,
    hasSelectedPayment,
    promo,
    onPromoChange,
    effectiveSubtotal,
    promoDiscount,
    payable,
    placingOrder,
    orderError,
    placeOrder,
  }
}
