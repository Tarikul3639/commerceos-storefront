import { useQuery } from "@tanstack/react-query"

import { getPublicOrderTracking } from "../api/order-tracking.api"

export function usePublicOrderTracking(orderId: string) {
  return useQuery({
    queryKey: ["public-order-tracking", orderId],
    queryFn: () => getPublicOrderTracking(orderId),
    enabled: Boolean(orderId),
    retry: false,
  })
}
