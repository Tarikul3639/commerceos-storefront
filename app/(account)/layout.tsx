import type { ReactNode } from "react"

import { Footer } from "@/components/layout/footer"
import { StoreBreadcrumbs } from "@/components/layout/store-breadcrumbs"
import { StoreHeader } from "@/components/layout/store-header"
import { StoreAnnouncement } from "@/features/announcement/components/store-announcement"
import { Banner } from "@/features/banner/components/banner"
import { getBannerSlides } from "@/features/banner/api/banner.api"
import { getNavigationCategories } from "@/features/navigation/api/navigation.api"
import { AccountSidebar } from "@/features/account/components/account-sidebar"

export const dynamic = "force-dynamic"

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

      <main className="mx-auto w-full max-w-7xl flex-1 px-2 py-4 sm:px-4 sm:py-6 lg:px-6 lg:py-8">
        {accountBanners.length > 0 ? (
          <Banner slides={accountBanners} />
        ) : (
          <div className="mb-24" />
        )}

        <div className="mt-6 grid gap-4 md:grid-cols-[320px_minmax(0,1fr)] md:gap-6">
          <AccountSidebar />
          <section className="min-w-0">{children}</section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
