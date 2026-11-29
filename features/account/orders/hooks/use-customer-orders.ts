import { useQuery } from "@tanstack/react-query"

import {
  getCustomerOrder,
  getCustomerOrderDocuments,
  getCustomerOrders,
} from "../api/orders.api"
import type { CustomerOrderQuery } from "../types/order.types"

export const customerOrderQueryKeys = {
  all: ["customer", "orders"] as const,
  list: (query: CustomerOrderQuery) =>
    [...customerOrderQueryKeys.all, "list", query] as const,
  detail: (orderId: string) =>
    [...customerOrderQueryKeys.all, "detail", orderId] as const,
  documents: (orderId: string) =>
    [...customerOrderQueryKeys.all, "documents", orderId] as const,
}

export function useCustomerOrdersQuery(query: CustomerOrderQuery) {
  return useQuery({
    queryKey: customerOrderQueryKeys.list(query),
    queryFn: () => getCustomerOrders(query),
    placeholderData: (previousData) => previousData,
  })
}

export function useCustomerOrderQuery(orderId: string) {
  return useQuery({
    queryKey: customerOrderQueryKeys.detail(orderId),
    queryFn: () => getCustomerOrder(orderId),
    enabled: Boolean(orderId),
  })
}

export function useCustomerOrderDocumentsQuery(orderId: string) {
  return useQuery({
    queryKey: customerOrderQueryKeys.documents(orderId),
    queryFn: () => getCustomerOrderDocuments(orderId),
    enabled: Boolean(orderId),
  })
}
