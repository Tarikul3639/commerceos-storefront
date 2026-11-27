const FLY_DURATION = 1_200

interface AnimateProductToCartOptions {
  imageUrl: string | null
  origin: DOMRect
}

export function animateProductToCart({
  imageUrl,
  origin,
}: AnimateProductToCartOptions): Promise<boolean> {
  if (
    typeof window === "undefined" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return Promise.resolve(false)
  }

  const target = document.querySelector<HTMLElement>("[data-cart-fly-target]")
  if (!target || !imageUrl || !origin.width || !origin.height) {
    return Promise.resolve(false)
  }

  const destination = target.getBoundingClientRect()
  if (!destination.width || !destination.height) return Promise.resolve(false)

  const startX = origin.left + origin.width / 2
  const startY = origin.top + origin.height / 2
  const deltaX = destination.left + destination.width / 2 - startX
  const deltaY = destination.top + destination.height / 2 - startY
  const imageSize = 64

  const image = document.createElement("img")
  image.src = imageUrl
  image.alt = ""
  image.setAttribute("aria-hidden", "true")

  Object.assign(image.style, {
    position: "fixed",
    zIndex: "9999",
    pointerEvents: "none",
    left: `${startX}px`,
    top: `${startY}px`,
    width: `${imageSize}px`,
    height: `${imageSize}px`,
    objectFit: "contain",
    borderRadius: "9999px",
    background: "var(--background)",
    boxShadow: "0 8px 24px rgb(0 0 0 / 16%)",
    transform: "translate(-50%, -50%)",
    willChange: "transform, opacity",
  })

  document.body.appendChild(image)

  return new Promise((resolve) => {
    const animation = image.animate(
      [
        {
          transform: "translate3d(-50%, -50%, 0) scale(0.72) rotate(0deg)",
          opacity: 0,
          easing: "ease-out",
        },
        {
          transform: "translate3d(-50%, -50%, 0) scale(1) rotate(-5deg)",
          opacity: 1,
          offset: 0.12,
          easing: "cubic-bezier(0.45, 0, 0.2, 1)",
        },
        {
          transform: `translate3d(calc(-50% + ${deltaX * 0.48}px), calc(-50% + ${deltaY * 0.48 - 112}px), 0) scale(0.72) rotate(8deg)`,
          opacity: 0.95,
          offset: 0.58,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        },
        {
          transform: `translate3d(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px), 0) scale(0.16) rotate(14deg)`,
          opacity: 0.1,
        },
      ],
      {
        duration: FLY_DURATION,
        easing: "linear",
        fill: "forwards",
      }
    )

    animation.onfinish = () => {
      image.remove()
      target.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.12)" },
          { transform: "scale(0.97)" },
          { transform: "scale(1)" },
        ],
        { duration: 420, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }
      )
      resolve(true)
    }

    animation.oncancel = () => {
      image.remove()
      resolve(false)
    }
  })
}
