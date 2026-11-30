"use client"

import { useEffect, useRef, useState } from "react"
import { CART_BADGE_DELAY_EVENT } from "@/features/cart/utils/cart-badge-events"

export function useCartBadgeCount(totalItems: number) {
  const [displayedTotalItems, setDisplayedTotalItems] = useState(totalItems)
  const [pendingBadgeUpdates, setPendingBadgeUpdates] = useState(0)
  const pendingBadgeUpdatesRef = useRef(0)

  useEffect(() => {
    const handleBadgeDelay = (event: Event) => {
      const detail = (event as CustomEvent<"start" | "finish">).detail

      if (detail === "start") {
        if (pendingBadgeUpdatesRef.current === 0) {
          setDisplayedTotalItems(totalItems)
        }
        pendingBadgeUpdatesRef.current += 1
        setPendingBadgeUpdates((pending) => pending + 1)
        return
      }

      pendingBadgeUpdatesRef.current = Math.max(
        0,
        pendingBadgeUpdatesRef.current - 1
      )
      setPendingBadgeUpdates((pending) => Math.max(0, pending - 1))
    }

    window.addEventListener(CART_BADGE_DELAY_EVENT, handleBadgeDelay)
    return () =>
      window.removeEventListener(CART_BADGE_DELAY_EVENT, handleBadgeDelay)
  }, [totalItems])

  return pendingBadgeUpdates > 0 ? displayedTotalItems : totalItems
}
