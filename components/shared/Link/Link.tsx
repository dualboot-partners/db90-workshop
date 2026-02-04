"use client";

import i18nConfig from "@/i18nConfig";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

interface LinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
}

const Link = ({ href, children, ...props }: LinkProps) => {
  const pathname = usePathname();

  // Check if URL is external
  const isExternal = href.startsWith("http://") || href.startsWith("https://");

  // Single locale mode or external URL - use href as-is
  if (i18nConfig.singleLocale || isExternal) {
    return (
      <NextLink href={href} {...props}>
        {children}
      </NextLink>
    );
  }

  // Get current locale from pathname
  const getCurrentLocale = () => {
    if (!pathname) return i18nConfig.defaultLocale;

    for (const locale of i18nConfig.locales) {
      if (pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`) {
        return locale;
      }
    }
    return i18nConfig.defaultLocale;
  };

  const currentLocale = getCurrentLocale();

  // Build locale-aware href
  const getLocalizedHref = () => {
    // Handle root path specially
    if (href === "/") {
      if (i18nConfig.prefixDefault) {
        return `/${currentLocale}`;
      } else {
        return currentLocale === i18nConfig.defaultLocale
          ? "/"
          : `/${currentLocale}`;
      }
    }

    if (i18nConfig.prefixDefault) {
      // All locales have prefixes: /en/about, /es/about
      return `/${currentLocale}${href}`;
    } else {
      // Default locale has no prefix: /about, /es/about
      if (currentLocale === i18nConfig.defaultLocale) {
        return href;
      } else {
        return `/${currentLocale}${href}`;
      }
    }
  };

  return (
    <NextLink href={getLocalizedHref()} {...props}>
      {children}
    </NextLink>
  );
};

export default Link;
