import type { Metadata } from "next"
import { RegisterContent } from "@/features/auth/components/register-content"
export const metadata: Metadata = {
  title: "Create account",
  description: "Create your customer account.",
}
export default function RegisterPage() {
  return <RegisterContent />
}
