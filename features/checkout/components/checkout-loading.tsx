import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import {
  CartItem,
  CART_ITEM_SKELETON,
} from "@/features/cart/components/cart-item"

function SectionSkeleton({
  titleWidth,
  children,
}: {
  titleWidth: string
  children: React.ReactNode
}) {
  return (
    <section className="space-y-4 rounded-sm bg-card p-4 shadow-sm ring-1 ring-foreground/5 sm:p-5">
      <div className="flex items-center gap-3">
        <Skeleton className="size-9 rounded-sm" />
        <div className="space-y-2">
          <Skeleton className={`h-4 ${titleWidth}`} />
          <Skeleton className="h-3 w-48 max-w-full" />
        </div>
      </div>
      {children}
    </section>
  )
}

export function CheckoutLoading() {
  return (
    <main
      className="min-h-screen bg-muted/30"
      aria-busy="true"
      aria-label="Loading checkout"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="mb-7 space-y-3">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-9 w-40" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-8">
          <div className="space-y-5">
            <SectionSkeleton titleWidth="w-36">
              <div className="grid gap-3 sm:grid-cols-2">
                {[0, 1].map((index) => (
                  <div
                    key={index}
                    className="space-y-3 rounded-sm bg-muted/40 p-4"
                  >
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3 w-36" />
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-4/5" />
                  </div>
                ))}
              </div>
            </SectionSkeleton>

            <SectionSkeleton titleWidth="w-32">
              <div className="space-y-2">
                {[0, 1].map((index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 rounded-sm bg-muted/40 p-4"
                  >
                    <Skeleton className="size-11 rounded-sm" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-36" />
                      <Skeleton className="h-3 w-52 max-w-full" />
                    </div>
                    <Skeleton className="size-5 rounded-full" />
                  </div>
                ))}
              </div>
            </SectionSkeleton>

            <SectionSkeleton titleWidth="w-28">
              <div className="divide-y divide-border/70">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="py-3 first:pt-0 last:pb-0">
                    <CartItem
                      item={{
                        ...CART_ITEM_SKELETON,
                        key: `checkout-loading-${index}`,
                      }}
                      isLoading
                      readOnly
                    />
                  </div>
                ))}
              </div>
            </SectionSkeleton>
          </div>

          <Card className="gap-4 rounded-sm p-4 sm:p-5 lg:sticky lg:top-24">
            <CardHeader className="p-0">
              <Skeleton className="h-6 w-36" />
            </CardHeader>

            <CardContent className="space-y-4 p-0">
              <div className="space-y-3 rounded-sm border border-border p-4">
                <Skeleton className="h-4 w-24" />
                <div className="flex gap-2">
                  <Skeleton className="h-9 flex-1" />
                  <Skeleton className="h-9 w-16" />
                </div>
                <Skeleton className="h-3 w-full" />
              </div>

              <div className="space-y-3 border-t border-border pt-4">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-20" />
                </div>
                <div className="flex justify-between border-t border-border pt-3">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-5 w-20" />
                </div>
                <Skeleton className="h-8 w-full" />
              </div>
            </CardContent>

            <CardFooter className="flex-col gap-3 p-0">
              <Skeleton className="h-9 w-full" />
              <Skeleton className="h-8 w-full" />
            </CardFooter>
          </Card>
        </div>
      </div>
    </main>
  )
}
