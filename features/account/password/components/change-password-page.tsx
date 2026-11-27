"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { Loader2, LockKeyhole } from "lucide-react"
import { toast } from "sonner"
import { getApiErrorMessage } from "@/lib/utils/api-error"

import { zodResolver } from "@/features/auth/utils/zod-resolver"
import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from "../schema/change-password.schema"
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
  const [showPasswords, setShowPasswords] = useState(false)

  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    mode: "onTouched",
  })

  const mutation = useMutation({
    mutationFn: changeCustomerPassword,
    onSuccess: async () => {
      toast.success("Password changed. Please sign in again.")
      await queryClient.clear()
      router.replace("/login")
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "Could not change your password.")),
  })

  function handleSubmit(values: ChangePasswordFormValues) {
    mutation.mutate({
      currentPassword: values.currentPassword,
      newPassword: values.newPassword,
    })
  }

  const {
    register,
    handleSubmit: submit,
    formState: { errors, isValid },
  } = form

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
          <form
            onSubmit={submit(handleSubmit)}
            className="space-y-5"
            noValidate
          >
            <div className="space-y-2">
              <Label htmlFor="current-password">Current password</Label>
              <Input
                id="current-password"
                type={showPasswords ? "text" : "password"}
                placeholder="Enter your current password"
                autoComplete="current-password"
                {...register("currentPassword")}
                aria-invalid={!!errors.currentPassword}
              />
              {errors.currentPassword && (
                <p className="text-xs text-destructive">
                  {errors.currentPassword.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="new-password">New password</Label>
                <Input
                  id="new-password"
                  type={showPasswords ? "text" : "password"}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  {...register("newPassword")}
                  aria-invalid={!!errors.newPassword}
                />
                {errors.newPassword ? (
                  <p className="text-xs text-destructive">
                    {errors.newPassword.message}
                  </p>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Use at least 8 characters.
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm new password</Label>
                <Input
                  id="confirm-password"
                  type={showPasswords ? "text" : "password"}
                  placeholder="Re-enter your new password"
                  autoComplete="new-password"
                  {...register("confirmPassword")}
                  aria-invalid={!!errors.confirmPassword}
                />
                {errors.confirmPassword && (
                  <p className="text-xs text-destructive">
                    {errors.confirmPassword.message}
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

            <div className="flex justify-end border-t pt-4">
              <Button type="submit" disabled={!isValid || mutation.isPending}>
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
