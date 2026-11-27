const CART_BADGE_DELAY_EVENT = "commerceos:cart-badge-delay"

export function startCartBadgeDelay() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(CART_BADGE_DELAY_EVENT, { detail: "start" })
    )
  }
}

export function finishCartBadgeDelay() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(CART_BADGE_DELAY_EVENT, { detail: "finish" })
    )
  }
}

export { CART_BADGE_DELAY_EVENT }
