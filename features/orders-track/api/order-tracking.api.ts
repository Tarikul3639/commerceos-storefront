import { baseApi } from "@/lib/api/base-api"

import type { PublicOrderTracking } from "@/features/orders-track/types/order-tracking.types"

export function getPublicOrderTracking(orderNumber: string) {
  return baseApi.get<PublicOrderTracking>(
    `/storefront/orders/track/${encodeURIComponent(orderNumber)}`
  )
}
