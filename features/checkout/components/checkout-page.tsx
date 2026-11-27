"use client"

import { useCallback, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, ShoppingBag } from "lucide-react"
import { toast } from "sonner"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { useCurrentCustomerQuery } from "@/features/auth/auth.api"
import { useCart } from "@/features/cart/hooks/use-cart"
import { getApiErrorMessage } from "@/lib/utils/api-error"

import type { PromoPreview } from "../types/checkout.types"
import { useCheckoutAddress } from "../hooks/use-checkout-address"
import { useCheckoutPaymentGateways } from "../hooks/use-checkout-payment-gateways"
import { useCheckoutPaymentSelection } from "../hooks/use-checkout-payment-selection"
import { useCheckoutReservation } from "../hooks/use-checkout-reservation"
import { usePlaceCheckoutOrder } from "../hooks/use-place-checkout-order"
import { CheckoutLoading } from "./checkout-loading"
import { DeliveryAddressSection } from "./delivery-address-section"
import { PaymentMethodSection } from "./payment-method-section"
import { CheckoutItemsSection } from "./checkout-items-section"
import { OrderSummary } from "./order-summary"

export function CheckoutPage() {
  const router = useRouter()
  const [cartActionError, setCartActionError] = useState("")
  const [promo, setPromo] = useState<PromoPreview | null>(null)

  // Cart data and mutations
  const {
    items,
    subtotal,
    totalItems,
    hydrated,
    removeItem,
    updateQuantity,
  } = useCart()

  // Customer session
  const { data: customer, isLoading: customerLoading } =
    useCurrentCustomerQuery()

  // Each checkout concern is managed by its own focused hook.
  const address = useCheckoutAddress(Boolean(customer))
  const gateways = useCheckoutPaymentGateways()
  const payment = useCheckoutPaymentSelection()

  const orderLines = useMemo(
    () =>
      items.map((item) => ({
        productId: item.productId,
        ...(item.variantId ? { variantId: item.variantId } : {}),
        quantity: item.quantity,
      })),
    [items]
  )

  const reservation = useCheckoutReservation({
    enabled: hydrated && !customerLoading && Boolean(customer),
    items: orderLines,
  })

  const order = usePlaceCheckoutOrder({
    customer,
    items,
    orderLines,
    activeAddressId: address.activeAddressId,
    addressesFailed: address.addressesFailed,
    addressesQueryError: address.addressesQueryError,
    paymentGateways: gateways.paymentGateways,
    paymentGatewaysFailed: gateways.paymentGatewaysFailed,
    paymentGatewaysQueryError: gateways.paymentGatewaysQueryError,
    paymentMethod: payment.paymentMethod,
    paymentProvider: payment.paymentProvider,
    hasSelectedPayment: payment.hasSelectedPayment,
    reservation: reservation.reservation,
    reservationSeconds: reservation.reservationSeconds,
    reservationLoading: reservation.reservationLoading,
    reservationError: reservation.reservationError,
    promo,
  })

  const onPromoChange = useCallback((result: PromoPreview | null) => {
    setPromo(result)
  }, [])

  const update = async (action: () => Promise<void>) => {
    setCartActionError("")
    try {
      await action()
    } catch (error) {
      const message = getApiErrorMessage(
        error,
        "Could not update your cart. Please try again."
      )
      setCartActionError(message)
      toast.error(message)
    }
  }

  const handleBackToCart = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!reservation.reservation) return
    event.preventDefault()

    try {
      await reservation.releaseCheckoutReservation()
    } catch {
      // The reservation expiry worker remains the fallback.
    } finally {
      router.push("/cart")
    }
  }

  if (customerLoading || !hydrated) {
    return <CheckoutLoading />
  }

  if (!customer) {
    return (
      <main className="min-h-screen bg-muted/30 px-4 py-16">
        <div className="mx-auto max-w-xl rounded-sm bg-card p-8 text-center shadow-sm ring-1 ring-foreground/5">
          <h1 className="text-2xl font-semibold">Sign in to continue</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Please sign in to use your saved delivery addresses and place this
            order.
          </p>
          <Button asChild className="mt-6 rounded-sm">
            <Link href="/login?callbackUrl=%2Fcheckout">Sign in</Link>
          </Button>
        </div>
      </main>
    )
  }

  const effectiveSubtotal = promo ? Number(promo.subtotal) : subtotal
  const promoDiscount = promo ? Number(promo.promoDiscount) : 0
  const payable = promo ? Number(promo.total) : effectiveSubtotal

  return (
    <main className="min-h-screen">
      <div className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="mb-7">
          <Link
            href="/cart"
            onClick={(event) => void handleBackToCart(event)}
            className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to cart
          </Link>
          <h1 className="text-3xl font-semibold tracking-tight">Checkout</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Complete your delivery details and choose how you want to pay.
          </p>

          {reservation.reservationLoading ? (
            <p className="mt-3 text-sm text-muted-foreground">
              Reserving your items…
            </p>
          ) : reservation.reservation && reservation.reservationSeconds > 0 ? (
            <Alert className="mt-4">
              <AlertDescription className="flex flex-wrap items-center justify-between gap-2">
                <span>
                  Your items are reserved for{" "}
                  <strong className="tabular-nums text-primary">
                    {String(
                      Math.floor(reservation.reservationSeconds / 60)
                    ).padStart(2, "0")}
                    :{String(reservation.reservationSeconds % 60).padStart(2, "0")}
                  </strong>
                  . Complete checkout before the timer expires.
                </span>
              </AlertDescription>
            </Alert>
          ) : reservation.reservationError ? (
            <Alert variant="destructive" className="mt-4">
              <AlertDescription className="flex flex-wrap items-center justify-between gap-3">
                <span>{reservation.reservationError}</span>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={reservation.reservationLoading}
                  onClick={reservation.renewReservation}
                >
                  Reserve again
                </Button>
              </AlertDescription>
            </Alert>
          ) : null}
        </div>

        {(order.orderError || cartActionError) && (
          <Alert variant="destructive" className="mb-5">
            <AlertDescription>
              {order.orderError || cartActionError}
            </AlertDescription>
          </Alert>
        )}

        {!items.length ? (
          <div className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-sm bg-card px-6 text-center shadow-sm ring-1 ring-foreground/5">
            <ShoppingBag className="size-10 text-muted-foreground" />
            <h2 className="font-semibold">Your cart is empty</h2>
            <Button asChild className="rounded-sm">
              <Link href="/products">Browse products</Link>
            </Button>
          </div>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-8">
            <div className="space-y-5">
              <DeliveryAddressSection
                addresses={address.addresses}
                activeAddressId={address.activeAddressId}
                addressesLoading={address.addressesLoading}
                addressError={order.addressError}
                addressesFailed={address.addressesFailed}
                addressLoadError={
                  address.addressesQueryError
                    ? getApiErrorMessage(
                        address.addressesQueryError,
                        "Could not load your delivery addresses."
                      )
                    : ""
                }
                onAddressSelect={address.setAddressId}
              />

              <PaymentMethodSection
                paymentMethod={payment.paymentMethod}
                paymentProvider={payment.paymentProvider}
                gateways={gateways.paymentGateways}
                isLoading={gateways.paymentGatewaysLoading}
                paymentError={payment.paymentError}
                paymentLoadError={
                  gateways.paymentGatewaysFailed
                    ? getApiErrorMessage(
                        gateways.paymentGatewaysQueryError,
                        "Could not load payment methods."
                      )
                    : ""
                }
                hasSelectedPayment={payment.hasSelectedPayment}
                onPaymentMethodChange={payment.onPaymentMethodChange}
              />

              <CheckoutItemsSection
                items={items}
                totalItems={totalItems}
                onRemove={(cartItem) =>
                  void update(() => removeItem(cartItem))
                }
                onQuantityChange={(cartItem, quantity) =>
                  void update(() => updateQuantity(cartItem, quantity))
                }
              />
            </div>

            <OrderSummary
              totalItems={totalItems}
              effectiveSubtotal={effectiveSubtotal}
              promoDiscount={promoDiscount}
              payable={payable}
              promo={promo}
              placingOrder={order.placingOrder}
              canPlaceOrder={
                !address.addressesLoading &&
                !gateways.paymentGatewaysLoading &&
                !reservation.reservationLoading &&
                Boolean(reservation.reservation) &&
                reservation.reservationSeconds > 0
              }
              paymentMethod={payment.paymentMethod}
              onDiscountChange={onPromoChange}
              onPlaceOrder={() => void order.placeOrder()}
            />
          </div>
        )}
      </div>
    </main>
  )
}
