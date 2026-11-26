"use client"

import { useEffect, useState } from "react"
import { PackageSearch } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { CustomerProfileMenu } from "@/features/account/components/customer-profile-menu"

import { DesktopNavigation } from "@/features/navigation/components/desktop-navigation"
import { MobileNavigationDrawer } from "@/features/navigation/components/mobile-navigation-drawer"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { Button } from "@/components/ui/button"
import { CartSheet } from "@/features/cart/components/cart-sheet"
import { WishlistSheet } from "@/features/account/wishlist/components/wishlist-sheet"
import { SearchDialog } from "@/features/search/components/search-dialog"
import { SearchTrigger } from "@/features/search/components/search-trigger"
import { storeConfig } from "@/config/store.config"
import type { NavigationCategory } from "@/features/navigation/api/navigation.api"

export function StoreHeader({
  navigationCategories,
}: {
  navigationCategories: NavigationCategory[]
}) {
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (typeof event.key !== "string") return

      const target = event.target as HTMLElement | null
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable

      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setSearchOpen((current) => !current)
      } else if (
        event.key === "/" &&
        !typing &&
        !event.metaKey &&
        !event.ctrlKey
      ) {
        event.preventDefault()
        setSearchOpen(true)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-3 md:h-20 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-8">
            <div className="flex items-center md:hidden">
              <MobileNavigationDrawer
                categories={navigationCategories}
                onOpenSearch={() => setSearchOpen(true)}
              />
            </div>

            <Link
              href="/"
              aria-label={`${storeConfig.name} home`}
              className="flex min-w-0 items-center justify-self-center md:justify-self-start"
            >
              {storeConfig.logo ? (
                <Image
                  src={storeConfig.logo}
                  alt={storeConfig.name}
                  width={144}
                  height={40}
                  className="h-8 w-auto max-w-32 object-contain md:h-9 md:max-w-36"
                  priority
                />
              ) : (
                <span className="truncate text-lg font-semibold tracking-tight text-foreground md:text-xl">
                  {storeConfig.name}
                </span>
              )}
            </Link>

            <div className="hidden w-full md:block md:max-w-2xl md:justify-self-center">
              <SearchTrigger
                variant="desktop"
                onOpen={() => setSearchOpen(true)}
              />
            </div>

            <div className="flex items-center gap-0.5 justify-self-end sm:gap-1">
              <div className="hidden md:block">
                <CustomerProfileMenu compact showDropdown />
              </div>

              <Button
                asChild
                variant="ghost"
                size="icon"
                aria-label="Track order"
                title="Track order"
                className="hidden shrink-0 text-foreground/80 hover:bg-muted hover:text-primary sm:inline-flex md:h-11 md:w-auto md:flex-col md:gap-0.5 md:px-3 md:text-[11px] md:font-medium"
              >
                <Link href="/track-order">
                  <PackageSearch className="size-5" />
                  <span className="hidden md:inline">Track order</span>
                </Link>
              </Button>

              <div className="hidden sm:block">
                <WishlistSheet />
              </div>
              <ThemeToggle />
              <CartSheet />
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full bg-card">
        <DesktopNavigation categories={navigationCategories} />
      </div>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  )
}
