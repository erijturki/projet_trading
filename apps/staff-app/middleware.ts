import { initializeApollo } from "@app/lib/apollo-client";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { MeQuery } from "src/query/login";
import urlJoin from "url-join";

const PUBLIC_FILE = /\.(.*)$/;

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/auth/reset-password/")) {
    request.cookies.delete("tkr_auth_token");
  }

  if (
    request.nextUrl.pathname.startsWith("/_next") ||
    request.nextUrl.pathname.includes("/api/") ||
    PUBLIC_FILE.test(request.nextUrl.pathname)
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get("tkr_auth_token")?.value;

  const isAuthRoute = request.nextUrl.pathname.startsWith("/auth");

  if (!token && isAuthRoute) {
    return NextResponse.next();
  }

  const client = initializeApollo(null, token);
  try {
    const { data } = await client.query({ query: MeQuery });
    const language = data?.me?.language;

    const userLocale = language.split("_")[0];

    if (data?.me && isAuthRoute) {
      return NextResponse.redirect(new URL("/app/dashboard", request.url));
    }

    if (request.nextUrl.locale !== userLocale) {
      return NextResponse.redirect(
        new URL(
          `/${userLocale}${request.nextUrl.pathname}${request.nextUrl.search}`,
          request.url
        )
      );
    }

    return NextResponse.next();
  } catch (_error) {
    const response = NextResponse.redirect(
      new URL("/auth/login/", request.url)
    );
    const baseUrl = request.url.replace("http://", "").replace("https://", "");
    const route = baseUrl.slice(baseUrl.indexOf("/"));
    const url = urlJoin(process.env.NEXT_PUBLIC_PUBLIC_URL, route);

    response.cookies.set("tkr_redirect", url, {
      path: "/",
      maxAge: 60 * 5,
    });
    return response;
  }
}

export const config = {
  runtime: "nodejs",
  unstable_allowDynamic: [
    "**/node_modules/**", // use a glob to allow anything in the function-bind 3rd party module
  ],
  matcher: [
    "/tickets/:path*",
    "/my/:path*",
    "/app/:path*",
    "/admin/:path*",
    "/auth/:path*",
  ],
};
