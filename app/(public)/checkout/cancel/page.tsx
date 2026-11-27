import Link from "next/link"
import { ArrowLeft, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CheckoutCancelPage() {
  return (
    <main className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <CreditCard className="size-8" />
      </div>
      <h1 className="text-2xl font-semibold">Payment was not completed</h1>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
        Your order remains unpaid. Return to your orders or checkout and choose
        a payment method again.
      </p>
      <Button asChild className="mt-6 rounded-sm">
        <Link href="/account/orders">
          <ArrowLeft className="mr-2 size-4" />
          Go to my orders
        </Link>
      </Button>
    </main>
  )
}
