import type { Metadata } from "next"
import { ForgotPasswordContent } from "@/features/auth/components/forgot-password-content"
export const metadata: Metadata = {
  title: "Forgot password",
  description: "Request a password reset link.",
}
export default function ForgotPasswordPage() {
  return <ForgotPasswordContent />
}
