import i18nConfig from "@/i18nConfig";
import { createInstance, i18n, Resource } from "i18next";
import resourcesToBackend from "i18next-resources-to-backend";
import { initReactI18next } from "react-i18next/initReactI18next";

// Create a default instance for client components
const defaultInstance = createInstance();
defaultInstance.use(initReactI18next);
defaultInstance.use(
  resourcesToBackend(
    (language: string) => import(`../locales/${language}/common.json`)
  )
);

// Initialize with default config
defaultInstance.init({
  lng: i18nConfig.defaultLocale,
  fallbackLng: i18nConfig.defaultLocale,
  supportedLngs: i18nConfig.locales,
  preload: i18nConfig.locales,
  interpolation: { escapeValue: false }
});

export default defaultInstance;

export async function initTranslations(
  locale: string,
  i18nInstance?: i18n,
  resources?: Record<string, Resource>
) {
  i18nInstance = i18nInstance || createInstance();

  i18nInstance.use(initReactI18next);

  if (!resources) {
    i18nInstance.use(
      resourcesToBackend(
        (language: string) => import(`../locales/${language}/common.json`)
      )
    );
  }

  await i18nInstance.init({
    lng: locale,
    resources,
    fallbackLng: i18nConfig.defaultLocale,
    supportedLngs: i18nConfig.locales,
    preload: resources ? [] : i18nConfig.locales,
    interpolation: { escapeValue: false }
  });

  return {
    i18n: i18nInstance,
    resources: i18nInstance.services.resourceStore.data,
    t: i18nInstance.t
  };
}

/**
 * Extracts the current locale from a pathname
 * Works with client components using usePathname()
 */
export function getCurrentLocale(pathname: string | null): string {
  if (!pathname) return i18nConfig.defaultLocale;

  for (const locale of i18nConfig.locales) {
    if (pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`) {
      return locale;
    }
  }
  return i18nConfig.defaultLocale;
}
