"use client"

import { useState } from "react"
import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  CartItem,
  CART_ITEM_SKELETON,
} from "@/features/cart/components/cart-item"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { OrderStatus } from "../types/order.types"
import { useCustomerOrdersQuery } from "../hooks/use-customer-orders"
import { OrderCard } from "./order-card"
import { OrdersEmptyState } from "./orders-empty-state"

const PAGE_SIZE = 10

export function OrdersPage() {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState<"ALL" | OrderStatus>("ALL")
  const [page, setPage] = useState(1)

  const query = {
    page,
    limit: PAGE_SIZE,
    ...(search.trim() && { search: search.trim() }),
    ...(status !== "ALL" && { status }),
  }
  const { data, isLoading, isError, refetch, isFetching } =
    useCustomerOrdersQuery(query)
  const orders = data?.data ?? []
  const meta = data?.meta
  const hasFilters = Boolean(search.trim()) || status !== "ALL"

  function updateSearch(value: string) {
    setSearch(value)
    setPage(1)
  }

  function updateStatus(value: string) {
    setStatus(value as "ALL" | OrderStatus)
    setPage(1)
  }

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      <div className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">My orders</h1>
          <p className="text-sm text-muted-foreground">
            Track your orders and review your purchase history.
          </p>
        </div>
        {meta && (
          <p className="text-sm text-muted-foreground">
            {meta.total} {meta.total === 1 ? "order" : "orders"}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => updateSearch(event.target.value)}
            placeholder="Search by order number"
            aria-label="Search by order number"
            className="pl-9"
          />
        </div>
        <Select value={status} onValueChange={updateStatus}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="All order statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All order statuses</SelectItem>
            <SelectItem value="PENDING">Pending</SelectItem>
            <SelectItem value="CONFIRMED">Confirmed</SelectItem>
            <SelectItem value="PROCESSING">Processing</SelectItem>
            <SelectItem value="SHIPPED">Shipped</SelectItem>
            <SelectItem value="DELIVERED">Delivered</SelectItem>
            <SelectItem value="CANCELLED">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="space-y-4" aria-busy="true">
          {Array.from({ length: 2 }).map((_, index) => (
            <CartItem
              key={index}
              item={{ ...CART_ITEM_SKELETON, key: `orders-loading-${index}` }}
              isLoading
            />
          ))}
        </div>
      ) : isError ? (
        <div className="py-10 text-center">
          <p className="text-sm text-muted-foreground">
            We couldn’t load your orders.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={() => void refetch()}
          >
            Try again
          </Button>
        </div>
      ) : orders.length === 0 ? (
        <OrdersEmptyState hasFilters={hasFilters} />
      ) : (
        <>
          <div className="space-y-4" aria-busy={isFetching}>
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>

          {meta && meta.totalPages > 1 && (
            <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">
                Page {meta.page} of {meta.totalPages}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!meta.hasPreviousPage || isFetching}
                  onClick={() => setPage((current) => Math.max(current - 1, 1))}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!meta.hasNextPage || isFetching}
                  onClick={() => setPage((current) => current + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  )
}
