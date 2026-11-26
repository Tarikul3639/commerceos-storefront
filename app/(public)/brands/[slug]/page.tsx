import { Banner } from "@/features/banner/components/banner"
import { getBannerSlides } from "@/features/banner/api/banner.api"

export default async function BrandDetailsPage() {
  const banners = await getBannerSlides("BRAND_TOP")

  return (
    <>
      <Banner slides={banners} />
      <main className="container mx-auto flex min-h-[40vh] items-center justify-center px-4 py-16">
        <p className="text-sm text-muted-foreground">
          This page is under development.
        </p>
      </main>
    </>
  )
}
