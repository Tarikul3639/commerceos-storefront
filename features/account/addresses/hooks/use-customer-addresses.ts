import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { getApiErrorMessage } from "@/lib/utils/api-error"

import {
  createCustomerAddress,
  deleteCustomerAddress,
  getCustomerAddresses,
  setDefaultCustomerAddress,
  updateCustomerAddress,
  type CustomerAddressInput,
} from "../api/addresses.api"

export const customerAddressQueryKey = ["customer", "addresses"] as const

export function useCustomerAddressesQuery(enabled = true) {
  return useQuery({
    queryKey: customerAddressQueryKey,
    queryFn: getCustomerAddresses,
    enabled,
  })
}

export function useCustomerAddressMutations() {
  const queryClient = useQueryClient()
  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: customerAddressQueryKey })

  const create = useMutation({
    mutationFn: createCustomerAddress,
    onSuccess: async () => {
      await invalidate()
      toast.success("Address added successfully.")
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "Could not add address.")),
  })
  const update = useMutation({
    mutationFn: ({ id, body }: { id: string; body: CustomerAddressInput }) =>
      updateCustomerAddress(id, body),
    onSuccess: async () => {
      await invalidate()
      toast.success("Address updated successfully.")
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "Could not update address.")),
  })
  const remove = useMutation({
    mutationFn: deleteCustomerAddress,
    onSuccess: async () => {
      await invalidate()
      toast.success("Address removed.")
    },
    onError: (error) =>
      toast.error(getApiErrorMessage(error, "Could not remove address.")),
  })
  const setDefault = useMutation({
    mutationFn: setDefaultCustomerAddress,
    onSuccess: async () => {
      await invalidate()
      toast.success("Default address updated.")
    },
    onError: (error) =>
      toast.error(
        getApiErrorMessage(error, "Could not update default address.")
      ),
  })

  return { create, update, remove, setDefault }
}
