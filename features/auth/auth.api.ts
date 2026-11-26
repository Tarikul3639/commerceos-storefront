"use client"

import { useCallback } from "react"
import { useMutation, useQuery } from "@tanstack/react-query"
import { baseApi } from "@/lib/api/base-api"
import type {
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  RegisterRequest,
  RegisterResponse,
  ResendVerificationEmailRequest,
  ResendVerificationEmailResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
  UserLoginRequest,
  UserLoginResponse,
  VerifyEmailRequest,
  VerifyEmailResponse,
} from "./auth.types"

function useAuthMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>
) {
  const { mutateAsync, isPending, isError, error, isSuccess, data, reset } =
    useMutation({ mutationFn })
  const trigger = useCallback(
    (variables: TVariables) => ({ unwrap: () => mutateAsync(variables) }),
    [mutateAsync]
  )
  return [
    trigger,
    { isLoading: isPending, isError, error, isSuccess, data, reset },
  ] as const
}

const CUSTOMER_AUTH_ENDPOINT = "/auth/customer"

export interface CurrentCustomer {
  id: string
  name: string
  email: string
  phone: string | null
  avatarUrl: string | null
  publicId: string | null
  address: string | null
  isVerified: boolean
  createdAt: string
}

export const customerQueryKeys = {
  me: ["customer", "me"] as const,
}

export function useCurrentCustomerQuery() {
  return useQuery({
    queryKey: customerQueryKeys.me,
    queryFn: async (): Promise<CurrentCustomer | null> => {
      try {
        const response = await baseApi.get<{ data: CurrentCustomer }>(
          `${CUSTOMER_AUTH_ENDPOINT}/me`
        )
        return response.data
      } catch (error) {
        if (
          error instanceof Error &&
          "status" in error &&
          (error as { status?: number }).status === 401
        ) {
          return null
        }
        throw error
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: false,
  })
}

export function useLogoutMutation() {
  return useMutation({
    mutationFn: () => baseApi.post<void>(`${CUSTOMER_AUTH_ENDPOINT}/logout`),
  })
}

export function useLoginMutation() {
  return useAuthMutation<UserLoginResponse, UserLoginRequest>(
    ({ email, password }) =>
      baseApi.post(`${CUSTOMER_AUTH_ENDPOINT}/login`, { email, password })
  )
}

export function useRegisterMutation() {
  return useAuthMutation<RegisterResponse, RegisterRequest>((body) =>
    baseApi.post(`${CUSTOMER_AUTH_ENDPOINT}/register`, body)
  )
}

export function useForgotPasswordMutation() {
  return useAuthMutation<ForgotPasswordResponse, ForgotPasswordRequest>(
    (body) => baseApi.post(`${CUSTOMER_AUTH_ENDPOINT}/forgot-password`, body)
  )
}

export function useResetPasswordMutation() {
  return useAuthMutation<ResetPasswordResponse, ResetPasswordRequest>((body) =>
    baseApi.post(`${CUSTOMER_AUTH_ENDPOINT}/reset-password`, body)
  )
}

export function useVerifyEmailMutation() {
  return useAuthMutation<VerifyEmailResponse, VerifyEmailRequest>((body) =>
    baseApi.post(`${CUSTOMER_AUTH_ENDPOINT}/verify-email`, body)
  )
}

export function useResendVerificationEmailMutation() {
  return useAuthMutation<
    ResendVerificationEmailResponse,
    ResendVerificationEmailRequest
  >((body) =>
    baseApi.post(`${CUSTOMER_AUTH_ENDPOINT}/resend-verification-email`, body)
  )
}
