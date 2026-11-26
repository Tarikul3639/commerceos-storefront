"use client"

import { useRouter } from "next/navigation"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { baseApi } from "@/lib/api/base-api"
import { useCurrentCustomerQuery } from "@/features/auth/auth.api"

interface WishlistResponse {
  items: Array<{ productId: string }>
}

export const WISHLIST_QUERY_KEY = ["customer-wishlist"] as const

export function useProductWishlist(productId: string) {
  const router = useRouter()
  const queryClient = useQueryClient()
  const { data: customer, isLoading: isCustomerLoading } =
    useCurrentCustomerQuery()

  const { data: serverWishlist } = useQuery({
    queryKey: WISHLIST_QUERY_KEY,
    queryFn: () => baseApi.get<WishlistResponse>("/wishlist"),
    enabled: Boolean(customer),
    retry: false,
    staleTime: 30_000,
  })

  const mutation = useMutation({
    mutationFn: async (shouldRemove: boolean) =>
      shouldRemove
        ? baseApi.delete<WishlistResponse>(`/wishlist/items/${productId}`)
        : baseApi.post<WishlistResponse>("/wishlist/items", { productId }),
    onSuccess: async (wishlist, shouldRemove) => {
      queryClient.setQueryData(WISHLIST_QUERY_KEY, wishlist)
      await queryClient.invalidateQueries({ queryKey: ["wishlist-items"] })
      toast.success(
        shouldRemove ? "Removed from wishlist" : "Added to wishlist"
      )
    },
    onError: () =>
      toast.error("Could not update your wishlist. Please try again."),
  })

  const isFavorite = Boolean(
    serverWishlist?.items.some((item) => item.productId === productId)
  )

  return {
    isFavorite,
    isUpdatingFavorite: isCustomerLoading || mutation.isPending,
    toggleFavorite: () => {
      if (isCustomerLoading) return
      if (!customer) {
        toast.info("Please sign in to use your wishlist.")
        router.push("/login?redirect=/account/wishlist")
        return
      }
      mutation.mutate(isFavorite)
    },
  }
}
