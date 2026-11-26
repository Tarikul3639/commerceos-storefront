import { baseApi } from "@/lib/api/base-api"

import type {
  CustomerOrder,
  CustomerOrderQuery,
  CustomerOrdersResponse,
} from "../types/order.types"

const endpoint = "/auth/customer/orders"

function buildQueryString(query: CustomerOrderQuery = {}) {
  const params = new URLSearchParams()
  if (query.page) params.set("page", String(query.page))
  if (query.limit) params.set("limit", String(query.limit))
  if (query.search?.trim()) params.set("search", query.search.trim())
  if (query.status) params.set("status", query.status)
  const search = params.toString()
  return search ? `?${search}` : ""
}

export async function getCustomerOrders(query: CustomerOrderQuery = {}) {
  return baseApi.get<CustomerOrdersResponse>(
    `${endpoint}${buildQueryString(query)}`
  )
}

export async function getCustomerOrder(orderId: string) {
  return baseApi.get<CustomerOrder>(
    `${endpoint}/${encodeURIComponent(orderId)}`
  )
}
