"use client"

import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { ArrowRight, PackageSearch } from "lucide-react"

import { zodResolver } from "@/features/auth/utils/zod-resolver"
import {
  trackOrderSchema,
  type TrackOrderFormValues,
} from "@/features/orders-track/schema/track-order.schema"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function TrackOrderSearchPage() {
  const router = useRouter()
  const form = useForm<TrackOrderFormValues>({
    resolver: zodResolver(trackOrderSchema),
    defaultValues: { orderNumber: "" },
    mode: "onTouched",
  })

  function handleSubmit(values: TrackOrderFormValues) {
    router.push(`/track-order/${encodeURIComponent(values.orderNumber.trim())}`)
  }

  const {
    register,
    handleSubmit: submit,
    formState: { errors, isValid },
  } = form

  return (
    <section className="mx-auto flex w-full max-w-3xl items-center px-4 py-12 sm:px-6 sm:py-16">
      <Card className="w-full gap-0 rounded-none py-0 shadow-none">
        <CardHeader className="gap-3 border-b px-5 py-5 sm:px-6">
          <div className="flex size-11 items-center justify-center border bg-muted">
            <PackageSearch className="size-5" />
          </div>
          <div className="space-y-1">
            <CardTitle className="text-lg font-semibold">
              Track your order
            </CardTitle>
            <CardDescription>
              Enter the order ID you received after placing your order to see
              its latest status.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="px-5 py-5 sm:px-6 sm:py-6">
          <form
            onSubmit={submit(handleSubmit)}
            className="space-y-3"
            noValidate
          >
            <div className="space-y-2">
              <Label htmlFor="tracking-order-id">Order ID</Label>
              <Input
                id="tracking-order-id"
                {...register("orderNumber")}
                placeholder="e.g. ORD-20261127-000001"
                autoComplete="off"
                aria-invalid={!!errors.orderNumber}
              />
              {errors.orderNumber && (
                <p className="text-xs text-destructive">
                  {errors.orderNumber.message}
                </p>
              )}
            </div>
            <Button
              type="submit"
              className="w-full sm:w-auto"
              disabled={!isValid}
            >
              Track order <ArrowRight className="ml-2 size-4" />
            </Button>
          </form>
          <p className="mt-4 text-xs text-muted-foreground">
            You can find your order ID in the order confirmation after checkout.
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
