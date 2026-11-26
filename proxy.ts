import { NextRequest, NextResponse } from "next/server"

const CUSTOMER_ACCESS_TOKEN_COOKIE = "customer_access_token"
const CUSTOMER_REFRESH_TOKEN_COOKIE = "customer_refresh_token"

const PROTECTED_PATHS = ["/account"]
const GUEST_ONLY_PATHS = ["/login", "/register"]

function isPathMatch(pathname: string, paths: string[]) {
  return paths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  )
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  const isAuthenticated = Boolean(
    request.cookies.get(CUSTOMER_ACCESS_TOKEN_COOKIE)?.value ||
      request.cookies.get(CUSTOMER_REFRESH_TOKEN_COOKIE)?.value
  )

  if (isPathMatch(pathname, PROTECTED_PATHS) && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url)
    loginUrl.searchParams.set("callbackUrl", `${pathname}${search}`)

    return NextResponse.redirect(loginUrl)
  }

  if (isPathMatch(pathname, GUEST_ONLY_PATHS) && isAuthenticated) {
    return NextResponse.redirect(new URL("/account", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/account/:path*", "/login", "/register"],
}
