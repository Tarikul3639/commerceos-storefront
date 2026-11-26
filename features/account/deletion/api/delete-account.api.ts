import { baseApi } from "@/lib/api/base-api"

export function deleteCustomerAccount(password: string) {
  return baseApi.post<void>("/auth/customer/delete-account", {
    password,
    acceptedTerms: true,
  })
}
