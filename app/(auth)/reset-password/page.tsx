import type { Metadata } from "next"
import { Suspense } from "react"
import { ResetPasswordContent } from "@/features/auth/components/reset-password-content"
export const metadata: Metadata = {
  title: "Reset password",
  description: "Set a new password for your account.",
}
export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-svh" />}>
      <ResetPasswordContent />
    </Suspense>
  )
}
