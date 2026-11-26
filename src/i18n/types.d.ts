import en from "../../messages/en.json";

declare module "next-intl" {
  interface AppConfig {
    Locale: "ar" | "en" | "ru" | "fr" | "es";
    Messages: typeof en;
  }
}