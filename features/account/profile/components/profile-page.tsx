"use client"

import { useEffect, useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"

import {
  customerQueryKeys,
  useCurrentCustomerQuery,
} from "@/features/auth/auth.api"
import { uploadCustomerAvatar, updateCustomerProfile } from "../api/profile.api"

import { ProfileDetailsForm } from "./profile-details-form"

export function ProfilePage() {
  const queryClient = useQueryClient()
  const { data: customer, isLoading, isError } = useCurrentCustomerQuery()
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const [publicId, setPublicId] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  useEffect(() => {
    if (!customer) return
    setName(customer.name ?? "")
    setPhone(customer.phone ?? "")
    setAvatarUrl(customer.avatarUrl ?? null)
    setPublicId(customer.publicId ?? null)
  }, [customer])

  const mutation = useMutation({
    mutationFn: updateCustomerProfile,
    onSuccess: async ({ data }) => {
      queryClient.setQueryData(customerQueryKeys.me, data)
      await queryClient.invalidateQueries({ queryKey: customerQueryKeys.me })
      toast.success("Your profile has been updated.")
    },
    onError: (error) => {
      toast.error(error.message || "Could not update your profile.")
    },
  })

  const normalizedPhone = phone.trim()
  const isDirty =
    !!customer &&
    (name.trim() !== customer.name ||
      (normalizedPhone || null) !== (customer.phone || null) ||
      avatarUrl !== (customer.avatarUrl || null) ||
      publicId !== (customer.publicId || null))
  const isValid = name.trim().length >= 2 && name.trim().length <= 100

  async function handleAvatarUpload(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"]
    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, PNG, and WebP images are allowed.")
      return
    }

    if (file.size > 1 * 1024 * 1024) {
      toast.error("Avatar must be smaller than 1MB.")
      return
    }

    try {
      const image = await createImageBitmap(file)
      const isSquare = image.width === image.height
      image.close()
      if (!isSquare) {
        toast.error("Please upload a square image.")
        return
      }
    } catch {
      toast.error("Unable to read the selected image.")
      return
    }

    setIsUploading(true)
    setUploadProgress(0)
    try {
      const result = await uploadCustomerAvatar(file, setUploadProgress)
      setAvatarUrl(result.secure_url)
      setPublicId(result.public_id)
      toast.success("Profile picture uploaded. Save changes to apply it.")
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to upload profile picture."
      )
    } finally {
      setIsUploading(false)
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isValid || !isDirty || mutation.isPending || isUploading) return
    mutation.mutate({
      name: name.trim(),
      phone: normalizedPhone || null,
      avatarUrl,
      publicId,
    })
  }

  function handleAvatarRemove() {
    setAvatarUrl(null)
    setPublicId(null)
  }

  if (isLoading) {
    return (
      <section className="mx-auto w-full max-w-5xl space-y-6">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">
            Personal information
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage your personal details.
          </p>
        </div>
        <div className="flex min-h-40 items-center justify-center">
          <Loader2 className="size-5 animate-spin text-muted-foreground" />
        </div>
      </section>
    )
  }

  if (isError || !customer) {
    return (
      <section className="mx-auto w-full max-w-5xl space-y-6">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">
            Personal information
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage your personal details.
          </p>
        </div>
        <p className="py-8 text-sm text-muted-foreground">
          We could not load your profile. Please refresh the page and try again.
        </p>
      </section>
    )
  }

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      <ProfileDetailsForm
        name={name}
        phone={phone}
        email={customer.email}
        avatarUrl={avatarUrl}
        isUploading={isUploading}
        isSaving={mutation.isPending}
        uploadProgress={uploadProgress}
        isValid={isValid}
        isDirty={isDirty}
        createdAt={customer.createdAt}
        onNameChange={setName}
        onPhoneChange={setPhone}
        onAvatarUpload={handleAvatarUpload}
        onAvatarRemove={handleAvatarRemove}
        onSubmit={handleSubmit}
      />
    </section>
  )
}
