function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export const env = {
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, ""),

  get strapiUrl() {
    return required("STRAPI_URL", process.env.STRAPI_URL).replace(/\/$/, "");
  },
  get strapiToken() {
    return process.env.STRAPI_API_TOKEN || undefined;
  },
};
