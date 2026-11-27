import Image from "next/image"
import { Check, Wallet } from "lucide-react"

import type {
  PaymentGateway,
  PaymentMethod,
  PaymentProvider,
} from "../types/checkout.types"

interface PaymentMethodSectionProps {
  paymentMethod: PaymentMethod
  paymentProvider: PaymentProvider
  gateways: PaymentGateway[]
  isLoading: boolean
  onPaymentMethodChange: (
    method: PaymentMethod,
    provider: PaymentProvider
  ) => void
}

const gatewayPresentation: Record<
  string,
  { method: PaymentMethod; logo: string; description: string }
> = {
  STRIPE: {
    method: "CARD",
    logo: "/images/payment-gateways/stripe.svg",
    description: "Pay securely with your credit or debit card.",
  },
}

export function PaymentMethodSection({
  paymentMethod,
  paymentProvider,
  gateways,
  isLoading,
  onPaymentMethodChange,
}: PaymentMethodSectionProps) {
  const options = [
    {
      provider: "MANUAL" as const,
      method: "CASH" as const,
      title: "Cash on delivery",
      description: "Pay when your order arrives.",
      logo: null,
    },
    ...gateways.flatMap((gateway) => {
      const presentation = gatewayPresentation[gateway.provider]

      if (!presentation) return []

      return [
        {
          provider: gateway.provider,
          method: presentation.method,
          title: gateway.displayName,
          description: presentation.description,
          logo: presentation.logo,
        },
      ]
    }),
  ]

  return (
    <section className="space-y-4 rounded-sm bg-card p-4 shadow-sm sm:p-5">
      <div>
        <h2 className="text-base font-semibold">Payment method</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Choose how you would like to pay.
        </p>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => {
            const selected =
              paymentMethod === option.method &&
              paymentProvider === option.provider

            return (
              <button
                key={option.provider}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  onPaymentMethodChange(option.method, option.provider)
                }
                className={`flex min-h-17 items-center gap-3 rounded-sm px-3 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                  selected
                    ? "bg-primary/[0.07] ring-1 ring-inset ring-primary/40"
                    : "bg-muted/40 hover:bg-muted/70"
                }`}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-background p-2">
                  {option.logo ? (
                    <Image
                      src={option.logo}
                      alt={option.title}
                      width={88}
                      height={32}
                      className="h-auto max-h-7 w-auto object-contain"
                    />
                  ) : (
                    <Wallet className="size-5 text-muted-foreground" />
                  )}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">
                    {option.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {option.description}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={`flex size-5 shrink-0 items-center justify-center rounded-full ${
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "bg-background text-transparent ring-1 ring-inset ring-muted-foreground/30"
                  }`}
                >
                  <Check className="size-3" strokeWidth={3} />
                </span>
              </button>
            )
        })}
        {isLoading && (
          <div className="h-17 animate-pulse rounded-sm bg-muted/50" />
        )}
      </div>
    </section>
  )
}
