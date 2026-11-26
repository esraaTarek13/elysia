import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ar", "en", "ru", "fr", "es"],
  defaultLocale: "en",
});
