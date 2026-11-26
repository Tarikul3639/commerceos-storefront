"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Heart,
  MapPin,
  Package,
  Settings,
  UserRound,
} from "lucide-react"

import { Separator } from "@/components/ui/separator"
import { CustomerProfileMenu } from "@/features/account/components/customer-profile-menu"
import { cn } from "@/lib/utils"

const accountLinks = [
  { href: "/account", label: "Overview", icon: UserRound },
  { href: "/account/profile", label: "Personal information", icon: UserRound },
  { href: "/account/orders", label: "My orders", icon: Package },
  { href: "/account/addresses", label: "Addresses", icon: MapPin },
  { href: "/account/notifications", label: "Notifications", icon: Heart },
  { href: "/account/settings", label: "Settings", icon: Settings },
]

export function AccountSidebar() {
  const pathname = usePathname()

  return (
    <aside className="h-fit space-y-4 rounded-sm border bg-card p-4">
      <CustomerProfileMenu variant="sidebar" />
      <Separator />
      <nav aria-label="Account navigation" className="space-y-1">
        {accountLinks.map((item) => {
          const active = item.href === "/account"
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(item.href + "/")

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm transition-colors hover:bg-muted",
                active && "bg-muted font-medium text-foreground"
              )}
            >
              <item.icon className="size-4 text-muted-foreground" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
