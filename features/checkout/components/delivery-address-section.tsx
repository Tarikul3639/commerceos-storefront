import Link from "next/link"
import { CheckCircle2, MapPin } from "lucide-react"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Skeleton } from "@/components/ui/skeleton"

import type { CustomerAddress } from "@/features/account/addresses/api/addresses.api"

interface DeliveryAddressSectionProps {
  addresses: CustomerAddress[]
  activeAddressId: string
  addressesLoading: boolean
  addressError: string
  addressesFailed: boolean
  addressLoadError: string
  onAddressSelect: (addressId: string) => void
}

function AddressSkeleton() {
  return (
    <div className="flex items-start gap-3 rounded-sm bg-muted/40 p-4">
      <Skeleton className="mt-0.5 size-4 rounded-full" />
      <div className="min-w-0 flex-1 space-y-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-3 w-32" />
        <div className="space-y-1.5">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
        </div>
      </div>
    </div>
  )
}

export function DeliveryAddressSection({
  addresses,
  activeAddressId,
  addressesLoading,
  addressError,
  addressesFailed,
  addressLoadError,
  onAddressSelect,
}: DeliveryAddressSectionProps) {
  return (
    <section className="space-y-4 rounded-sm bg-card p-4 shadow-sm ring-1 ring-foreground/5 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-primary/10 text-primary">
          <MapPin className="size-4" />
        </div>
        <div className="min-w-0 space-y-1">
          <h2 className="text-base font-semibold">Delivery address</h2>
          <p className="text-sm text-muted-foreground">
            Select where you want your order delivered.
          </p>
        </div>
      </div>

      {(addressError || addressesFailed) && (
        <Alert variant="destructive">
          <AlertDescription>
            {addressError ||
              addressLoadError ||
              "Could not load your delivery addresses. Please try again."}
          </AlertDescription>
        </Alert>
      )}

      {addressesLoading ? (
        <div
          className="grid gap-3 sm:grid-cols-2"
          aria-busy="true"
          aria-label="Loading saved addresses"
        >
          <AddressSkeleton />
          <AddressSkeleton />
        </div>
      ) : addresses.length > 0 ? (
        <RadioGroup
          value={activeAddressId}
          onValueChange={onAddressSelect}
          className="grid gap-3 sm:grid-cols-2"
        >
          {addresses.map((address) => {
            const selected = activeAddressId === address.id
            const radioId = `address-${address.id}`

            return (
              <Label
                key={address.id}
                htmlFor={radioId}
                className="h-full w-full cursor-pointer"
              >
                <div
                  className={`h-full w-full rounded-sm p-4 transition-colors ${
                    selected
                      ? "bg-primary/[0.07] ring-1 ring-primary/40 ring-inset"
                      : "bg-muted/40 hover:bg-muted/70"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <RadioGroupItem
                      id={radioId}
                      value={address.id}
                      className="mt-0.5"
                    />

                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold">
                          {address.label}
                        </span>
                        {selected && (
                          <CheckCircle2 className="size-4 shrink-0 text-primary" />
                        )}
                      </div>

                      <div className="space-y-1">
                        <p className="text-sm">
                          {address.recipientName} · {address.phone}
                        </p>
                        <p className="text-xs leading-5 text-muted-foreground">
                          {address.addressLine}
                          {address.area ? `, ${address.area}` : ""},{" "}
                          {address.districtCity}
                          {address.postalCode ? ` - ${address.postalCode}` : ""}
                          , {address.country}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Label>
            )
          })}
        </RadioGroup>
      ) : (
        <div className="space-y-2 rounded-sm bg-muted/40 p-4">
          <p className="text-sm font-medium">No delivery address found</p>
          <p className="text-sm text-muted-foreground">
            Add a delivery address to your account before placing an order.
          </p>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="mt-1 rounded-sm"
          >
            <Link href="/account/addresses">Manage addresses</Link>
          </Button>
        </div>
      )}

      {addresses.length > 0 && (
        <Button asChild variant="link" size="sm" className="h-auto px-0">
          <Link href="/account/addresses">Manage saved addresses</Link>
        </Button>
      )}
    </section>
  )
}
