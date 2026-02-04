"use client";
import i18nConfig from "@/i18nConfig";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface I18nConfig {
  locales: string[];
  defaultLocale: string;
  prefixDefault?: boolean;
  singleLocale?: boolean;
}

const i18nConfigTyped: I18nConfig = i18nConfig;

const LanguageChanger = () => {
  const router = useRouter();
  const currentPathname = usePathname();
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = (newLocale: string) => {
    if (!currentPathname) return;

    // Get current locale from pathname
    const currentLocale = getCurrentLocale();

    // Construct the new path
    let newPath: string;

    if (currentLocale === newLocale) {
      setIsOpen(false);
      return; // No change needed
    }

    if (i18nConfigTyped.singleLocale) {
      // Single locale mode - redirect to root
      newPath = "/";
    } else {
      if (i18nConfigTyped.prefixDefault) {
        // Both locales have prefixes: /en/about <-> /es/about
        if (currentPathname.startsWith(`/${currentLocale}`)) {
          // Remove current locale prefix and add new one
          const pathWithoutLocale =
            currentPathname.replace(`/${currentLocale}`, "") || "/";
          newPath = `/${newLocale}${pathWithoutLocale}`;
        } else {
          newPath = `/${newLocale}${currentPathname}`;
        }
      } else {
        // Default locale has no prefix: /about <-> /es/about
        if (newLocale === i18nConfigTyped.defaultLocale) {
          // Going to default locale - remove prefix
          if (currentPathname.startsWith(`/${currentLocale}`)) {
            const pathWithoutLocale = currentPathname.replace(
              `/${currentLocale}`,
              ""
            );
            newPath = pathWithoutLocale || "/";
          } else {
            // Path doesn't start with current locale
            newPath = currentPathname;
          }
        } else {
          // Going to non-default locale - add prefix
          if (currentLocale === i18nConfigTyped.defaultLocale) {
            // Current is default (no prefix), add new locale prefix
            newPath = `/${newLocale}${currentPathname}`;
          } else {
            // Current has prefix, replace with new locale prefix
            if (currentPathname.startsWith(`/${currentLocale}`)) {
              newPath = currentPathname.replace(
                `/${currentLocale}`,
                `/${newLocale}`
              );
            } else {
              // Edge case: path doesn't start with current locale
              newPath = `/${newLocale}${currentPathname}`;
            }
          }
        }
      }
    }

    router.push(newPath);
    setIsOpen(false);
  };

  const getCurrentLocale = () => {
    if (!currentPathname) return i18nConfigTyped.defaultLocale;

    for (const locale of i18nConfigTyped.locales) {
      if (
        currentPathname === `/${locale}` ||
        currentPathname.startsWith(`/${locale}/`)
      ) {
        return locale;
      }
    }
    return i18nConfigTyped.defaultLocale;
  };

  const currentLocale = getCurrentLocale();

  // Generate language names dynamically based on i18nConfig locales
  const getLanguageName = (locale: string) => {
    const languageNames: Record<string, string> = {
      en: t("languageEnglish"),
      es: t("languageSpanish"),
      fr: t("languageFrench") || "French",
      de: t("languageGerman") || "German"
    };
    return languageNames[locale] || locale.toUpperCase();
  };

  const currentLanguageName = getLanguageName(currentLocale);

  const languages = i18nConfigTyped.locales.map((locale) => ({
    code: locale,
    name: getLanguageName(locale)
  }));

  return (
    <div className="relative">
      {/* Dropdown Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors duration-200 hover:bg-gray-50 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
        style={{ minWidth: "120px" }}
      >
        <span>{currentLanguageName}</span>
        <ChevronDownIcon
          className={`ml-2 h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />

          {/* Menu */}
          <div className="absolute right-0 z-20 mt-1 w-full rounded-md border border-gray-300 bg-white shadow-lg dark:border-gray-600 dark:bg-gray-800">
            <div className="py-1">
              {languages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => handleChange(language.code)}
                  className={`block w-full px-3 py-2 text-left text-sm transition-colors duration-150 hover:bg-gray-50 dark:hover:bg-gray-700 ${
                    currentLocale === language.code
                      ? "bg-blue-50 font-medium text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                      : "text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {language.name}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageChanger;
