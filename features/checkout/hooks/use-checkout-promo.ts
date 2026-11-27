"use client"

import { useCallback, useEffect, useMemo, useState } from "react"

import { useCart } from "@/features/cart/hooks/use-cart"
import { baseApi } from "@/lib/api/base-api"
import { getApiErrorMessage } from "@/lib/utils/api-error"

import type { PromoPreview } from "../types/checkout.types"

type UseCheckoutPromoOptions = {
  onDiscountChange: (result: PromoPreview | null) => void
}

export function useCheckoutPromo({
  onDiscountChange,
}: UseCheckoutPromoOptions) {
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
          (item) => `${item.productId}:${item.variantId ?? ""}:${item.quantity}`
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
        const message = getApiErrorMessage(
          cause,
          "Could not validate promo code"
        )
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
    // Revalidate the active promo when cart lines or quantities change.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void validate(appliedCode)
  }, [appliedCode, cartKey, validate])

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

  return {
    code,
    setCode,
    result,
    error,
    loading,
    applyPromo,
    removePromo,
  }
}
