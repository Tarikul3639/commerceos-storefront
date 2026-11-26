"use client"

import type { UseFormReturn } from "react-hook-form"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

import type { AddressFormValues } from "../schema/address.schema"

interface AddressFormProps {
  form: UseFormReturn<AddressFormValues>
  isEditing: boolean
  isSaving: boolean
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  onCancel: () => void
}

const addressLabels = [
  { value: "HOME", title: "Home" },
  { value: "WORK", title: "Work" },
  { value: "OTHER", title: "Other" },
] as const

export function AddressForm({
  form,
  isEditing,
  isSaving,
  onSubmit,
  onCancel,
}: AddressFormProps) {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = form

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <DialogHeader>
        <DialogTitle>
          {isEditing ? "Edit address" : "Add a new address"}
        </DialogTitle>
        <DialogDescription>
          Enter the details for your delivery location.
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-2">
        <Label>Address type</Label>
        <RadioGroup
          value={watch("label")}
          onValueChange={(value) =>
            setValue("label", value as AddressFormValues["label"], {
              shouldValidate: true,
              shouldDirty: true,
            })
          }
          className="flex flex-wrap gap-4"
        >
          {addressLabels.map(({ value, title }) => (
            <div key={value} className="flex items-center gap-2">
              <RadioGroupItem value={value} id={`address-label-${value}`} />
              <Label htmlFor={`address-label-${value}`} className="font-normal">
                {title}
              </Label>
            </div>
          ))}
        </RadioGroup>
        {errors.label && (
          <p className="text-xs text-destructive">{errors.label.message}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="address-recipient">Full name</Label>
          <Input
            id="address-recipient"
            {...register("recipientName")}
            placeholder="Enter recipient name"
            autoComplete="name"
            maxLength={100}
            aria-invalid={!!errors.recipientName}
          />
          {errors.recipientName && (
            <p className="text-xs text-destructive">
              {errors.recipientName.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="address-phone">Phone number</Label>
          <Input
            id="address-phone"
            type="tel"
            {...register("phone")}
            placeholder="e.g. 01XXXXXXXXX"
            autoComplete="tel"
            maxLength={20}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && (
            <p className="text-xs text-destructive">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="address-line">Street address</Label>
          <Input
            id="address-line"
            {...register("addressLine")}
            placeholder="House, road, block, apartment"
            autoComplete="street-address"
            maxLength={500}
            aria-invalid={!!errors.addressLine}
          />
          {errors.addressLine && (
            <p className="text-xs text-destructive">
              {errors.addressLine.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="address-area">
            Area / Thana{" "}
            <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="address-area"
            {...register("area")}
            placeholder="e.g. Dhanmondi"
            maxLength={100}
            aria-invalid={!!errors.area}
          />
          {errors.area && (
            <p className="text-xs text-destructive">{errors.area.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="address-city">District / City</Label>
          <Input
            id="address-city"
            {...register("districtCity")}
            placeholder="e.g. Dhaka"
            autoComplete="address-level1"
            maxLength={100}
            aria-invalid={!!errors.districtCity}
          />
          {errors.districtCity && (
            <p className="text-xs text-destructive">
              {errors.districtCity.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="address-postal">
            Postal code{" "}
            <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="address-postal"
            {...register("postalCode")}
            placeholder="e.g. 1207"
            autoComplete="postal-code"
            maxLength={20}
            aria-invalid={!!errors.postalCode}
          />
          {errors.postalCode && (
            <p className="text-xs text-destructive">
              {errors.postalCode.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="address-country">Country</Label>
          <Input
            id="address-country"
            {...register("country")}
            placeholder="e.g. Bangladesh"
            autoComplete="country-name"
            maxLength={100}
            aria-invalid={!!errors.country}
          />
          {errors.country && (
            <p className="text-xs text-destructive">{errors.country.message}</p>
          )}
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-3 text-sm">
        <Switch
          checked={watch("isDefault")}
          onCheckedChange={(checked) =>
            setValue("isDefault", checked, { shouldDirty: true })
          }
        />
        Set as my default delivery address
      </label>

      <div className="flex justify-end gap-2 border-t pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSaving}>
          {isSaving && <Loader2 className="mr-2 size-4 animate-spin" />}
          {isEditing ? "Save address" : "Add address"}
        </Button>
      </div>
    </form>
  )
}
