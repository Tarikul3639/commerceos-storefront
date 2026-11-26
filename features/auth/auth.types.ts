export interface UserLoginRequest {
  email: string
  password: string
  remember: boolean
}
export interface UserLoginResponse {
  message: string
}
export interface RegisterRequest {
  name: string
  email: string
  password: string
}
export interface RegisterResponse {
  message: string
}
export interface ForgotPasswordRequest {
  email: string
}
export interface ForgotPasswordResponse {
  message: string
}
export interface ResetPasswordRequest {
  token: string
  password: string
}
export interface ResetPasswordResponse {
  message: string
}
export interface VerifyEmailRequest {
  token: string
}
export interface VerifyEmailResponse {
  message: string
}
export interface ResendVerificationEmailRequest {
  email: string
}
export interface ResendVerificationEmailResponse {
  status: "EMAIL_SENT" | "ALREADY_VERIFIED" | "NOT_ELIGIBLE"
  message: string
}
