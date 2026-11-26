"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useQueryClient } from "@tanstack/react-query"
import {
  LogOut,
  Package,
  Settings,
  UserRound,
  ChevronsDownUp,
} from "lucide-react"
import { toast } from "sonner"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  customerQueryKeys,
  useCurrentCustomerQuery,
  useLogoutMutation,
} from "@/features/auth/auth.api"

type CustomerProfileMenuProps = {
  variant: "sidebar" | "navbar"
  onNavigate?: () => void
}

export function CustomerProfileMenu({
  variant,
  onNavigate,
}: CustomerProfileMenuProps) {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false)
  const { data: customer } = useCurrentCustomerQuery()
  const logoutMutation = useLogoutMutation()

  const initials =
    customer?.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "U"

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync()
      queryClient.setQueryData(customerQueryKeys.me, null)
      await queryClient.invalidateQueries()
      setLogoutConfirmOpen(false)
      toast.success("You have been signed out.")
      router.push("/")
      onNavigate?.()
    } catch {
      toast.error("Unable to sign out. Please try again.")
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          {variant !== "navbar" ? (
            <button
              type="button"
              className="flex w-full min-w-0 items-center gap-3 rounded-sm p-1 text-left transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              aria-label="Open profile menu"
            >
              <Avatar className="size-11">
                <AvatarImage
                  src={customer?.avatarUrl ?? undefined}
                  alt={customer?.name ?? "Customer"}
                />
                <AvatarFallback>
                  {customer ? initials : <UserRound className="size-4" />}
                </AvatarFallback>
              </Avatar>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">
                  {customer?.name ?? "My account"}
                </span>
                <span className="block truncate text-xs text-muted-foreground">
                  {customer?.email ?? "Sign in to your account"}
                </span>
              </span>
              <ChevronsDownUp className="size-4 shrink-0 text-muted-foreground" />
            </button>
          ) : (
            <Button
              type="button"
              variant="ghost"
              className="hidden size-10 shrink-0 items-center justify-center rounded-sm p-0 text-foreground/80 transition-colors hover:bg-muted hover:text-primary sm:inline-flex"
              aria-label="Account menu"
            >
              <Avatar className="size-8">
                <AvatarImage
                  src={customer?.avatarUrl ?? undefined}
                  alt={customer?.name ?? "Account"}
                />
                <AvatarFallback className="text-[10px]">
                  {customer ? initials : <UserRound className="size-4" />}
                </AvatarFallback>
              </Avatar>
            </Button>
          )}
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align={variant === "navbar" ? "end" : "start"}
          sideOffset={10}
          className="w-64 rounded-sm border border-border/70 bg-popover p-1.5 shadow-lg"
        >
          {customer ? (
            <>
              <DropdownMenuLabel className="px-3 py-3 font-normal">
                <div className="flex items-center gap-3">
                  <Avatar className="size-10">
                    <AvatarImage
                      src={customer.avatarUrl ?? undefined}
                      alt={customer.name}
                    />
                    <AvatarFallback className="text-xs font-medium">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {customer.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {customer.email}
                    </p>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="mx-1 my-1" />
              <div className="space-y-0.5">
                <DropdownMenuItem
                  onSelect={() => {
                    router.push("/account")
                    onNavigate?.()
                  }}
                  className="gap-3 rounded-sm px-3 py-2.5"
                >
                  <UserRound className="size-4 text-muted-foreground" />
                  <span>My account</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => {
                    router.push("/account/orders")
                    onNavigate?.()
                  }}
                  className="gap-3 rounded-sm px-3 py-2.5"
                >
                  <Package className="size-4 text-muted-foreground" />
                  <span>My orders</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => {
                    router.push("/account/settings")
                    onNavigate?.()
                  }}
                  className="gap-3 rounded-sm px-3 py-2.5"
                >
                  <Settings className="size-4 text-muted-foreground" />
                  <span>Account settings</span>
                </DropdownMenuItem>
              </div>
              <DropdownMenuSeparator className="mx-1 my-1" />
              <DropdownMenuItem
                variant="destructive"
                disabled={logoutMutation.isPending}
                onSelect={() => setLogoutConfirmOpen(true)}
                className="gap-3 rounded-sm px-3 py-2.5"
              >
                <LogOut className="size-4" />
                <span>
                  {logoutMutation.isPending ? "Signing out..." : "Sign out"}
                </span>
              </DropdownMenuItem>
            </>
          ) : (
            <div className="space-y-0.5">
              <DropdownMenuItem
                onSelect={() => {
                  router.push("/login")
                  onNavigate?.()
                }}
                className="rounded-sm px-3 py-2.5"
              >
                Sign in
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() => {
                  router.push("/register")
                  onNavigate?.()
                }}
                className="rounded-sm px-3 py-2.5"
              >
                Create account
              </DropdownMenuItem>
            </div>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={logoutConfirmOpen} onOpenChange={setLogoutConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Sign out of your account?</AlertDialogTitle>
            <AlertDialogDescription>
              You will need to sign in again to access your account.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              variant="outline"
              size="default"
              disabled={logoutMutation.isPending}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              variant="default"
              size="default"
              onClick={(event) => {
                event.preventDefault()
                void handleLogout()
              }}
              disabled={logoutMutation.isPending}
              className="text-destructive-foreground bg-destructive hover:bg-destructive/90"
            >
              {logoutMutation.isPending ? "Signing out..." : "Sign out"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
