"use client"

import Link from "next/link"
import { ArrowRight, MapPin, Package } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCurrentCustomerQuery } from "@/features/auth/auth.api"

export function AccountOverview() {
  const { data: customer, isLoading } = useCurrentCustomerQuery()

  const joinedDate = customer?.createdAt
    ? new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(
        new Date(customer.createdAt)
      )
    : null

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight">
          {isLoading
            ? "Welcome back"
            : `Welcome back, ${customer?.name?.split(" ")[0] ?? "there"}`}
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage your personal details, orders, and account preferences.
        </p>
      </div>

      <Card className="rounded-none shadow-none">
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <CardTitle className="text-base">Personal information</CardTitle>
            <CardDescription>Your account details</CardDescription>
          </div>
          <Badge variant={customer?.isVerified ? "secondary" : "outline"}>
            {customer?.isVerified ? "Verified account" : "Email status"}
          </Badge>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Full name</p>
            <p className="mt-1 truncate text-sm font-medium">
              {customer?.name ?? "—"}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Email address</p>
            <p className="mt-1 truncate text-sm font-medium">
              {customer?.email ?? "—"}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Phone number</p>
            <p className="mt-1 truncate text-sm font-medium">
              {customer?.phone || "Not added"}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Member since</p>
            <p className="mt-1 text-sm font-medium">{joinedDate ?? "—"}</p>
          </div>
          <Link
            href="/account/profile"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline sm:col-span-2"
          >
            Edit personal information <ArrowRight className="size-4" />
          </Link>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/account/orders" className="group">
          <Card className="h-full rounded-none shadow-none transition-colors group-hover:border-primary/40">
            <CardHeader className="flex flex-row items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-none bg-muted">
                <Package className="size-5" />
              </span>
              <div className="space-y-1">
                <CardTitle className="text-sm">Your orders</CardTitle>
                <CardDescription>
                  View order history and updates
                </CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
        <Link href="/account/addresses" className="group">
          <Card className="h-full rounded-none shadow-none transition-colors group-hover:border-primary/40">
            <CardHeader className="flex flex-row items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-none bg-muted">
                <MapPin className="size-5" />
              </span>
              <div className="space-y-1">
                <CardTitle className="text-sm">Saved addresses</CardTitle>
                <CardDescription>
                  Manage your delivery addresses
                </CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  )
}
