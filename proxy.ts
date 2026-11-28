import { NextRequest, NextResponse } from "next/server"

const CUSTOMER_ACCESS_TOKEN_COOKIE = "customer_access_token"
const CUSTOMER_REFRESH_TOKEN_COOKIE = "customer_refresh_token"

const PROTECTED_PATHS = ["/account"]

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

  // Do not redirect /login or /register based only on cookie presence.
  // Expired access/refresh cookies can remain in the browser, while the
  // customer /me request correctly identifies the visitor as unauthenticated.
  // Allowing auth routes through ensures the navbar actions open their forms.

  return NextResponse.next()
}

export const config = {
  matcher: ["/account/:path*", "/login", "/register"],
}
