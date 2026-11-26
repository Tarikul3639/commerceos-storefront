"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm, type SubmitHandler } from "react-hook-form"
import { zodResolver } from "@/features/auth/utils/zod-resolver"
import {
  CircleAlert,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react"
import { storeConfig } from "@/config/store.config"
import { Logo } from "@/components/layout/logo"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  registerSchema,
  type RegisterFormData,
} from "@/features/auth/schemas/register.schema"
import { useRegisterMutation } from "@/features/auth/auth.api"
import { getApiErrorMessage } from "@/lib/utils/api-error"
import { toast } from "sonner"

export function RegisterContent() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [registerMutation, { isError, error, isLoading }] =
    useRegisterMutation()
  const {
    register,
    handleSubmit,
    formState: { isValid, errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  })

  const onSubmit: SubmitHandler<RegisterFormData> = async ({
    name,
    email,
    password,
  }) => {
    try {
      await registerMutation({ name, email, password }).unwrap()
      toast.success("Account created. Please verify your email to continue.")
      router.push("/login?registered=1")
    } catch (submitError) {
      console.error("Registration failed:", submitError)
    }
  }

  return (
    <main className="min-h-svh bg-background">
      <div className="grid min-h-svh lg:grid-cols-2">
        <section className="relative hidden overflow-hidden bg-primary lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 bg-linear-to-br from-primary via-primary to-primary/80" />
          <div className="relative z-10 p-10">
            <Logo inverted />
          </div>
          <div className="relative z-10 max-w-xl p-10 pb-16">
            <p className="mb-4 text-sm font-medium tracking-widest text-primary-foreground/70 uppercase">
              Join our community
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-primary-foreground xl:text-5xl">
              A better way to shop starts here.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-primary-foreground/75">
              Create your account to discover products, save your favorites, and
              keep track of your orders.
            </p>
          </div>
          <div className="relative z-10 p-10 text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} {storeConfig.name}. All rights
            reserved.
          </div>
        </section>
        <section className="flex min-h-svh items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <Logo />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight">
                Create your account
              </h2>
              <p className="text-sm text-muted-foreground">
                Join {storeConfig.name} and start shopping.
              </p>
            </div>
            {isError && (
              <Alert variant="destructive" className="mt-6">
                <CircleAlert />
                <AlertTitle>Unable to create account</AlertTitle>
                <AlertDescription>
                  {getApiErrorMessage(
                    error,
                    "An error occurred while creating your account. Please try again."
                  )}
                </AlertDescription>
              </Alert>
            )}
            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Full name <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <UserRound className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    {...register("name")}
                    id="name"
                    placeholder="Your name"
                    autoComplete="name"
                    className="pl-10"
                  />
                </div>
                {errors.name && (
                  <p className="text-sm text-destructive">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">
                  Email address <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <Mail className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    {...register("email")}
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="pl-10"
                  />
                </div>
                {errors.email && (
                  <p className="text-sm text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">
                  Password <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <LockKeyhole className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    {...register("password")}
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    className="pr-10 pl-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-destructive">
                    {errors.password.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">
                  Confirm password <span className="text-destructive">*</span>
                </Label>
                <Input
                  {...register("confirmPassword")}
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                />
                {errors.confirmPassword && (
                  <p className="text-sm text-destructive">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={isLoading || !isValid}
              >
                {isLoading ? "Creating account..." : "Create account"}
              </Button>
            </form>
            <div className="my-7 flex items-center gap-4">
              <Separator className="flex-1" />
              <span className="text-xs tracking-wider text-muted-foreground uppercase">
                Secure registration
              </span>
              <Separator className="flex-1" />
            </div>
            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-primary hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
