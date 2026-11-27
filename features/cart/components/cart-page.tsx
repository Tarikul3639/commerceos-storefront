"use client"

import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { useCart } from "@/features/cart/hooks/use-cart"
import { CART_ITEM_SKELETON, CartItem } from "./cart-item"
import {
  CartOrderSummary,
  CartOrderSummarySkeleton,
} from "./cart-order-summary"

export function CartPage() {
  const {
    items,
    subtotal,
    totalItems,
    removeItem,
    updateQuantity,
    hydrated,
    isLoading,
  } = useCart()

  const update = async (action: () => Promise<void>) => {
    try {
      await action()
    } catch {
      toast.error("Could not update your cart. Please try again.")
    }
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pt-4 pb-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm text-muted-foreground">Shopping</p>
        <h1 className="text-3xl font-semibold tracking-tight">Your Cart</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {totalItems} items in your cart
        </p>
      </div>

      {!hydrated || isLoading ? (
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <section
            aria-label="Loading cart items"
            aria-busy="true"
            className="space-y-4"
          >
            {Array.from({ length: 3 }).map((_, index) => (
              <CartItem
                key={index}
                item={{
                  ...CART_ITEM_SKELETON,
                  key: `cart-loading-${index}`,
                }}
                isLoading
              />
            ))}
          </section>

          <CartOrderSummarySkeleton />
        </div>
      ) : items.length === 0 ? (
        <div className="flex min-h-72 flex-col items-center justify-center gap-3 border border-border px-6 text-center">
          <ShoppingBag className="size-10 text-muted-foreground" />
          <h2 className="text-lg font-semibold">Your cart is empty</h2>
          <p className="text-sm text-muted-foreground">
            Explore our products and find something you love.
          </p>
          <Button asChild className="mt-2">
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <section className="space-y-4">
            {items.map((item) => (
              <CartItem
                key={item.key}
                item={item}
                onRemove={(cartItem) =>
                  void update(() => removeItem(cartItem))
                }
                onQuantityChange={(cartItem, quantity) =>
                  void update(() => updateQuantity(cartItem, quantity))
                }
              />
            ))}
          </section>

          <CartOrderSummary
            totalItems={totalItems}
            subtotal={subtotal}
          />
        </div>
      )}
    </main>
  )
}
