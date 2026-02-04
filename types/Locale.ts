export type Locale = "en" | "es";

export interface ParamsWithLocale {
  params: {
    locale: Locale;
  };
}
