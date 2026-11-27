"use client"

import Image from "next/image"
import { Banknote, Check, Rocket, Wallet } from "lucide-react"

import { Alert, AlertDescription } from "@/components/ui/alert"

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
  paymentError: string
  paymentLoadError: string
  hasSelectedPayment: boolean
  onPaymentMethodChange: (
    method: PaymentMethod,
    provider: PaymentProvider
  ) => void
}

type GatewayPresentation = {
  method: PaymentMethod
  logo: string | null
  description: string
}

const gatewayPresentation: Record<PaymentProvider, GatewayPresentation> = {
  MANUAL: {
    method: "CASH",
    logo: null,
    description: "Pay in cash when your order arrives.",
  },
  STRIPE: {
    method: "CARD",
    logo: "/images/payment-gateways/stripe.svg",
    description: "Pay securely with an international credit or debit card.",
  },
  SSL_COMMERZ: {
    method: "CARD",
    logo: "/images/payment-gateways/sslcommerz.svg",
    description: "Cards, mobile banking and internet banking.",
  },
  BKASH: {
    method: "BKASH",
    logo: "/images/payment-gateways/bKash.svg",
    description: "Pay with your bKash account.",
  },
  NAGAD: {
    method: "NAGAD",
    logo: "/images/payment-gateways/Nagad.svg",
    description: "Pay with your Nagad account.",
  },
  ROCKET: {
    method: "ROCKET",
    logo: null,
    description: "Pay with Dutch-Bangla Bank Rocket.",
  },
}

export function PaymentMethodSection({
  paymentMethod,
  paymentProvider,
  gateways,
  isLoading,
  paymentError,
  paymentLoadError,
  hasSelectedPayment,
  onPaymentMethodChange,
}: PaymentMethodSectionProps) {
  const options = gateways.map((gateway) => {
    const presentation = gatewayPresentation[gateway.provider]

    return {
      provider: gateway.provider,
      method: presentation.method,
      title:
        gateway.provider === "MANUAL"
          ? "Cash on delivery"
          : gateway.displayName,
      description: presentation.description,
      logo: presentation.logo,
      isAvailable: gateway.isAvailable,
    }
  })

  return (
    <section className="space-y-4 rounded-sm bg-card p-4 shadow-sm sm:p-5">
      <div>
        <h2 className="text-base font-semibold">Payment method</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Choose how you would like to pay.
        </p>
      </div>

      {(paymentError || paymentLoadError) && (
        <Alert variant="destructive">
          <AlertDescription>
            {paymentError || paymentLoadError}
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => {
          const selected =
            hasSelectedPayment &&
            paymentMethod === option.method &&
            paymentProvider === option.provider
          const disabled = !option.isAvailable

          return (
            <button
              key={option.provider}
              type="button"
              aria-pressed={selected}
              disabled={disabled}
              onClick={() =>
                onPaymentMethodChange(option.method, option.provider)
              }
              className={`flex min-h-20 items-center gap-3 rounded-sm border px-3 py-3 text-left transition-[background-color,border-color,box-shadow] duration-200 ease-out focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
                selected
                  ? "border-primary/50 bg-primary/[0.07] shadow-sm"
                  : "border-border/60 bg-muted/40 hover:border-border hover:bg-muted/70"
              }`}
            >
              <span className="relative flex size-12 shrink-0 items-center justify-center rounded-sm bg-background p-2">
                {option.logo ? (
                  <Image
                    src={option.logo}
                    alt={option.title}
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                ) : option.provider === "ROCKET" ? (
                  <Rocket className="size-5 text-purple-600" />
                ) : option.provider === "MANUAL" ? (
                  <Banknote className="size-5 text-muted-foreground" />
                ) : (
                  <Wallet className="size-5 text-muted-foreground" />
                )}
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium">{option.title}</span>
                  {!option.isAvailable && (
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                      Coming soon
                    </span>
                  )}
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
                    : "bg-background text-transparent ring-1 ring-muted-foreground/30 ring-inset"
                }`}
              >
                <Check className="size-3" strokeWidth={3} />
              </span>
            </button>
          )
        })}
        {isLoading && (
          <div className="h-20 animate-pulse rounded-sm bg-muted/50" />
        )}
      </div>
    </section>
  )
}
