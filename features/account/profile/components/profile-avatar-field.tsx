"use client"

import { useRef } from "react"
import { Camera, UserRound, X } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

type ProfileAvatarFieldProps = {
  avatarUrl: string | null
  isUploading: boolean
  isSaving: boolean
  uploadProgress: number
  onUpload: (event: React.ChangeEvent<HTMLInputElement>) => void
  onRemove: () => void
}

export function ProfileAvatarField({
  avatarUrl,
  isUploading,
  isSaving,
  uploadProgress,
  onUpload,
  onRemove,
}: ProfileAvatarFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const isDisabled = isUploading || isSaving

  function openFilePicker() {
    fileInputRef.current?.click()
  }

  return (
    <div className="flex items-center gap-4">
      <div className="group relative">
        <button
          type="button"
          onClick={openFilePicker}
          disabled={isDisabled}
          aria-label={
            avatarUrl ? "Change profile picture" : "Upload profile picture"
          }
          className="relative block rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed"
        >
          <Avatar className="size-20">
            <AvatarImage src={avatarUrl ?? undefined} alt="Profile picture" />
            <AvatarFallback>
              <UserRound className="size-8 text-muted-foreground" />
            </AvatarFallback>
          </Avatar>
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-full bg-black/45 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            {isUploading ? (
              <span className="text-xs font-semibold">{uploadProgress}%</span>
            ) : (
              <Camera className="size-5" />
            )}
          </span>
        </button>
        {avatarUrl && !isUploading && (
          <button
            type="button"
            onClick={onRemove}
            disabled={isSaving}
            aria-label="Remove profile picture"
            className="text-destructive-foreground absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-destructive"
          >
            <X className="size-3.5" />
          </button>
        )}
      </div>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={openFilePicker}
            disabled={isDisabled}
          >
            {avatarUrl ? "Change picture" : "Upload picture"}
          </Button>
          {avatarUrl && (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={onRemove}
              disabled={isDisabled}
              className="text-destructive hover:text-destructive"
            >
              Remove
            </Button>
          )}
        </div>
        <p className="text-xs text-muted-foreground">
          Square JPG, PNG or WebP. Maximum file size: 1MB.
        </p>
        {isUploading && (
          <div className="max-w-xs space-y-1">
            <Progress value={uploadProgress} className="h-1.5" />
            <p className="text-xs text-muted-foreground">
              Uploading {uploadProgress}%
            </p>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        disabled={isDisabled}
        onChange={onUpload}
      />
    </div>
  )
}
