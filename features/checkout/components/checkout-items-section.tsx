import Link from "next/link"
import { PackageCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CartItem } from "@/features/cart/components/cart-item"
import type { CartItem as CartItemType } from "@/features/cart/types/cart-item"

interface CheckoutItemsSectionProps {
  items: CartItemType[]
  totalItems: number
  onRemove?: (item: CartItemType) => void
  onQuantityChange?: (item: CartItemType, quantity: number) => void
}

export function CheckoutItemsSection({
  items,
  totalItems,
  onRemove,
  onQuantityChange,
}: CheckoutItemsSectionProps) {
  return (
    <section className="space-y-4 rounded-sm bg-card p-4 shadow-sm ring-1 ring-foreground/5 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-primary/10 text-primary">
            <PackageCheck className="size-4" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-semibold">Your items</h2>
            <p className="text-sm text-muted-foreground">
              {totalItems} {totalItems === 1 ? "item" : "items"} in your order
            </p>
          </div>
        </div>

        <Button
          asChild
          variant="link"
          size="sm"
          className="h-auto shrink-0 px-0"
        >
          <Link href="/cart">Edit cart</Link>
        </Button>
      </div>

      <div className="divide-y divide-border/70">
        {items.map((item) => (
          <div key={item.key} className="py-3 first:pt-0 last:pb-0">
            <CartItem
              item={item}
              onRemove={onRemove}
              onQuantityChange={onQuantityChange}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
