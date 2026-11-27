"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { Check, LoaderCircle, Tag, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { baseApi } from "@/lib/api/base-api"
import { getApiErrorMessage } from "@/lib/utils/api-error"
import { useCart } from "@/features/cart/hooks/use-cart"

import { formatCheckoutMoney } from "../utils/checkout.utils"
import type { PaymentMethod, PromoPreview } from "../types/checkout.types"

interface OrderSummaryProps {
  totalItems: number
  effectiveSubtotal: number
  promoDiscount: number
  payable: number
  promo: PromoPreview | null
  placingOrder: boolean
  canPlaceOrder: boolean
  paymentMethod: PaymentMethod
  onDiscountChange: (result: PromoPreview | null) => void
  onPlaceOrder: () => void
}

export function OrderSummary({
  totalItems,
  effectiveSubtotal,
  promoDiscount,
  payable,
  promo,
  placingOrder,
  canPlaceOrder,
  paymentMethod,
  onDiscountChange,
  onPlaceOrder,
}: OrderSummaryProps) {
  const { items } = useCart()
  const [code, setCode] = useState("")
  const [appliedCode, setAppliedCode] = useState("")
  const [result, setResult] = useState<PromoPreview | null>(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const cartKey = useMemo(
    () =>
      items
        .map(
          (item) =>
            `${item.productId}:${item.variantId ?? ""}:${item.quantity}`
        )
        .sort()
        .join("|"),
    [items]
  )

  const validate = useCallback(
    async (promoCode: string) => {
      if (!promoCode.trim()) return

      setLoading(true)
      setError("")

      try {
        const response = await baseApi.post<PromoPreview>(
          "/discounts/validate",
          { code: promoCode.trim().toUpperCase() }
        )

        setResult(response)
        setAppliedCode(response.code)
        setCode(response.code)
        onDiscountChange(response)
        setError("")
      } catch (cause) {
        const message = getApiErrorMessage(cause, "Could not validate promo code")

        setResult(null)
        setAppliedCode("")
        setError(message)
        onDiscountChange(null)
      } finally {
        setLoading(false)
      }
    },
    [onDiscountChange]
  )

  useEffect(() => {
    if (!appliedCode) return

    // Revalidate the promo when cart products, variants or quantities change.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void validate(appliedCode)
    // cartKey intentionally represents product, variant and quantity changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartKey])

  const removePromo = () => {
    setCode("")
    setAppliedCode("")
    setResult(null)
    setError("")
    onDiscountChange(null)
  }

  const applyPromo = async () => {
    if (!code.trim()) {
      setError("Enter a promo code")
      return
    }

    await validate(code)
  }

  return (
    <Card className="gap-4 rounded-sm p-4! sm:p-5! lg:sticky lg:top-24">
      <CardHeader className="p-0">
        <CardTitle className="text-lg">Order summary</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 p-0">
      <section className="space-y-3 border border-border p-4 bg-card rounded-sm">
        <div className="flex items-center gap-2">
          <Tag className="size-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold">Promo code</h3>
        </div>

        {result ? (
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                <Check className="size-4" /> {result.code} applied
              </p>
              <p className="text-xs text-muted-foreground">
                You save ৳
                {Number(result.promoDiscount).toLocaleString("en-BD")}
              </p>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={removePromo}
              aria-label="Remove promo code"
            >
              <X className="size-4" />
            </Button>
          </div>
        ) : (
          <div className="flex gap-2">
            <Input
              value={code}
              onChange={(event) =>
                setCode(event.target.value.toUpperCase())
              }
              placeholder="Enter promo code"
              aria-label="Promo code"
              disabled={loading}
              className="h-9 rounded-sm uppercase"
            />

            <Button
              type="button"
              onClick={() => void applyPromo()}
              disabled={loading || !code.trim()}
              className="h-9 rounded-sm"
            >
              {loading ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                "Apply"
              )}
            </Button>
          </div>
        )}

        {error && (
          <p role="alert" className="text-xs text-destructive">
            {error}
          </p>
        )}

        {!result && !error && (
          <p className="text-xs text-muted-foreground">
            Promo validity and discount are recalculated using your current
            cart.
          </p>
        )}
      </section>

      <div className="space-y-3 border-t border-border pt-4 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">
            Subtotal ({totalItems} items)
          </span>
          <span>৳{formatCheckoutMoney(effectiveSubtotal)}</span>
        </div>

        {promoDiscount > 0 && (
          <div className="flex justify-between text-emerald-700">
            <span>
              Promo discount{promo?.code ? ` (${promo.code})` : ""}
            </span>
            <span>− ৳{formatCheckoutMoney(promoDiscount)}</span>
          </div>
        )}

        <div className="flex justify-between">
          <span className="text-muted-foreground">Delivery fee</span>
          <span>Not included</span>
        </div>

        <div className="flex justify-between border-t border-border pt-3 text-base font-semibold">
          <span>Order total</span>
          <span>৳{formatCheckoutMoney(payable)}</span>
        </div>

        <p className="text-xs leading-4 text-muted-foreground">
          Delivery charges are not configured in the checkout calculation yet.
          The amount above covers products and promo discount only.
        </p>
      </div>

      </CardContent>

      <CardFooter className="flex-col gap-3 p-0">
        <Button
          onClick={onPlaceOrder}
          disabled={!canPlaceOrder || placingOrder}
          className="w-full rounded-sm"
        >
          {placingOrder ? (
            <>
              <LoaderCircle className="mr-2 size-4 animate-spin" />
              Processing…
            </>
          ) : paymentMethod !== "CASH" ? (
            "Continue to payment"
          ) : (
            "Place order"
          )}
        </Button>

        <p className="text-center text-[11px] leading-3.5 text-muted-foreground">
          By placing your order, you confirm that your delivery details are
          correct. Your final order total is calculated and verified by the
          server.
        </p>
      </CardFooter>
    </Card>
  )
}
