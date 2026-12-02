import "server-only"

import { createBaseApi } from "./base-api"

const API_BASE_URL = process.env.API_BASE_URL?.trim().replace(/\/+$/, "")

/**
 * Server-only API transport. The backend origin is intentionally not exposed
 * to browser code.
 */
function createServerApi() {
  if (!API_BASE_URL) {
    throw new Error(
      "[API] API_BASE_URL is not configured in the storefront server environment."
    )
  }

  return createBaseApi(API_BASE_URL)
}

export const serverApi = createServerApi()
