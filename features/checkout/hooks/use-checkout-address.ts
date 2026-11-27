"use client"

import { useState } from "react"

import { useCustomerAddressesQuery } from "@/features/account/addresses/hooks/use-customer-addresses"

export function useCheckoutAddress(customerEnabled: boolean) {
  const [addressId, setAddressIdState] = useState("")

  const {
    data: addresses = [],
    isLoading: addressesLoading,
    isError: addressesFailed,
    error: addressesQueryError,
  } = useCustomerAddressesQuery(customerEnabled)

  const selectedAddress = addresses.find((address) => address.id === addressId)
  const activeAddressId =
    selectedAddress?.id ??
    addresses.find((address) => address.isDefault)?.id ??
    addresses[0]?.id ??
    ""

  const setAddressId = (id: string) => setAddressIdState(id)

  return {
    addresses,
    addressesLoading,
    addressesFailed,
    addressesQueryError,
    addressId,
    activeAddressId,
    setAddressId,
  }
}
