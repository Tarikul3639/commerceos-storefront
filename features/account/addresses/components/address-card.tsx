"use client"

import {
  BriefcaseBusiness,
  House,
  MapPinned,
  Pencil,
  Star,
  Trash2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"

import type { AddressLabel, CustomerAddress } from "../api/addresses.api"

const labelDetails: Record<
  AddressLabel,
  { title: string; icon: typeof House }
> = {
  HOME: { title: "Home", icon: House },
  WORK: { title: "Work", icon: BriefcaseBusiness },
  OTHER: { title: "Other", icon: MapPinned },
}

interface AddressCardProps {
  address: CustomerAddress
  isSettingDefault: boolean
  isRemoving: boolean
  onEdit: (address: CustomerAddress) => void
  onSetDefault: (id: string) => void
  onRemove: (id: string) => void
}

export function AddressCard({
  address,
  isSettingDefault,
  isRemoving,
  onEdit,
  onSetDefault,
  onRemove,
}: AddressCardProps) {
  const Icon = labelDetails[address.label].icon

  return (
    <Card className="min-w-0 gap-0 py-0">
      <CardHeader className="flex flex-row items-start justify-between gap-3 px-4 pt-4">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex size-9 shrink-0 items-center justify-center bg-muted">
            <Icon className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="font-medium">{labelDetails[address.label].title}</p>
            <p className="text-xs text-muted-foreground">
              {address.recipientName}
            </p>
          </div>
        </div>
        {address.isDefault && (
          <span className="shrink-0 border px-2 py-1 text-[11px] font-medium">
            Default
          </span>
        )}
      </CardHeader>

      <CardContent className="mt-4 min-w-0 space-y-1 px-4 text-sm">
        <p className="wrap-break-word">{address.addressLine}</p>
        {address.area && (
          <p className="text-muted-foreground">{address.area}</p>
        )}
        <p className="text-muted-foreground">
          {address.districtCity}
          {address.postalCode ? ` - ${address.postalCode}` : ""},{" "}
          {address.country}
        </p>
        <p className="pt-1 text-muted-foreground">{address.phone}</p>
      </CardContent>

      <CardFooter className="mt-4 flex flex-wrap items-center gap-2 px-4 py-4">
        <Button variant="outline" size="sm" onClick={() => onEdit(address)}>
          <Pencil className="mr-1.5 size-3.5" /> Edit
        </Button>
        {!address.isDefault && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onSetDefault(address.id)}
            disabled={isSettingDefault}
          >
            <Star className="mr-1.5 size-3.5" /> Set default
          </Button>
        )}
        <Button
          variant="ghost"
          size="sm"
          className="ml-auto text-destructive hover:text-destructive"
          onClick={() => onRemove(address.id)}
          disabled={isRemoving}
        >
          <Trash2 className="mr-1.5 size-3.5" /> Remove
        </Button>
      </CardFooter>
    </Card>
  )
}
