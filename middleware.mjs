import { i18nRouter } from "next-i18n-router";
import { NextResponse } from "next/server";
import i18nConfig from "./i18nConfig";

export function middleware(request) {
  const pathname = request.nextUrl.pathname;

  // Single locale mode - no locale prefixes needed
  if (i18nConfig.singleLocale) {
    const response = NextResponse.next();
    response.headers.set("x-locale", i18nConfig.defaultLocale);
    response.headers.set("x-pathname", pathname);
    return response;
  }

  const pathnameHasLocale = i18nConfig.locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  // Extract locale from pathname
  let currentLocale = i18nConfig.defaultLocale;
  if (pathnameHasLocale) {
    const segments = pathname.split("/").filter(Boolean);
    currentLocale = segments[0];
  }

  // Handle root path
  if (pathname === "/") {
    if (i18nConfig.prefixDefault) {
      const newUrl = new URL(`/${i18nConfig.defaultLocale}/`, request.url);
      newUrl.search = request.nextUrl.search;
      return NextResponse.redirect(newUrl);
    } else {
      // For non-prefixed default locale, serve content without redirect
      const response = NextResponse.next();
      response.headers.set("x-locale", i18nConfig.defaultLocale);
      response.headers.set("x-pathname", pathname);
      return response;
    }
  }

  // Handle paths without locale prefix
  if (!pathnameHasLocale && pathname !== "/") {
    if (i18nConfig.prefixDefault) {
      // Add default locale prefix
      const newUrl = new URL(
        `/${i18nConfig.defaultLocale}${pathname}`,
        request.url
      );
      newUrl.search = request.nextUrl.search;
      return NextResponse.redirect(newUrl);
    } else {
      // Serve default locale content without prefix
      const response = NextResponse.next();
      response.headers.set("x-locale", i18nConfig.defaultLocale);
      response.headers.set("x-pathname", pathname);
      return response;
    }
  }

  const response = i18nRouter(request, i18nConfig);
  response.headers.set("x-locale", currentLocale);
  response.headers.set("x-pathname", pathname);
  return response;
}

export const config = {
  matcher: "/((?!api|_next/static|_next/image|favicon.ico|assets).*)"
};
