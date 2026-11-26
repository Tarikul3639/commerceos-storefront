"use client"

import type { UseFormReturn } from "react-hook-form"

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

import type { ProfileFormValues } from "../schema/profile.schema"
import { ProfileAvatarField } from "./profile-avatar-field"

type ProfileDetailsFormProps = {
  form: UseFormReturn<ProfileFormValues>
  email: string
  avatarUrl: string | null
  isUploading: boolean
  isSaving: boolean
  uploadProgress: number
  isDirty: boolean
  createdAt: string | Date
  onAvatarUpload: (event: React.ChangeEvent<HTMLInputElement>) => void
  onAvatarRemove: () => void
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
}

export function ProfileDetailsForm({
  form,
  email,
  avatarUrl,
  isUploading,
  isSaving,
  uploadProgress,
  isDirty,
  createdAt,
  onAvatarUpload,
  onAvatarRemove,
  onSubmit,
}: ProfileDetailsFormProps) {
  const {
    register,
    formState: { errors, isValid },
  } = form

  return (
    <Card className="gap-0 py-0">
      <CardHeader className="border-b px-6 py-5">
        <CardTitle className="text-base font-medium">Profile details</CardTitle>
        <CardDescription>
          Your email address is used for sign-in and cannot be changed here.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 py-5">
        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          <ProfileAvatarField
            avatarUrl={avatarUrl}
            isUploading={isUploading}
            isSaving={isSaving}
            uploadProgress={uploadProgress}
            onUpload={onAvatarUpload}
            onRemove={onAvatarRemove}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="profile-name">Full name</Label>
              <Input
                id="profile-name"
                {...register("name")}
                placeholder="Enter your full name"
                autoComplete="name"
                maxLength={100}
                aria-invalid={!!errors.name}
              />
              {errors.name && (
                <p className="text-xs text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="profile-email">Email address</Label>
              <Input id="profile-email" value={email} readOnly disabled />
              <p className="text-xs text-muted-foreground">
                Email changes are not available from this page.
              </p>
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="profile-phone">Phone number</Label>
              <Input
                id="profile-phone"
                type="tel"
                {...register("phone")}
                placeholder="+8801XXXXXXXXX"
                autoComplete="tel"
                aria-invalid={!!errors.phone}
              />
              {errors.phone ? (
                <p className="text-xs text-destructive">
                  {errors.phone.message}
                </p>
              ) : (
                <p className="text-xs text-muted-foreground">
                  Use a valid Bangladesh phone number with country code.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Member since{" "}
              {new Intl.DateTimeFormat("en", {
                month: "long",
                year: "numeric",
              }).format(new Date(createdAt))}
            </p>
            <Button
              type="submit"
              disabled={!isValid || !isDirty || isSaving || isUploading}
            >
              {isSaving && (
                <span className="mr-2 size-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
              )}
              Save changes
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
