"use client";

import i18nInstance from "@/utils/i18n";
import { ReactNode, useEffect } from "react";
import { I18nextProvider } from "react-i18next";

interface TranslationsProviderProps {
  children: ReactNode;
  locale: string;
  namespaces?: string[];
  resources?: Record<string, Record<string, Record<string, unknown>>>;
}

const TranslationsProvider = ({
  children,
  locale,
  namespaces,
  resources
}: TranslationsProviderProps) => {
  useEffect(() => {
    if (locale && i18nInstance.language !== locale) {
      try {
        i18nInstance.changeLanguage(locale);
      } catch (error) {
        console.error("Failed to change language:", error);
      }
    }
  }, [locale]);

  useEffect(() => {
    if (namespaces && resources) {
      for (const namespace of namespaces) {
        for (const [lang, langResources] of Object.entries(resources)) {
          if (langResources && langResources[namespace]) {
            try {
              i18nInstance.addResourceBundle(
                lang,
                namespace,
                langResources[namespace],
                true,
                true
              );
            } catch (error) {
              console.error(
                `Failed to add resource bundle for ${lang}/${namespace}:`,
                error
              );
            }
          }
        }
      }
    }
  }, [namespaces, resources]);

  return <I18nextProvider i18n={i18nInstance}>{children}</I18nextProvider>;
};

export default TranslationsProvider;
