"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Loader2, LockKeyhole } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { changeCustomerPassword } from "../api/password.api"

export function ChangePasswordPage() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPasswords, setShowPasswords] = useState(false)

  const mutation = useMutation({
    mutationFn: changeCustomerPassword,
    onSuccess: async () => {
      toast.success("Password changed. Please sign in again.")
      await queryClient.clear()
      router.replace("/login")
    },
    onError: (error) =>
      toast.error(error.message || "Could not change your password."),
  })

  const passwordsMatch = newPassword === confirmPassword
  const valid =
    currentPassword.length > 0 &&
    newPassword.length >= 8 &&
    passwordsMatch &&
    newPassword !== currentPassword

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!valid || mutation.isPending) return
    mutation.mutate({ currentPassword, newPassword })
  }

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      <Card className="gap-0 py-0">
        <CardHeader className="flex flex-col items-start gap-3 border-b px-4 py-4 sm:flex-row sm:px-6 sm:py-5">
          <div className="flex size-10 shrink-0 items-center justify-center border bg-muted">
            <LockKeyhole className="size-5" />
          </div>
          <div className="min-w-0 space-y-1">
            <CardTitle className="text-base font-medium">
              Change your password
            </CardTitle>
            <CardDescription className="text-sm leading-relaxed wrap-break-word">
              For your security, enter your current password first. You will be
              signed out from all devices after this change.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="px-6 py-5">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="current-password">Current password</Label>
              <Input
                id="current-password"
                type={showPasswords ? "text" : "password"}
                placeholder="Enter your current password"
                autoComplete="current-password"
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="new-password">New password</Label>
                <Input
                  id="new-password"
                  type={showPasswords ? "text" : "password"}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  minLength={8}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Use at least 8 characters.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm new password</Label>
                <Input
                  id="confirm-password"
                  type={showPasswords ? "text" : "password"}
                  placeholder="Re-enter your new password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                  aria-invalid={confirmPassword.length > 0 && !passwordsMatch}
                />
                {confirmPassword.length > 0 && !passwordsMatch && (
                  <p className="text-xs text-destructive">
                    Passwords do not match.
                  </p>
                )}
              </div>
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
              <input
                type="checkbox"
                checked={showPasswords}
                onChange={(event) => setShowPasswords(event.target.checked)}
                className="size-3.5 accent-primary"
              />
              Show passwords
            </label>
            {newPassword.length > 0 && newPassword === currentPassword && (
              <p className="text-xs text-destructive">
                New password must be different from the current password.
              </p>
            )}
            <div className="flex justify-end border-t pt-4">
              <Button type="submit" disabled={!valid || mutation.isPending}>
                {mutation.isPending && (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                )}
                Update password
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  )
}
