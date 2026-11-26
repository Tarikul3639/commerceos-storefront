import { Banner } from "@/features/banner/components/banner"
import { getBannerSlides } from "@/features/banner/api/banner.api"
import { CategoryShowcase } from "./category-showcase"
import { getHomeCategories } from "../api/category.api"
import { getHomeFeaturedProducts } from "../api/product.api"
import { getHomeNewArrivals, getHomeBestSellers } from "../api/home.api"
import { FeaturedProducts } from "./featured-products"
import { NewArrivals } from "./new-arrivals"
import { BestSellers } from "./best-sellers"
import { RecentlyViewed } from "./recently-viewed"
import { HomeCTA } from "./home-cta"
import { CommonQuestions } from "@/features/support/components/common-questions"

/**
 * Composes the storefront homepage sections in their intended merchandising order.
 * Homepage data is fetched concurrently and rendered server-side for SEO.
 */
export async function HomePage() {
  const [
    homeTopBanners,
    categories,
    featuredProducts,
    bestSellers,
    promotionalBanners,
    newArrivals,
    homBottomBanners,
  ] = await Promise.all([
    getBannerSlides("HOME_TOP"),
    getHomeCategories(),
    getHomeFeaturedProducts(),
    getHomeBestSellers(),
    getBannerSlides("HOME_MIDDLE"),
    getHomeNewArrivals(),
    getBannerSlides("HOME_BOTTOM"),
  ])

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-2 py-2 sm:px-4 sm:py-4 lg:px-6 lg:py-6">
      <Banner slides={homeTopBanners} />
      <CategoryShowcase categories={categories} />
      <BestSellers products={bestSellers.data} />
      <FeaturedProducts products={featuredProducts.data} />
      <Banner slides={promotionalBanners} />
      <NewArrivals products={newArrivals.data} />
      <RecentlyViewed />
      <Banner slides={homBottomBanners} />
      <HomeCTA />
      <CommonQuestions />
    </main>
  )
}
