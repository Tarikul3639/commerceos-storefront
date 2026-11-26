import { Banner } from "@/features/banner/components/banner"
import { getBannerSlides } from "@/features/banner/api/banner.api"
import { WishlistPage } from "@/features/wishlist/components/wishlist-page"

export default async function WishlistRoute() {
  const banners = await getBannerSlides("WISHLIST_TOP")

  return (
    <>
      <Banner slides={banners} />
      <WishlistPage />
    </>
  )
}
