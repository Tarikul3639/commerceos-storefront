import { baseApi } from "@/lib/api/base-api"

import type { PublicOrderTracking } from "../types/order-tracking.types"

export function getPublicOrderTracking(orderId: string) {
  return baseApi.get<PublicOrderTracking>(
    `/storefront/orders/track/${encodeURIComponent(orderId)}`
  )
}
