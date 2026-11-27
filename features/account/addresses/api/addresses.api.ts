import { baseApi } from "@/lib/api/base-api"

export type AddressLabel = "HOME" | "WORK" | "OTHER"

export interface CustomerAddress {
  id: string
  label: AddressLabel
  recipientName: string
  phone: string
  addressLine: string
  area: string | null
  districtCity: string
  postalCode: string | null
  country: string
  isDefault: boolean
  createdAt: string
  updatedAt: string
}

export interface CustomerAddressInput {
  label: AddressLabel
  recipientName: string
  phone: string
  addressLine: string
  area: string | null
  districtCity: string
  postalCode: string | null
  country: string
  isDefault: boolean
}

type AddressResponse = { message: string; data: CustomerAddress }

const endpoint = "/auth/customer/addresses"

export function getCustomerAddresses(): Promise<CustomerAddress[]> {
  return baseApi.get<CustomerAddress[]>(endpoint)
}

export async function createCustomerAddress(body: CustomerAddressInput) {
  return baseApi.post<AddressResponse>(endpoint, body)
}

export async function updateCustomerAddress(
  id: string,
  body: CustomerAddressInput
) {
  return baseApi.patch<AddressResponse>(`${endpoint}/${id}`, body)
}

export async function deleteCustomerAddress(id: string) {
  return baseApi.delete<{ message: string; data: { id: string } }>(
    `${endpoint}/${id}`
  )
}

export async function setDefaultCustomerAddress(id: string) {
  return baseApi.patch<AddressResponse>(`${endpoint}/${id}/default`, {})
}
