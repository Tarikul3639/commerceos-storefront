import { baseApi } from "@/lib/api/base-api"
import type { CurrentCustomer } from "@/features/auth/auth.api"

export interface UpdateCustomerProfileRequest {
  name: string
  phone: string | null
  avatarUrl: string | null
  publicId: string | null
}

export interface CloudinarySignatureResponse {
  timestamp: number
  signature: string
  folder: string
  cloudName: string
  apiKey: string
}

export interface CloudinaryUploadResponse {
  secure_url: string
  public_id: string
  original_filename: string
  resource_type: string
  format: string
  width?: number
  height?: number
}

export async function updateCustomerProfile(
  body: UpdateCustomerProfileRequest
): Promise<{ message: string; data: CurrentCustomer }> {
  return baseApi.patch("/auth/customer/profile", body)
}

export async function getCustomerCloudinarySignature(): Promise<CloudinarySignatureResponse> {
  return baseApi.get("/auth/customer/upload-signature")
}

export async function uploadCustomerAvatar(
  file: File,
  onProgress?: (progress: number) => void
): Promise<CloudinaryUploadResponse> {
  const signature = await getCustomerCloudinarySignature()
  const formData = new FormData()

  formData.append("file", file)
  formData.append("api_key", signature.apiKey)
  formData.append("timestamp", String(signature.timestamp))
  formData.append("signature", signature.signature)
  formData.append("folder", signature.folder)

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()

    xhr.open(
      "POST",
      `https://api.cloudinary.com/v1_1/${signature.cloudName}/auto/upload`
    )

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress?.(Math.round((event.loaded / event.total) * 100))
      }
    }

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          resolve(JSON.parse(xhr.responseText) as CloudinaryUploadResponse)
        } catch {
          reject(new Error("Invalid Cloudinary response"))
        }
        return
      }

      reject(new Error("Cloudinary upload failed"))
    }

    xhr.onerror = () => reject(new Error("Network error during upload"))
    xhr.onabort = () => reject(new Error("Upload cancelled"))
    xhr.send(formData)
  })
}
