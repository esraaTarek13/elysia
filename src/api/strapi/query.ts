export type QueryValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | QueryValue[]
  | { [key: string]: QueryValue };

export type StrapiQuery = Record<string, QueryValue>;

function append(params: URLSearchParams, key: string, value: QueryValue) {
  if (value === undefined || value === null) return;

  if (Array.isArray(value)) {
    value.forEach((item, i) => append(params, `${key}[${i}]`, item));
  } else if (typeof value === "object") {
    Object.entries(value).forEach(([k, v]) =>
      append(params, `${key}[${k}]`, v),
    );
  } else {
    params.append(key, String(value));
  }
}

export function buildQuery(query: StrapiQuery = {}): string {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => append(params, key, value));
  return params.toString();
}
