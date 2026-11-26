"use client"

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

import { ProfileAvatarField } from "./profile-avatar-field"

type ProfileDetailsFormProps = {
  name: string
  phone: string
  email: string
  avatarUrl: string | null
  isUploading: boolean
  isSaving: boolean
  uploadProgress: number
  isValid: boolean
  isDirty: boolean
  createdAt: string | Date
  onNameChange: (value: string) => void
  onPhoneChange: (value: string) => void
  onAvatarUpload: (event: React.ChangeEvent<HTMLInputElement>) => void
  onAvatarRemove: () => void
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
}

export function ProfileDetailsForm({
  name,
  phone,
  email,
  avatarUrl,
  isUploading,
  isSaving,
  uploadProgress,
  isValid,
  isDirty,
  createdAt,
  onNameChange,
  onPhoneChange,
  onAvatarUpload,
  onAvatarRemove,
  onSubmit,
}: ProfileDetailsFormProps) {
  return (
    <Card className="gap-0 py-0">
      <CardHeader className="border-b px-6 py-5">
        <CardTitle className="text-base font-medium">Profile details</CardTitle>
        <CardDescription>
          Your email address is used for sign-in and cannot be changed here.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 py-5">
        <form onSubmit={onSubmit} className="space-y-5">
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
                value={name}
                onChange={(event) => onNameChange(event.target.value)}
                placeholder="Enter your full name"
                autoComplete="name"
                minLength={2}
                maxLength={100}
                required
              />
              {name.trim().length > 0 && name.trim().length < 2 && (
                <p className="text-xs text-destructive">
                  Name must be at least 2 characters.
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
                value={phone}
                onChange={(event) => onPhoneChange(event.target.value)}
                placeholder="+8801XXXXXXXXX"
                autoComplete="tel"
              />
              <p className="text-xs text-muted-foreground">
                Use a valid Bangladesh phone number with country code.
              </p>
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
