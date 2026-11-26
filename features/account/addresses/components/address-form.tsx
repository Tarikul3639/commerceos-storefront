"use client"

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

import type { AddressLabel, CustomerAddressInput } from "../api/addresses.api"

interface AddressFormProps {
  form: CustomerAddressInput
  isEditing: boolean
  isSaving: boolean
  onChange: <K extends keyof CustomerAddressInput>(
    key: K,
    value: CustomerAddressInput[K]
  ) => void
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  onCancel: () => void
}

const addressLabels: { value: AddressLabel; title: string }[] = [
  { value: "HOME", title: "Home" },
  { value: "WORK", title: "Work" },
  { value: "OTHER", title: "Other" },
]

export function AddressForm({
  form,
  isEditing,
  isSaving,
  onChange,
  onSubmit,
  onCancel,
}: AddressFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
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
          value={form.label}
          onValueChange={(value) => onChange("label", value as AddressLabel)}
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
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="address-recipient">Full name</Label>
          <Input
            id="address-recipient"
            value={form.recipientName}
            onChange={(event) => onChange("recipientName", event.target.value)}
            placeholder="Enter recipient name"
            autoComplete="name"
            maxLength={100}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address-phone">Phone number</Label>
          <Input
            id="address-phone"
            type="tel"
            value={form.phone}
            onChange={(event) => onChange("phone", event.target.value)}
            placeholder="e.g. 01XXXXXXXXX"
            autoComplete="tel"
            maxLength={20}
            required
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="address-line">Street address</Label>
          <Input
            id="address-line"
            value={form.addressLine}
            onChange={(event) => onChange("addressLine", event.target.value)}
            placeholder="House, road, block, apartment"
            autoComplete="street-address"
            maxLength={500}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address-area">
            Area / Thana{" "}
            <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="address-area"
            value={form.area ?? ""}
            onChange={(event) => onChange("area", event.target.value)}
            placeholder="e.g. Dhanmondi"
            maxLength={100}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address-city">District / City</Label>
          <Input
            id="address-city"
            value={form.districtCity}
            onChange={(event) => onChange("districtCity", event.target.value)}
            placeholder="e.g. Dhaka"
            autoComplete="address-level1"
            maxLength={100}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address-postal">
            Postal code{" "}
            <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="address-postal"
            value={form.postalCode ?? ""}
            onChange={(event) => onChange("postalCode", event.target.value)}
            placeholder="e.g. 1207"
            autoComplete="postal-code"
            maxLength={20}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address-country">Country</Label>
          <Input
            id="address-country"
            value={form.country}
            onChange={(event) => onChange("country", event.target.value)}
            placeholder="e.g. Bangladesh"
            autoComplete="country-name"
            maxLength={100}
            required
          />
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-3 text-sm">
        <Switch
          checked={form.isDefault}
          onCheckedChange={(checked) => onChange("isDefault", checked)}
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
