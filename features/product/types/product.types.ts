/**
 * Storefront product contracts aligned with the backend store product DTOs.
 */
export type ProductOptionType =
  "COLOR" | "SIZE" | "STORAGE" | "CAPACITY" | "CUSTOM"
export type ProductMediaType = "IMAGE" | "VIDEO"
export interface ProductRelation {
  id: string
  name: string
}
export interface ProductImage {
  id: string
  mediaType: ProductMediaType
  imageUrl: string | null
  publicId: string | null
  videoUrl: string | null
  videoPublicId: string | null
  sortOrder: number
}
export interface ProductOptionValue {
  id: string
  label: string
  colorCode: string | null
}
export interface ProductOption {
  id: string
  name: string
  type: ProductOptionType
  values: ProductOptionValue[]
}
export interface ProductVariantOption {
  id: string
  label: string
  colorCode: string | null
  optionId: string
  optionName: string
  optionType: ProductOptionType
}
export interface ProductVariantBase {
  id: string
  sku: string
  stock: number
  options: ProductVariantOption[]
}
export interface StoreProductVariant extends ProductVariantBase {
  isAvailable: boolean
}
export interface CartVariantDetails extends ProductVariantBase {
  colorName?: string | null
  colorHex?: string | null
  size?: string | null
}
export interface StoreProductDetailResponse {
  id: string
  name: string
  subDescription: string | null
  description: string | null
  sellingPrice: string
  originalPrice: string | null
  discountPercentage: string | null
  stock: number
  category: ProductRelation
  brand: ProductRelation | null
  sizeGuide: Record<string, unknown> | null
  images: ProductImage[]
  options: ProductOption[]
  variants: StoreProductVariant[]
  createdAt: string
  updatedAt: string
}
export interface ProductCardData {
  id: string
  name: string
  sellingPrice: string | number
  originalPrice?: string | number | null
  discountPercentage?: string | number | null
  stock: number
  hasVariants?: boolean
  isAvailable?: boolean
  images: string[]
  createdAt?: string
}
export interface StoreProduct extends ProductCardData {
  subDescription: string | null
  categoryId: string
  brandId: string | null
  createdAt: string
}
export interface StoreProductsResponse {
  data: StoreProduct[]
  total: number
  page: number
  limit: number
  totalPages: number
}
export type ProductSelection = Record<string, string>
export interface ProductSizeGuide {
  id: string
  name: string
  description: string | null
  unit: string
  columns: string[]
  rows: Record<string, string | number>[]
}
