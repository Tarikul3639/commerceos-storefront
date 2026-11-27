"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@/features/auth/utils/zod-resolver"
import { Loader2, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

import {
  useCustomerAddressMutations,
  useCustomerAddressesQuery,
} from "../hooks/use-customer-addresses"
import type { CustomerAddress } from "../api/addresses.api"
import { addressSchema, type AddressFormValues } from "../schema/address.schema"

import { AddressCard } from "./address-card"
import { AddressForm } from "./address-form"
import { AddressesEmptyState } from "./addresses-empty-state"

const emptyForm: AddressFormValues = {
  label: "HOME",
  recipientName: "",
  phone: "",
  addressLine: "",
  area: "",
  districtCity: "",
  postalCode: "",
  country: "Bangladesh",
  isDefault: false,
}

export function AddressesPage() {
  const {
    data: addresses = [],
    isLoading,
    isError,
    refetch,
  } = useCustomerAddressesQuery()
  const mutations = useCustomerAddressMutations()
  const [formOpen, setFormOpen] = useState(false)
  const [editingAddress, setEditingAddress] = useState<CustomerAddress | null>(
    null
  )
  const [addressToRemove, setAddressToRemove] =
    useState<CustomerAddress | null>(null)

  const form = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: emptyForm,
    mode: "onTouched",
  })

  const isSaving = mutations.create.isPending || mutations.update.isPending

  function openCreate() {
    setEditingAddress(null)
    form.reset({ ...emptyForm, isDefault: addresses.length === 0 })
    setFormOpen(true)
  }

  function openEdit(address: CustomerAddress) {
    setEditingAddress(address)
    form.reset({
      label: address.label,
      recipientName: address.recipientName,
      phone: address.phone,
      addressLine: address.addressLine,
      area: address.area ?? "",
      districtCity: address.districtCity,
      postalCode: address.postalCode ?? "",
      country: address.country,
      isDefault: address.isDefault,
    })
    setFormOpen(true)
  }

  function closeForm() {
    setFormOpen(false)
    setEditingAddress(null)
    form.reset(emptyForm)
  }

  async function handleSubmit(values: AddressFormValues) {
    const payload = {
      ...values,
      recipientName: values.recipientName.trim(),
      phone: values.phone.trim(),
      addressLine: values.addressLine.trim(),
      area: values.area?.trim() || null,
      districtCity: values.districtCity.trim(),
      postalCode: values.postalCode?.trim() || null,
      country: values.country.trim(),
    }

    try {
      if (editingAddress) {
        await mutations.update.mutateAsync({
          id: editingAddress.id,
          body: payload,
        })
      } else {
        await mutations.create.mutateAsync(payload)
      }
      closeForm()
    } catch {
      // Mutation handlers display the relevant error toast.
    }
  }

  function handleRemove() {
    if (!addressToRemove || mutations.remove.isPending) return
    mutations.remove.mutate(addressToRemove.id, {
      onSuccess: () => setAddressToRemove(null),
    })
  }

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      <div className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">My addresses</h1>
          <p className="text-sm text-muted-foreground">
            Manage your delivery addresses and choose a default location.
          </p>
        </div>
        {!formOpen && (
          <Button onClick={openCreate} className="w-full sm:w-auto">
            <Plus className="mr-2 size-4" /> Add new address
          </Button>
        )}
      </div>

      <Dialog
        open={formOpen}
        onOpenChange={(open) => {
          if (!isSaving) {
            if (open) setFormOpen(true)
            else closeForm()
          }
        }}
      >
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <AddressForm
            form={form}
            isEditing={!!editingAddress}
            isSaving={isSaving}
            onSubmit={form.handleSubmit(handleSubmit)}
            onCancel={closeForm}
          />
        </DialogContent>
      </Dialog>

      {isLoading ? (
        <div className="flex min-h-48 items-center justify-center">
          <Loader2 className="size-5 animate-spin text-muted-foreground" />
        </div>
      ) : isError ? (
        <div className="py-10 text-center">
          <p className="text-sm text-muted-foreground">
            We could not load your saved addresses.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={() => void refetch()}
          >
            Try again
          </Button>
        </div>
      ) : addresses.length === 0 ? (
        !formOpen && <AddressesEmptyState onAdd={openCreate} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              isSettingDefault={mutations.setDefault.isPending}
              isRemoving={mutations.remove.isPending}
              onEdit={openEdit}
              onSetDefault={(id) => mutations.setDefault.mutate(id)}
              onRemove={(id) =>
                setAddressToRemove(
                  addresses.find((item) => item.id === id) ?? null
                )
              }
            />
          ))}
        </div>
      )}

      <AlertDialog
        open={!!addressToRemove}
        onOpenChange={(open) => {
          if (!open && !mutations.remove.isPending) setAddressToRemove(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove saved address?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove this address? This action cannot
              be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              variant="outline"
              size="default"
              disabled={mutations.remove.isPending}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              size="default"
              disabled={mutations.remove.isPending}
              onClick={(event) => {
                event.preventDefault()
                handleRemove()
              }}
            >
              {mutations.remove.isPending && (
                <Loader2 className="mr-2 size-4 animate-spin" />
              )}
              Remove address
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  )
}
