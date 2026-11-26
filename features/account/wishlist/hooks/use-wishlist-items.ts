"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { baseApi } from "@/lib/api/base-api"
import { useCurrentCustomerQuery } from "@/features/auth/auth.api"

interface ServerWishlist {
  items: Array<{
    productId: string
    product: {
      id: string
      name: string
      price: string
      imageUrl: string | null
      isAvailable: boolean
    }
  }>
}

export interface WishlistItem {
  id: string
  name: string
  price: number
  imageUrl: string | null
  isAvailable: boolean
}

export function useWishlistItems() {
  const queryClient = useQueryClient()
  const { data: customer, isLoading: isCustomerLoading } =
    useCurrentCustomerQuery()

  const query = useQuery({
    queryKey: ["wishlist-items"],
    enabled: Boolean(customer),
    queryFn: async (): Promise<WishlistItem[]> => {
      const wishlist = await baseApi.get<ServerWishlist>("/wishlist")
      return wishlist.items.map(({ product }) => ({
        id: product.id,
        name: product.name,
        price: Number(product.price),
        imageUrl: product.imageUrl,
        isAvailable: product.isAvailable,
      }))
    },
    staleTime: 30_000,
    retry: false,
  })

  const removeMutation = useMutation({
    mutationFn: (productId: string) =>
      baseApi.delete(`/wishlist/items/${productId}`),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["wishlist-items"] })
      await queryClient.invalidateQueries({ queryKey: ["customer-wishlist"] })
      toast.success("Removed from wishlist")
    },
    onError: () => toast.error("Could not remove item from wishlist"),
  })

  const clearMutation = useMutation({
    mutationFn: () => baseApi.delete("/wishlist"),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["wishlist-items"] })
      await queryClient.invalidateQueries({ queryKey: ["customer-wishlist"] })
      toast.success("Wishlist cleared")
    },
    onError: () => toast.error("Could not clear wishlist"),
  })

  return {
    items: query.data ?? [],
    isAuthenticated: Boolean(customer),
    isLoading: isCustomerLoading || (Boolean(customer) && query.isLoading),
    isError: query.isError,
    removeItem: (id: string) => removeMutation.mutate(id),
    clear: () => clearMutation.mutate(),
    isUpdating: removeMutation.isPending || clearMutation.isPending,
  }
}
