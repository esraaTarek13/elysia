export type StrapiPagination = {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
};

export type StrapiMeta = {
  pagination?: StrapiPagination;
};

export type StrapiCollectionResponse<T> = {
  data: T[];
  meta: StrapiMeta;
};

export type StrapiSingleResponse<T> = {
  data: T;
  meta: StrapiMeta;
};

/** Base fields Strapi v5 adds to every entry. */
export type StrapiEntry = {
  id: number;
  documentId: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  locale?: string | null;
};

/** Uploaded file. Fields that may be missing are nullable. */
export type StrapiMedia = {
  id: number;
  documentId: string;
  url: string;
  name: string;
  mime: string;
  alternativeText: string | null;
  width: number | null;
  height: number | null;
};
