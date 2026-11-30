export type BannerPlacement =
  | "HOME_TOP"
  | "HOME_MIDDLE"
  | "HOME_BOTTOM"
  | "CATEGORY_TOP"
  | "CATEGORY_MIDDLE"
  | "SHOP_TOP"
  | "SHOP_MIDDLE"
  | "PRODUCT_TOP"
  | "PRODUCT_MIDDLE"
  | "BRAND_TOP"
  | "CART_TOP"
  | "WISHLIST_TOP"
  | "SEARCH_TOP"

export type BannerSlideData = {
  id: string
  mediaType: "IMAGE" | "VIDEO"
  imageUrl: string | null
  mobileImageUrl: string | null
  videoUrl: string | null
  position: BannerPlacement
  link: string | null
  openInNewTab: boolean
  sortOrder: number
}

export type BannerPositionData = {
  position: BannerPlacement
  banners: BannerSlideData[]
}
