import { env } from "@/utils/env";
import { StrapiError } from "./errors";
import { buildQuery, type StrapiQuery } from "./query";

type StrapiFetchOptions = {
  locale?: string;
  query?: StrapiQuery;
  /**
   * Safety-net revalidation in seconds (default: 1 day).
   * Fresh data is expected to come from on-demand revalidation by tag.
   * `false` caches until revalidated by tag.
   */
  revalidate?: number | false;
  tags?: string[];
};

export async function strapiFetch<T>(
  path: string,
  { locale, query, revalidate = 86400, tags }: StrapiFetchOptions = {},
): Promise<T> {
  const search = buildQuery({ ...query, ...(locale ? { locale } : {}) });
  const url = `${env.strapiUrl}/api${path}${search ? `?${search}` : ""}`;

  const headers: Record<string, string> = { Accept: "application/json" };
  if (env.strapiToken) {
    headers.Authorization = `Bearer ${env.strapiToken}`;
  }

  let response: Response;
  try {
    response = await fetch(url, {
      headers,
      next: { revalidate, tags },
      signal: AbortSignal.timeout(10_000),
    });
  } catch (cause) {
    throw new StrapiError("Network error while contacting Strapi", {
      status: 0,
      cause,
    });
  }

  if (!response.ok) {
    throw new StrapiError(`Strapi responded with ${response.status}`, {
      status: response.status,
    });
  }

  return (await response.json()) as T;
}
