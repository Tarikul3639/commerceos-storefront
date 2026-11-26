import { useQuery } from "@tanstack/react-query"

import { getPublicOrderTracking } from "../api/order-tracking.api"

export function usePublicOrderTracking(orderNumber: string) {
  return useQuery({
    queryKey: ["public-order-tracking", orderNumber],
    queryFn: () => getPublicOrderTracking(orderNumber),
    enabled: Boolean(orderNumber),
    retry: false,
  })
}
