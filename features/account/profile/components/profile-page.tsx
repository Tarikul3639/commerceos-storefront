"use client"

import { useEffect, useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
import { getApiErrorMessage } from "@/lib/utils/api-error"

import { zodResolver } from "@/features/auth/utils/zod-resolver"
import { profileSchema, type ProfileFormValues } from "../schema/profile.schema"
import {
  customerQueryKeys,
  useCurrentCustomerQuery,
} from "@/features/auth/auth.api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { uploadCustomerAvatar, updateCustomerProfile } from "../api/profile.api"

import { ProfileDetailsForm } from "./profile-details-form"

export function ProfilePage() {
  const queryClient = useQueryClient()
  const { data: customer, isLoading, isError } = useCurrentCustomerQuery()
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "", phone: "", avatarUrl: null, publicId: null },
    mode: "onTouched",
  })

  useEffect(() => {
    if (!customer) return
    form.reset({
      name: customer.name ?? "",
      phone: customer.phone ?? "",
      avatarUrl: customer.avatarUrl ?? null,
      publicId: customer.publicId ?? null,
    })
  }, [customer, form])

  const mutation = useMutation({
    mutationFn: updateCustomerProfile,
    onSuccess: async ({ data }) => {
      queryClient.setQueryData(customerQueryKeys.me, data)
      await queryClient.invalidateQueries({ queryKey: customerQueryKeys.me })
      toast.success("Your profile has been updated.")
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "Could not update your profile.")),
  })

  const phoneValue = useWatch({ control: form.control, name: "phone" })
  const normalizedPhone = phoneValue.trim()
  const avatarUrl = useWatch({ control: form.control, name: "avatarUrl" })
  const publicId = useWatch({ control: form.control, name: "publicId" })
  const isDirty = form.formState.isDirty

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
      form.setValue("avatarUrl", result.secure_url, {
        shouldDirty: true,
        shouldValidate: true,
      })
      form.setValue("publicId", result.public_id, { shouldDirty: true })
      toast.success("Profile picture uploaded. Save changes to apply it.")
    } catch (error) {
      toast.error(
        getApiErrorMessage(error, "Failed to upload profile picture.")
      )
    } finally {
      setIsUploading(false)
    }
  }

  function handleSubmit(values: ProfileFormValues) {
    if (
      !form.formState.isValid ||
      !isDirty ||
      mutation.isPending ||
      isUploading
    )
      return
    mutation.mutate({
      name: values.name.trim(),
      phone: normalizedPhone || null,
      avatarUrl,
      publicId,
    })
  }

  function handleAvatarRemove() {
    form.setValue("avatarUrl", null, { shouldDirty: true })
    form.setValue("publicId", null, { shouldDirty: true })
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
        form={form}
        email={customer.email}
        avatarUrl={avatarUrl}
        isUploading={isUploading}
        isSaving={mutation.isPending}
        uploadProgress={uploadProgress}
        isDirty={isDirty}
        createdAt={customer.createdAt}
        onAvatarUpload={handleAvatarUpload}
        onAvatarRemove={handleAvatarRemove}
        onSubmit={form.handleSubmit(handleSubmit)}
      />
    </section>
  )
}
