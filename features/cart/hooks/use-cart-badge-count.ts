"use client"

import { useEffect, useState } from "react"
import { CART_BADGE_DELAY_EVENT } from "@/features/cart/utils/cart-badge-events"

export function useCartBadgeCount(totalItems: number) {
  const [displayedTotalItems, setDisplayedTotalItems] = useState(totalItems)
  const [pendingBadgeUpdates, setPendingBadgeUpdates] = useState(0)

  useEffect(() => {
    const handleBadgeDelay = (event: Event) => {
      const detail = (event as CustomEvent<"start" | "finish">).detail
      setPendingBadgeUpdates((pending) =>
        detail === "start" ? pending + 1 : Math.max(0, pending - 1)
      )
    }

    window.addEventListener(CART_BADGE_DELAY_EVENT, handleBadgeDelay)
    return () =>
      window.removeEventListener(CART_BADGE_DELAY_EVENT, handleBadgeDelay)
  }, [])

  useEffect(() => {
    if (pendingBadgeUpdates === 0) setDisplayedTotalItems(totalItems)
  }, [pendingBadgeUpdates, totalItems])

  return displayedTotalItems
}
