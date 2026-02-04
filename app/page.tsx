import { Button } from "@/components/shared";
import Divider from "@/components/shared/Divider/Divider";
import TranslationsProvider from "@/components/TranslationsProvider/TranslationsProvider";
import i18nConfig from "@/i18nConfig";
import externalRoutes from "@/routes/externalRoutes";
import { initTranslations } from "@/utils/i18n";
import Head from "next/head";
import Image from "next/image";
import { redirect } from "next/navigation";

const techItems = [
  {
    title: "Nextjs",
    url: externalRoutes.nextJsPage()
  },
  { title: "Tailwind CSS", url: externalRoutes.tailwindPage() },
  {
    title: "Conventional Commits",
    url: externalRoutes.conventionalCommitsPage()
  }
];

export default async function RootPage() {
  // If not in single locale mode, redirect to locale-specific page
  if (!i18nConfig.singleLocale) {
    if (i18nConfig.prefixDefault) {
      redirect(`/${i18nConfig.defaultLocale}/`);
    } else {
      // This should be handled by middleware, but fallback redirect
      redirect(`/${i18nConfig.defaultLocale}/`);
    }
  }

  // Single locale mode - render content directly
  const { resources, t } = await initTranslations(i18nConfig.defaultLocale);

  return (
    <>
      <Head>
        <title>{t("appTitle")}</title>
        <link rel="icon" href="/assets/images/favicon.png" />
      </Head>

      <TranslationsProvider
        locale={i18nConfig.defaultLocale}
        namespaces={["common"]}
        resources={
          resources as Record<string, Record<string, Record<string, unknown>>>
        }
      >
        <div className="m-auto flex w-3/4 flex-col p-4">
          <h1>{t("welcome")}</h1>

          <p>{t("pageIntro")}</p>

          <Button
            href={externalRoutes.seedGithubRepository()}
            variant="primary"
            label={t("checkRepository")}
            target="_blank"
          />

          <Button
            href={externalRoutes.cliGithubRepository()}
            label={t("checkCli")}
            target="_blank"
          />

          <br />

          <Divider />

          <h3>{t("technologiesUsed")}</h3>

          <ul className="m-0 list-disc p-0">
            {techItems.map((item) => (
              <li key={item.title}>
                <p>
                  <span className="mr-2">{item.title}&nbsp;&nbsp;👉</span>
                  <Button
                    label={t("docs")}
                    href={item.url}
                    target="_blank"
                    variant="link"
                  />
                </p>
              </li>
            ))}
          </ul>

          <br />

          <Divider />

          <Image
            src="/assets/images/logo.png"
            alt={t("logoAlt")}
            width={197}
            height={56}
            className="sm:hidden"
          />
        </div>
      </TranslationsProvider>
    </>
  );
}
