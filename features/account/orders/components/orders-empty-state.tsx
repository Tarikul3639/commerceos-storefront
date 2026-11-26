import { PackageSearch } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function OrdersEmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <Card className="rounded-none py-0 shadow-none">
      <CardContent className="flex flex-col items-center px-6 py-14 text-center">
        <div className="mb-4 flex size-12 items-center justify-center border bg-muted">
          <PackageSearch className="size-5 text-muted-foreground" />
        </div>
        <h2 className="text-base font-semibold">
          {hasFilters ? "No matching orders" : "No orders yet"}
        </h2>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          {hasFilters
            ? "Try changing your search or status filter."
            : "When you place an order, you’ll find its status and details here."}
        </p>
        {!hasFilters && (
          <Button asChild className="mt-5" size="sm">
            <Link href="/products">Start shopping</Link>
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
