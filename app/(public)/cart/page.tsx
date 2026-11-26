import { Banner } from "@/features/banner/components/banner"
import { getBannerSlides } from "@/features/banner/api/banner.api"
import { CartPage } from "@/features/cart/components/cart-page"

export default async function Page() {
  const banners = await getBannerSlides("CART_TOP")

  return (
    <>
      <Banner slides={banners} />
      <CartPage />
    </>
  )
}
