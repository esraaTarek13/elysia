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

export type StrapiSeo = {
  id: number;
  metaTitle: string | null;
  metaDescription: string | null;
  ogImage: StrapiMedia | null;
};

/* Rich text (Blocks) */
export type StrapiTextNode = {
  type: "text";
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  code?: boolean;
};

export type StrapiLinkNode = {
  type: "link";
  url: string;
  children: StrapiTextNode[];
};

export type StrapiInlineNode = StrapiTextNode | StrapiLinkNode;

export type StrapiListItemNode = {
  type: "list-item";
  children: StrapiInlineNode[];
};

export type StrapiListBlock = {
  type: "list";
  format: "ordered" | "unordered";
  children: (StrapiListItemNode | StrapiListBlock)[];
};

export type StrapiBlock =
  | { type: "paragraph"; children: StrapiInlineNode[] }
  | {
      type: "heading";
      level: 1 | 2 | 3 | 4 | 5 | 6;
      children: StrapiInlineNode[];
    }
  | { type: "quote"; children: StrapiInlineNode[] }
  | StrapiListBlock;
