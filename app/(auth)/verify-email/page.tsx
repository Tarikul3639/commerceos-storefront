import type { Metadata } from "next"
import { Suspense } from "react"
import { VerifyEmailContent } from "@/features/auth/components/verify-email-content"
export const metadata: Metadata = {
  title: "Verify email",
  description: "Verify your email address.",
}
export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="min-h-svh" />}>
      <VerifyEmailContent />
    </Suspense>
  )
}
