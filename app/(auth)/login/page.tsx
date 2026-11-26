import type { Metadata } from "next"
import { Suspense } from "react"
import { LoginContent } from "@/features/auth/components/login-content"

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your account.",
}
export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-svh" />}>
      <LoginContent />
    </Suspense>
  )
}
