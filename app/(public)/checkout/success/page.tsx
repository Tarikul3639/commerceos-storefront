import Link from "next/link"
import { CheckCircle2, PackageCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

type Props = {
  searchParams: Promise<{ order?: string; payment?: string; total?: string }>
}

export default async function CheckoutSuccessPage({ searchParams }: Props) {
  const params = await searchParams
  const cash = params.payment === "cash"

  return (
    <main className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
        <CheckCircle2 className="size-9" />
      </div>
      <p className="text-sm font-medium text-emerald-700">
        {cash ? "Order placed" : "Payment submitted"}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        Thank you for your order!
      </h1>
      {params.order && (
        <p className="mt-3 text-sm text-muted-foreground">
          Order number:{" "}
          <span className="font-semibold text-foreground">{params.order}</span>
        </p>
      )}
      {params.total && (
        <p className="mt-2 text-sm text-muted-foreground">
          Order total:{" "}
          <span className="font-semibold text-foreground">
            ৳{Number(params.total).toLocaleString("en-BD")}
          </span>
        </p>
      )}
      <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
        {cash
          ? "Your order has been received. You can pay in cash when it is delivered."
          : "Your payment provider has returned you to the store. Payment confirmation may take a moment to appear in your order history."}
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button asChild className="rounded-sm">
          <Link href="/account/orders">
            <PackageCheck className="mr-2 size-4" />
            View my orders
          </Link>
        </Button>
        <Button asChild variant="outline" className="rounded-sm">
          <Link href="/products">Continue shopping</Link>
        </Button>
      </div>
    </main>
  )
}
