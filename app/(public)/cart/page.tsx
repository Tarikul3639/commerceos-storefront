import { Banner } from "@/features/banner/components/banner"
import { getBannerSlides } from "@/features/banner/api/banner.api"
import { CartPage } from "@/features/cart/components/cart-page"

export default async function Page() {
  const banners = await getBannerSlides("CART_TOP")

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-2 py-4 sm:px-4 sm:py-6 lg:px-6 lg:py-8">
      <Banner slides={banners} className="pb-6" />
      <CartPage />
    </main>
  )
}
