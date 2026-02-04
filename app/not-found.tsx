import TranslationsProvider from "@/components/TranslationsProvider/TranslationsProvider";
import i18nConfig from "@/i18nConfig";
import { initTranslations } from "@/utils/i18n";
import { headers } from "next/headers";

function getLocaleFromPathname(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];

  if (firstSegment && i18nConfig.locales.includes(firstSegment)) {
    return firstSegment;
  }

  return i18nConfig.defaultLocale;
}

export default async function NotFound() {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") || "";
  const locale = getLocaleFromPathname(pathname);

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
