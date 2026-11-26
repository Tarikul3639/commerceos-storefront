import type { ReactNode } from "react"

import { Footer } from "@/components/layout/footer"
import { StoreBreadcrumbs } from "@/components/layout/store-breadcrumbs"
import { StoreHeader } from "@/components/layout/store-header"
import { StoreAnnouncement } from "@/features/announcement/components/store-announcement"
import { Banner } from "@/features/banner/components/banner"
import { getBannerSlides } from "@/features/banner/api/banner.api"
import { getNavigationCategories } from "@/features/navigation/api/navigation.api"
import { AccountSidebar } from "@/features/account/components/account-sidebar"

export default async function AccountLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [navigationCategories, accountBanners] = await Promise.all([
    getNavigationCategories(),
    getBannerSlides("SHOP_TOP"),
  ])

  return (
    <div className="flex min-h-svh flex-col">
      <StoreAnnouncement />
      <StoreHeader navigationCategories={navigationCategories} />
      <StoreBreadcrumbs />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            Your account
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">Account</h1>
        </div>

        <Banner slides={accountBanners} />

        <div className="mt-6 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <AccountSidebar />
          <section className="min-w-0">{children}</section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
