import TranslationsProvider from "@/components/TranslationsProvider/TranslationsProvider";
import i18nConfig from "@/i18nConfig";
import { initTranslations } from "@/utils/i18n";
import { headers } from "next/headers";

export default async function LocalizedNotFound() {
  const headersList = await headers();
  const locale = headersList.get("x-locale") || i18nConfig.defaultLocale;

  const { resources, t } = await initTranslations(locale);

  return (
    <TranslationsProvider
      locale={locale}
      namespaces={["common"]}
      resources={
        resources as Record<string, Record<string, Record<string, unknown>>>
      }
    >
      <div className="flex min-h-screen items-center justify-center">
        <h1 className="text-3xl font-bold">{t("pageNotFound")}</h1>
      </div>
    </TranslationsProvider>
  );
}
