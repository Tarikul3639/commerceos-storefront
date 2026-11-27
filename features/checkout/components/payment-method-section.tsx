
import {
  Check,
  CreditCard,
  ShieldCheck,
  Wallet,
} from "lucide-react"

import type { PaymentMethod } from "../types/checkout.types"

interface PaymentMethodSectionProps {
  paymentMethod: PaymentMethod
  onPaymentMethodChange: (method: PaymentMethod) => void
}

const paymentOptions = [
  {
    value: "CASH",
    title: "Cash on delivery",
    description: "Pay with cash when your order arrives.",
    icon: Wallet,
  },
  {
    value: "CARD",
    title: "Credit or debit card",
    description: "Pay securely online with your card.",
    icon: CreditCard,
  },
] as const

export function PaymentMethodSection({
  paymentMethod,
  onPaymentMethodChange,
}: PaymentMethodSectionProps) {
  return (
    <section className="space-y-5 rounded-sm bg-card p-4 shadow-sm sm:p-5">
      {/* Section heading */}
      <div className="flex items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-primary/10 text-primary">
          <CreditCard className="size-5" />
        </div>

        <div className="space-y-0.5">
          <h2 className="text-base font-semibold">
            Payment method
          </h2>
          <p className="text-sm text-muted-foreground">
            Choose your preferred payment method.
          </p>
        </div>
      </div>

      {/* Payment options */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {paymentOptions.map((option) => {
          const Icon = option.icon
          const selected = paymentMethod === option.value

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onPaymentMethodChange(option.value)}
              className={`group relative flex min-h-40 flex-col rounded-sm p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                selected
                  ? "bg-primary/[0.07] shadow-sm"
                  : "bg-muted/40 hover:bg-muted/70"
              }`}
            >
              {/* Selection indicator */}
              <span
                className={`absolute right-4 top-4 flex size-5 items-center justify-center rounded-full transition-colors ${
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-transparent ring-1 ring-inset ring-muted-foreground/30"
                }`}
              >
                <Check className="size-3" strokeWidth={3} />
              </span>

              {/* Icon */}
              <div
                className={`mb-5 flex size-10 items-center justify-center rounded-sm transition-colors ${
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground group-hover:text-foreground"
                }`}
              >
                <Icon className="size-5" />
              </div>

              {/* Content */}
              <div className="space-y-1">
                <p className="text-sm font-semibold leading-5">
                  {option.title}
                </p>

                <p className="text-xs leading-5 text-muted-foreground">
                  {option.description}
                </p>
              </div>

              {/* Security information */}
              {option.value === "CARD" && (
                <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <ShieldCheck className="size-3.5 shrink-0" />
                  <span>Secured by Stripe</span>
                </div>
              )}
            </button>
          )
        })}
      </div>
    </section>
  )
}
