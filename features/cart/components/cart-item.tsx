"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, ShoppingBag } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import type { CartItem } from "@/features/cart/types/cart-item"

interface CartItemProps {
  item: CartItem
  compact?: boolean
  readOnly?: boolean
  isLoading?: boolean
  onRemove?: (item: CartItem) => void
  onQuantityChange?: (item: CartItem, quantity: number) => void
}

export const CART_ITEM_SKELETON: CartItem = {
  key: "cart-item-skeleton",
  productId: "skeleton",
  variantId: null,
  variant: null,
  quantity: 1,
  stock: 1,
  name: "Loading product",
  price: 0,
  imageUrl: null,
}

function CartItemSkeleton({ compact }: { compact: boolean }) {
  return (
    <article
      aria-busy="true"
      aria-label="Loading cart item"
      className={
        compact
          ? "flex gap-3 border-b border-border px-2 pb-4 sm:px-4"
          : "flex gap-4 border-b border-border pb-4"
      }
    >
      <Skeleton
        className={"shrink-0 " + (compact ? "size-20" : "size-24 sm:size-28")}
      />

      <div className="min-w-0 flex-1 space-y-2">
        <Skeleton className={compact ? "h-4 w-3/4" : "h-5 w-3/4"} />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-4 w-20" />
        <div className={compact ? "pt-0" : "pt-1"}>
          <Skeleton className="h-7 w-24" />
        </div>
      </div>

      <Skeleton className="h-4 w-14 shrink-0" />
    </article>
  )
}

export function CartItem({
  item,
  compact = false,
  readOnly = false,
  isLoading = false,
  onRemove,
  onQuantityChange,
}: CartItemProps) {
  if (isLoading) {
    return <CartItemSkeleton compact={compact} />
  }

  const productHref =
    "/products/" +
    item.productId +
    (item.variant?.sku ? "?sku=" + encodeURIComponent(item.variant.sku) : "")

  return (
    <article
      className={
        compact
          ? "flex gap-3 border-b border-border px-2 pb-4 sm:px-4"
          : "flex gap-4 border-b border-border pb-4"
      }
    >
      <Link
        href={productHref}
        aria-label={"View " + item.name + " details"}
        className={
          "relative shrink-0 bg-muted " +
          (compact ? "size-20" : "size-24 sm:size-28")
        }
      >
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            sizes={compact ? "80px" : "112px"}
            className="object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <ShoppingBag
              className={
                compact
                  ? "size-5 text-muted-foreground"
                  : "size-6 text-muted-foreground"
              }
            />
          </div>
        )}
      </Link>

      <div className="min-w-0 flex-1">
        <Link
          href={productHref}
          className={
            "line-clamp-2 font-medium transition-colors hover:text-primary hover:underline " +
            (compact ? "text-sm" : "")
          }
        >
          {item.name}
        </Link>

        {item.variant?.options.length ? (
          <p className="mt-1 text-xs text-muted-foreground">
            {item.variant.options.map((option) => option.label).join(" / ")}
          </p>
        ) : null}

        <p className="mt-1 text-sm font-semibold">
          ৳{item.price.toLocaleString("en-BD")}
        </p>

        {item.quantity > item.stock && (
          <p className="mt-1 text-xs font-medium text-destructive">
            Only {item.stock} item(s) currently available.
          </p>
        )}

        <div
          className={
            compact
              ? "mt-2 flex items-center gap-2"
              : "mt-3 flex items-center gap-2"
          }
        >
          {readOnly ? (
            <p className="text-xs text-muted-foreground">
              Qty: {item.quantity}
            </p>
          ) : (
            <>
              <div className="flex w-20 items-center justify-between bg-accent">
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Decrease quantity"
                  disabled={item.quantity <= 1 || !onQuantityChange}
                  className="hover:text-primary"
                  onClick={() => onQuantityChange?.(item, item.quantity - 1)}
                >
                  <Minus className="size-3" />
                </Button>

                <span className="min-w-5 text-center text-sm tabular-nums">
                  {item.quantity}
                </span>

                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Increase quantity"
                  disabled={item.quantity >= item.stock || !onQuantityChange}
                  className="hover:text-primary"
                  onClick={() => onQuantityChange?.(item, item.quantity + 1)}
                >
                  <Plus className="size-3" />
                </Button>
              </div>

              {onRemove && (
                <Button
                  variant="ghost"
                  size="xs"
                  aria-label={"Remove " + item.name}
                  className="bg-transparent! text-accent-foreground/60 underline underline-offset-2"
                  onClick={() => onRemove(item)}
                >
                  Remove
                </Button>
              )}
            </>
          )}
        </div>
      </div>

      <p className="shrink-0 text-sm font-semibold">
        ৳{(item.price * item.quantity).toLocaleString("en-BD")}
      </p>
    </article>
  )
}
