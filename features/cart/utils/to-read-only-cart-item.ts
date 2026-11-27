import type { CartItem } from "@/features/cart/types/cart-item"

interface ReadOnlyOrderItemInput {
  id?: string
  productId: string
  name: string
  imageUrl: string | null
  price: number
  quantity: number
  variantId?: string | null
  variantSku?: string | null
  variantColor?: string | null
  variantSize?: string | null
}

export function toReadOnlyCartItem(item: ReadOnlyOrderItemInput): CartItem {
  const options = [
    item.variantColor
      ? {
          id: "order-color",
          label: item.variantColor,
          colorCode: null,
          optionId: "order-color",
          optionName: "Color",
          optionType: "COLOR" as const,
        }
      : null,
    item.variantSize
      ? {
          id: "order-size",
          label: item.variantSize,
          colorCode: null,
          optionId: "order-size",
          optionName: "Size",
          optionType: "SIZE" as const,
        }
      : null,
  ].filter((option) => option !== null)

  const hasVariant = Boolean(
    item.variantId || item.variantSku || options.length
  )

  return {
    key: item.id ?? `${item.productId}-${item.variantId ?? "order-item"}`,
    productId: item.productId,
    variantId: item.variantId ?? null,
    variant: hasVariant
      ? {
          id: item.variantId ?? item.variantSku ?? "order-variant",
          sku: item.variantSku ?? "",
          stock: item.quantity,
          options,
        }
      : null,
    quantity: item.quantity,
    stock: item.quantity,
    name: item.name,
    price: item.price,
    imageUrl: item.imageUrl,
  }
}
