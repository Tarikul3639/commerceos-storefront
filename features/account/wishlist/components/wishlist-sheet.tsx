"use client"

import Link from "next/link"
import { Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useWishlistItems } from "../hooks/use-wishlist-items"

export function WishlistSheet() {
  const { items } = useWishlistItems()

  return (
    <Button
      asChild
      type="button"
      variant="ghost"
      size="icon"
      aria-label="Go to wishlist"
      title="Wishlist"
      className="relative size-9 shrink-0 text-foreground/80 hover:bg-muted hover:text-primary md:h-11 md:w-auto md:flex-col md:gap-0.5 md:px-3 md:text-[11px] md:font-medium"
    >
      <Link href="/account/wishlist">
        <Heart className="size-5" />
        <span className="hidden md:inline">Wishlist</span>
        {items.length > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] text-primary-foreground">
            {items.length > 9 ? "9+" : items.length}
          </span>
        )}
      </Link>
    </Button>
  )
}
