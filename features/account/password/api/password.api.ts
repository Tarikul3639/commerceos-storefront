import { baseApi } from "@/lib/api/base-api"

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

export function changeCustomerPassword(body: ChangePasswordRequest) {
  return baseApi.post<{ message: string }>(
    "/auth/customer/change-password",
    body
  )
}
