import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, CheckCircle2 } from "lucide-react"

import { storeConfig } from "@/config/store.config"
import { Logo } from "@/components/layout/logo"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "Password updated",
  description: "Your account password has been updated successfully.",
}

export default function ResetPasswordSuccessPage() {
  return (
    <main className="min-h-svh bg-background">
      <div className="grid min-h-svh lg:grid-cols-2">
        <div className="relative hidden overflow-hidden bg-primary lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 bg-linear-to-br from-primary via-primary to-primary/80" />

          <div className="relative z-10 p-10">
            <Logo inverted />
          </div>

          <div className="relative z-10 max-w-xl p-10 pb-16">
            <p className="mb-4 text-sm font-medium tracking-widest text-primary-foreground/70 uppercase">
              Password Reset
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-primary-foreground xl:text-5xl">
              Your account is secure and ready.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-primary-foreground/75">
              Your password has been updated successfully. Sign in to your{" "}
              {storeConfig.name} account using your new password.
            </p>
          </div>

          <div className="relative z-10 p-10 text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} {storeConfig.name}. All rights
            reserved.
          </div>
        </div>

        <div className="flex min-h-svh items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <Logo />
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 className="size-7 text-primary" />
              </div>

              <h2 className="text-3xl font-bold tracking-tight">
                Password updated
              </h2>

              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Your {storeConfig.name} account password has been changed.
              </p>
            </div>

            <Alert role="status" variant="success" className="mt-6">
              <CheckCircle2 />
              <AlertTitle>Password updated successfully</AlertTitle>
              <AlertDescription className="text-sm text-foreground">
                You can now sign in using your new password.
              </AlertDescription>
            </Alert>

            <Button asChild className="mt-8 w-full">
              <Link href="/login">Continue to sign in</Link>
            </Button>

            <div className="my-7 flex items-center gap-4">
              <Separator className="flex-1" />

              <span className="text-xs tracking-wider text-muted-foreground uppercase">
                Account security
              </span>

              <Separator className="flex-1" />
            </div>

            <div className="text-center">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                <ArrowLeft className="size-4" />
                Back to sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
