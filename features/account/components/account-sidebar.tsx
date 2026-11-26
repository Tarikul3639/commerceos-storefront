"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useQueryClient } from "@tanstack/react-query"
import {
  CreditCard,
  Heart,
  KeyRound,
  LogOut,
  MapPin,
  Package,
  PackageSearch,
  Percent,
  Trash2,
  UserRound,
  LayoutDashboard,
} from "lucide-react"
import { toast } from "sonner"

import { Separator } from "@/components/ui/separator"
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
import { CustomerProfileMenu } from "@/features/account/components/customer-profile-menu"
import { customerQueryKeys, useLogoutMutation } from "@/features/auth/auth.api"
import { cn } from "@/lib/utils"

const accountLinks = [
  { href: "/account", label: "Dashboard", icon: LayoutDashboard },
  { href: "/account/orders", label: "My orders", icon: Package },
  { href: "/track-order", label: "Track order", icon: PackageSearch },
  { href: "/account/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/promo-coupons", label: "Promo/ Coupon", icon: Percent },
  { href: "/account/addresses", label: "Address", icon: MapPin },
  { href: "/account/payments", label: "Payments", icon: CreditCard },
  { href: "/account/profile", label: "Manage profile", icon: UserRound },
  {
    href: "/account/change-password",
    label: "Change Password",
    icon: KeyRound,
  },
  {
    href: "/account/delete-account",
    label: "Delete My Account",
    icon: Trash2,
    destructive: true,
  },
]

export function AccountSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const queryClient = useQueryClient()
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false)
  const logoutMutation = useLogoutMutation()

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync()
      queryClient.setQueryData(customerQueryKeys.me, null)
      await queryClient.invalidateQueries()
      setLogoutConfirmOpen(false)
      toast.success("You have been signed out.")
      router.push("/")
    } catch {
      toast.error("Unable to sign out. Please try again.")
    }
  }

  return (
    <>
      <aside className="z-10 h-fit space-y-4 self-start border bg-card p-4 md:sticky md:top-24 md:-mt-32 md:ml-5">
        <CustomerProfileMenu variant="sidebar" />
        <Separator />
        <nav aria-label="Account navigation" className="space-y-1">
          {accountLinks.map((item) => {
            const active =
              item.href === "/account"
                ? pathname === item.href
                : pathname === item.href || pathname.startsWith(item.href + "/")

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 text-sm transition-colors hover:bg-muted",
                  active && "bg-muted font-medium text-foreground",
                  item.destructive && "text-destructive hover:bg-destructive/10"
                )}
              >
                <item.icon className="size-4 shrink-0" />
                {item.label}
              </Link>
            )
          })}
          <Separator className="my-2" />
          <button
            type="button"
            onClick={() => setLogoutConfirmOpen(true)}
            disabled={logoutMutation.isPending}
            className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-50"
          >
            <LogOut className="size-4 shrink-0" />
            Logout
          </button>
        </nav>
      </aside>

      <AlertDialog open={logoutConfirmOpen} onOpenChange={setLogoutConfirmOpen}>
        <AlertDialogContent className="rounded-none">
          <AlertDialogHeader>
            <AlertDialogTitle>Logout from your account?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to sign out? You can sign in again at any
              time.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              variant="outline"
              size="default"
              disabled={logoutMutation.isPending}
              className="rounded-none"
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
              className="text-destructive-foreground rounded-none bg-destructive hover:bg-destructive/90"
            >
              {logoutMutation.isPending ? "Logging out..." : "Logout"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
