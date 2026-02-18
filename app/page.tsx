import { redirect } from "next/navigation";
import i18nConfig from "@/i18nConfig";

const RootPage = () => {
  redirect(`/${i18nConfig.defaultLocale}/`);
};

export default RootPage;
