import { RecentlyViewedTracker } from "@/features/product/components/recently-viewed/recently-viewed-tracker"
import { ProductDetailsPage } from "@/features/product/components/product-details/product-details-page"
import { Banner } from "@/features/banner/components/banner"
import { getBannerSlides } from "@/features/banner/api/banner.api"

export default async function ProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ sku?: string }>
}) {
  const [{ id }, query, banners, middleBanners] = await Promise.all([
    params,
    searchParams,
    getBannerSlides("PRODUCT_TOP"),
    getBannerSlides("PRODUCT_MIDDLE"),
  ])

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-2 sm:px-4 lg:px-6">
      <Banner slides={banners} className="pt-4 sm:pt-6" />
      <RecentlyViewedTracker productId={id} />
      <ProductDetailsPage
        key={`${id}:${query.sku ?? ""}`}
        productId={id}
        initialSku={query.sku ?? null}
        middleBanners={middleBanners}
      />
    </main>
  )
}
