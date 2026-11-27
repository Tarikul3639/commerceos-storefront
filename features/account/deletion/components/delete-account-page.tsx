"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { AlertTriangle, Loader2, ShieldCheck } from "lucide-react"
import { toast } from "sonner"
import { getApiErrorMessage } from "@/lib/utils/api-error"

import { zodResolver } from "@/features/auth/utils/zod-resolver"
import {
  deleteAccountSchema,
  type DeleteAccountFormValues,
} from "../schema/delete-account.schema"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { deleteCustomerAccount } from "../api/delete-account.api"

export function DeleteAccountPage() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  const form = useForm<DeleteAccountFormValues>({
    resolver: zodResolver(deleteAccountSchema),
    defaultValues: { password: "" },
    mode: "onTouched",
  })

  const mutation = useMutation({
    mutationFn: deleteCustomerAccount,
    onSuccess: async () => {
      setDialogOpen(false)
      await queryClient.clear()
      toast.success("Your account has been deactivated.")
      router.replace("/")
    },
    onError: (error) =>
      toast.error(
        getApiErrorMessage(error, "Could not deactivate your account.")
      ),
  })

  function handleDelete(values: DeleteAccountFormValues) {
    mutation.mutate(values.password)
  }

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = form

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">
          Delete my account
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review what happens when you request account deletion.
        </p>
      </div>

      <Alert variant="destructive" className="rounded-none">
        <AlertTriangle className="size-4" />
        <AlertTitle>Account deactivation request</AlertTitle>
        <AlertDescription>
          Continuing will deactivate your account. You will be signed out
          immediately and will no longer be able to access your account.
        </AlertDescription>
      </Alert>

      <div className="space-y-4 border p-4 sm:p-6">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
          <div className="space-y-1">
            <h2 className="text-sm font-semibold">This is a soft delete</h2>
            <p className="text-sm text-muted-foreground">
              Your account will be marked as deleted, not permanently erased.
              Order and transaction records may be retained where required for
              legal, accounting, security, or operational purposes.
            </p>
          </div>
        </div>
        <div className="space-y-2 border-t pt-4">
          <h3 className="text-sm font-medium">Before you continue</h3>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            <li>You will be logged out from all devices.</li>
            <li>
              You will not be able to sign in while the account is deactivated.
            </li>
            <li>
              Contact support if you need help regarding retained records or
              account recovery.
            </li>
          </ul>
        </div>
        <div className="flex items-start gap-3 border-t pt-4">
          <Checkbox
            id="accept-deletion-terms"
            checked={acceptedTerms}
            onCheckedChange={(checked) => setAcceptedTerms(checked === true)}
            className="mt-0.5"
          />
          <Label
            htmlFor="accept-deletion-terms"
            className="cursor-pointer text-sm leading-relaxed font-normal"
          >
            I have read and understood the account deletion terms. I confirm
            that I am requesting the soft deletion of my account and understand
            that this action will deactivate my access.
          </Label>
        </div>
        <div className="flex justify-end border-t pt-4">
          <Button
            type="button"
            variant="destructive"
            disabled={!acceptedTerms}
            onClick={() => setDialogOpen(true)}
          >
            Continue to delete account
          </Button>
        </div>
      </div>

      <AlertDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          if (!mutation.isPending) {
            setDialogOpen(open)
            if (!open) reset()
          }
        }}
      >
        <AlertDialogContent>
          <form onSubmit={handleSubmit(handleDelete)} noValidate>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm account deactivation</AlertDialogTitle>
              <AlertDialogDescription>
                This will soft-delete your account and revoke all active
                sessions. Enter your current password to confirm. This action
                cannot be undone from the storefront.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="space-y-2 py-4">
              <Label htmlFor="delete-account-password">Current password</Label>
              <Input
                id="delete-account-password"
                type="password"
                autoComplete="current-password"
                {...register("password")}
                aria-invalid={!!errors.password}
              />
              {errors.password && (
                <p className="text-xs text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel
                variant="outline"
                size="default"
                disabled={mutation.isPending}
                type="button"
                onClick={() => reset()}
              >
                Cancel
              </AlertDialogCancel>
              <Button
                type="submit"
                size="default"
                variant="destructive"
                disabled={!isValid || mutation.isPending}
              >
                {mutation.isPending && (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                )}
                Confirm deletion
              </Button>
            </AlertDialogFooter>
          </form>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  )
}
