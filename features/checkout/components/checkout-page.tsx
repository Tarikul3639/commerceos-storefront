"use client"

import Link from "next/link"
import { ArrowLeft, ShoppingBag } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useCheckout } from "../hooks/use-checkout"
import { CheckoutLoading } from "./checkout-loading"
import { DeliveryAddressSection } from "./delivery-address-section"
import { PaymentMethodSection } from "./payment-method-section"
import { CheckoutItemsSection } from "./checkout-items-section"
import { OrderSummary } from "./order-summary"

import { toast } from "sonner"

export function CheckoutPage() {
  const checkout = useCheckout()

  const update = async (action: () => Promise<void>) => {
    try {
      await action()
    } catch {
      toast.error("Could not update your cart. Please try again.")
    }
  }

  if (checkout.customerLoading || !checkout.hydrated) {
    return <CheckoutLoading />
  }

  if (!checkout.customer) {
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

  return (
    <main className="min-h-screen">
      <div className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="mb-7">
          <Link
            href="/cart"
            className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to cart
          </Link>
          <h1 className="text-3xl font-semibold tracking-tight">Checkout</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Complete your delivery details and choose how you want to pay.
          </p>
        </div>

        {!checkout.items.length ? (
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
                addresses={checkout.addresses}
                activeAddressId={checkout.activeAddressId}
                addressesLoading={checkout.addressesLoading}
                onAddressSelect={checkout.setAddressId}
              />

              <PaymentMethodSection
                paymentMethod={checkout.paymentMethod}
                paymentProvider={checkout.paymentProvider}
                gateways={checkout.paymentGateways}
                isLoading={checkout.paymentGatewaysLoading}
                onPaymentMethodChange={checkout.onPaymentMethodChange}
              />

              <CheckoutItemsSection
                items={checkout.items}
                totalItems={checkout.totalItems}
                onRemove={(cartItem) =>
                  void update(() => checkout.removeItem(cartItem))
                }
                onQuantityChange={(cartItem, quantity) =>
                  void update(() => checkout.updateQuantity(cartItem, quantity))
                }
              />
            </div>

            <OrderSummary
              totalItems={checkout.totalItems}
              effectiveSubtotal={checkout.effectiveSubtotal}
              promoDiscount={checkout.promoDiscount}
              payable={checkout.payable}
              promo={checkout.promo}
              placingOrder={checkout.placingOrder}
              canPlaceOrder={
                Boolean(checkout.activeAddressId) && !checkout.addressesLoading
              }
              paymentMethod={checkout.paymentMethod}
              onDiscountChange={checkout.onPromoChange}
              onPlaceOrder={() => void checkout.placeOrder()}
            />
          </div>
        )}
      </div>
    </main>
  )
}
