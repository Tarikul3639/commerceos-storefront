import { baseApi } from "@/lib/api/base-api"

import type {
  CustomerOrder,
  CustomerOrderQuery,
  CustomerOrdersResponse,
} from "../types/order.types"

export interface CustomerOrderDocument {
  id: string
  documentNumber: string
  type: "INVOICE" | "PAYMENT_RECEIPT" | "REFUND_RECEIPT"
  status: "GENERATED"
  version: number
  fileName: string | null
  generatedAt: string | null
  createdAt: string
}

const endpoint = "/auth/customer/orders"
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  (process.env.NODE_ENV === "development" ? "http://localhost:5000/api/v1" : "")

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

export async function getCustomerOrderDocuments(orderId: string) {
  return baseApi.get<CustomerOrderDocument[]>(
    `${endpoint}/${encodeURIComponent(orderId)}/documents`
  )
}

/** Downloads through the authenticated API transport instead of a bare browser link. */
export async function downloadCustomerOrderDocument(
  orderId: string,
  documentId: string
) {
  if (!API_BASE_URL) throw new Error("API base URL is not configured.")

  const url = `${API_BASE_URL.replace(/\/+$/, "")}/auth/customer/orders/${encodeURIComponent(orderId)}/documents/${encodeURIComponent(documentId)}/download`
  const response = await fetch(url, {
    method: "GET",
    credentials: "include",
    headers: { Accept: "application/pdf" },
  })

  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? "This document is no longer available."
        : "Unable to download this document. Please sign in again and retry."
    )
  }

  const blob = await response.blob()
  const disposition = response.headers.get("content-disposition") ?? ""
  const fileNameMatch = disposition.match(/filename="([^"]+)"/i)
  return {
    blob,
    fileName: fileNameMatch?.[1] ?? `invoice-${orderId}.pdf`,
  }
}
