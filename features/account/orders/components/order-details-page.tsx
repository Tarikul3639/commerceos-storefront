"use client"

import Link from "next/link"
import { ArrowLeft, CalendarDays } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  CartItem,
  CART_ITEM_SKELETON,
} from "@/features/cart/components/cart-item"
import { toReadOnlyCartItem } from "@/features/cart/utils/to-read-only-cart-item"
import { useCustomerOrderQuery } from "../hooks/use-customer-orders"
import { formatOrderCurrency, formatOrderDate } from "../utils/order-formatters"
import { OrderStatusBadge, PaymentStatusBadge } from "./order-status-badge"
import { OrderDocuments } from "./order-documents"

// Shows the customer's order snapshot and only documents the customer may access.
export function OrderDetailsPage({ orderId }: { orderId: string }) {
  const {
    data: order,
    isLoading,
    isError,
    refetch,
  } = useCustomerOrderQuery(orderId)

  if (isLoading)
    return (
      <section className="mx-auto w-full max-w-5xl space-y-6">
        <div className="h-8 w-40 animate-pulse bg-muted" />
        <div className="space-y-4 border p-4">
          {Array.from({ length: 2 }).map((_, index) => (
            <CartItem
              key={index}
              item={{
                ...CART_ITEM_SKELETON,
                key: `order-detail-loading-${index}`,
              }}
              isLoading
              readOnly
            />
          ))}
        </div>
        <div className="h-40 animate-pulse border bg-muted/40" />
      </section>
    )
  if (isError || !order)
    return (
      <section className="mx-auto w-full max-w-5xl space-y-4">
        <Button asChild variant="ghost" size="sm" className="-ml-3">
          <Link href="/account/orders">
            <ArrowLeft className="mr-2 size-4" /> Back to my orders
          </Link>
        </Button>
        <div className="border px-6 py-12 text-center">
          <h1 className="text-base font-semibold">Order not found</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            We couldn’t load this order. It may not exist or may not belong to
            your account.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4 rounded-sm"
            onClick={() => void refetch()}
          >
            Try again
          </Button>
        </div>
      </section>
    )

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link href="/account/orders">
          <ArrowLeft className="mr-2 size-4" /> Back to my orders
        </Link>
      </Button>
      <div className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-1">
          <p className="text-xs text-muted-foreground">Order number</p>
          <h1 className="text-xl font-semibold tracking-tight break-all">
            {order.orderNumber}
          </h1>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="size-4" /> Placed on{" "}
            {formatOrderDate(order.createdAt)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <OrderStatusBadge status={order.status} />
          <PaymentStatusBadge status={order.paymentStatus} />
        </div>
      </div>
      {order.status === "CANCELLED" && order.cancellationReason && (
        <Alert variant="destructive">
          <AlertTitle>Why was this order cancelled?</AlertTitle>
          <AlertDescription className="whitespace-pre-wrap">
            {order.cancellationReason}
          </AlertDescription>
        </Alert>
      )}
      <OrderDocuments orderId={order.id} />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="gap-0 rounded-none py-0 shadow-none">
          <CardHeader className="border-b px-4 py-4 sm:px-5">
            <CardTitle className="text-base font-medium">
              Items in this order ({order.items.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 px-4 py-4 sm:px-5">
            {order.items.map((item) => (
              <CartItem
                key={item.id}
                item={toReadOnlyCartItem({
                  id: item.id,
                  productId: item.productId,
                  name: item.product.name,
                  imageUrl: item.product.imageUrl,
                  price: Number(item.unitPrice),
                  quantity: item.quantity,
                  variantId: item.variantId,
                  variantSku: item.variantSku,
                  variantColor: item.variantColor,
                  variantSize: item.variantSize,
                })}
                readOnly
              />
            ))}
          </CardContent>
        </Card>
        <Card className="h-fit gap-0 rounded-none py-0 shadow-none">
          <CardHeader className="border-b px-4 py-4">
            <CardTitle className="text-base font-medium">
              Order summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 px-4 py-4">
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatOrderCurrency(order.subtotal)}</span>
            </div>
            {Number(order.discount) > 0 && (
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-muted-foreground">Discount</span>
                <span>−{formatOrderCurrency(order.discount)}</span>
              </div>
            )}
            {Number(order.promoDiscount ?? 0) > 0 && (
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-muted-foreground">
                  Promo {order.discountCode ? `(${order.discountCode})` : ""}
                </span>
                <span>{formatOrderCurrency(order.promoDiscount ?? "0")}</span>
              </div>
            )}
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span>{formatOrderCurrency(order.tax)}</span>
            </div>
            <div className="flex justify-between gap-3 border-t pt-3 text-sm font-semibold">
              <span>Order total</span>
              <span>{formatOrderCurrency(order.total)}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
