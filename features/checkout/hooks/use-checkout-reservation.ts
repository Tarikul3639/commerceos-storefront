"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { toast } from "sonner"

import { baseApi } from "@/lib/api/base-api"
import { getApiErrorMessage } from "@/lib/utils/api-error"

import type { CheckoutReservation } from "../types/checkout.types"

type ReservationLine = {
  productId: string
  variantId?: string
  quantity: number
}

type UseCheckoutReservationOptions = {
  enabled: boolean
  items: ReservationLine[]
}

/**
 * Owns the checkout stock hold lifecycle: creation, renewal, countdown and release.
 */
export function useCheckoutReservation({
  enabled,
  items,
}: UseCheckoutReservationOptions) {
  const [reservation, setReservation] = useState<CheckoutReservation | null>(null)
  const [reservationLoading, setReservationLoading] = useState(false)
  const [reservationError, setReservationError] = useState("")
  const [reservationSeconds, setReservationSeconds] = useState(0)
  const [reservationVersion, setReservationVersion] = useState(0)
  const requestVersion = useRef(0)
  const expiredReservationId = useRef<string | null>(null)

  const itemsKey = items
    .map((item) => `${item.productId}:${item.variantId ?? ""}:${item.quantity}`)
    .sort()
    .join("|")

  const reserveCheckoutStock = useCallback(async () => {
    if (!enabled || !items.length) return

    const currentRequest = ++requestVersion.current
    setReservationLoading(true)
    setReservationError("")

    try {
      const next = await baseApi.post<CheckoutReservation>(
        "/auth/customer/stock-reservations",
        {
          items: items.map((item) => ({
            productId: item.productId,
            ...(item.variantId ? { variantId: item.variantId } : {}),
            quantity: item.quantity,
          })),
        }
      )

      if (currentRequest === requestVersion.current) {
        expiredReservationId.current = null
        setReservation(next)
      }
    } catch (error) {
      if (currentRequest === requestVersion.current) {
        setReservation(null)
        setReservationError(
          getApiErrorMessage(error, "Could not reserve checkout stock.")
        )
      }
    } finally {
      if (currentRequest === requestVersion.current) {
        setReservationLoading(false)
      }
    }
  }, [enabled, items])

  useEffect(() => {
    if (!enabled || !items.length) return
    // The API reuses an identical active hold and replaces a hold when cart lines change.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void reserveCheckoutStock()
  }, [enabled, items.length, itemsKey, reservationVersion, reserveCheckoutStock])

  useEffect(() => {
    if (!reservation?.expiresAt) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setReservationSeconds(0)
      return
    }

    const updateRemaining = () => {
      const remaining = Math.max(
        0,
        Math.ceil((new Date(reservation.expiresAt).getTime() - Date.now()) / 1000)
      )
      setReservationSeconds(remaining)

      if (
        remaining === 0 &&
        expiredReservationId.current !== reservation.id
      ) {
        expiredReservationId.current = reservation.id
        setReservation(null)
        setReservationError(
          "Your stock reservation has expired. Reserve your items again to continue."
        )
        toast.error("Your checkout stock reservation has expired.")
      }
    }

    updateRemaining()
    const interval = window.setInterval(updateRemaining, 1000)
    return () => window.clearInterval(interval)
  }, [reservation?.expiresAt, reservation?.id])

  const releaseCheckoutReservation = useCallback(async () => {
    const activeReservation = reservation
    if (!activeReservation?.id) return

    await baseApi.post("/auth/customer/stock-reservations/release", {
      reservationId: activeReservation.id,
    })

    setReservation((current) =>
      current?.id === activeReservation.id ? null : current
    )
  }, [reservation])

  return {
    reservation,
    reservationLoading,
    reservationError,
    reservationSeconds,
    renewReservation: () => setReservationVersion((version) => version + 1),
    releaseCheckoutReservation,
  }
}
