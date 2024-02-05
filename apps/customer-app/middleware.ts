import { NextResponse } from "next/server";

// const PUBLIC_FILE = /\.(.*)$/;

export async function middleware() {
  return NextResponse.next();
}
// export async function middleware1(request: NextRequest) {
//   return NextResponse.next();

//   if (
//     request.nextUrl.pathname.startsWith("/_next") ||
//     request.nextUrl.pathname.includes("/api/") ||
//     PUBLIC_FILE.test(request.nextUrl.pathname)
//   ) {
//     return NextResponse.next();
//   }

//   const token = request.cookies.get("tkr_auth_token")?.value;
//   const isAuthRoute = request.nextUrl.pathname.startsWith("/auth");
//   if (!token && isAuthRoute) {
//     return NextResponse.next();
//   }

//   const client = initializeApollo(null, token);
//   try {
//     const userLocale = language.split("_")[0];

//     if (true) {
//       return NextResponse.redirect(new URL("/dashboard", request.url));
//     }

//     if (request.nextUrl.locale !== userLocale) {
//       return NextResponse.redirect(
//         new URL(
//           `/${userLocale}${request.nextUrl.pathname}${request.nextUrl.search}`,
//           request.url
//         )
//       );
//     }

//     return NextResponse.next();
//   } catch (_error) {
//     const response = NextResponse.redirect(
//       new URL("/auth/login/", request.url)
//     );
//     const baseUrl = request.url.replace("http://", "").replace("https://", "");
//     const route = baseUrl.slice(baseUrl.indexOf("/"));
//     const url = urlJoin(process.env.NEXT_PUBLIC_PUBLIC_URL, route);
//     response.cookies.set("tkr_redirect", url, {
//       path: "/",
//       maxAge: 60 * 5,
//     });
//     return response;
//   }
// }
export const config = {
  runtime: "nodejs",
  unstable_allowDynamic: [
    "**/node_modules/lodash/**", // use a glob to allow anything in the function-bind 3rd party module
  ],
  matcher: ["/tickets/:path*", "/my/:path*", "/dashboard", "/auth/:path*"],
};
