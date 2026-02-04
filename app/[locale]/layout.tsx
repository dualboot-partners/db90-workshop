import Header from "@/components/Header/Header";
import Sidebar from "@/components/Sidebar/Sidebar";
import TranslationsProvider from "@/components/TranslationsProvider/TranslationsProvider";
import { initTranslations } from "@/utils/i18n";
import { Metadata } from "next";
import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params
}: LayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const { t } = await initTranslations(locale ?? "en");

  return {
    title: t("metaTitle"),
    description: t("metaDescription")
  };
}

const Layout = async ({ children, params }: LayoutProps) => {
  const { locale } = await params;
  const { resources } = await initTranslations(locale ?? "en");

  return (
    <TranslationsProvider
      locale={locale}
      namespaces={["common"]}
      resources={
        resources as Record<string, Record<string, Record<string, unknown>>>
      }
    >
      <div className="flex h-screen flex-col bg-gray-50 dark:bg-gray-950">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </div>
    </TranslationsProvider>
  );
};

export default Layout;
