import type {
  StrapiBlock,
  StrapiCollectionResponse,
  StrapiEntry,
  StrapiMedia,
  StrapiSeo,
} from "./strapi";

/* Components */
export interface ProductSize {
  id: number;
  name: string;
  dimensions: string;
}

export interface ProductColor {
  id: number;
  name: string;
  hex: string;
}

export interface ProductSpecification {
  id: number;
  label: string;
  value: string;
}

/* Entries */
export interface Category extends StrapiEntry {
  name: string;
  slug: string;
  description: string | null;
  order: number | null;
}

export interface ProductCard extends StrapiEntry {
  name: string;
  slug: string;
  summary: string | null;
  images: StrapiMedia[] | null;
  category: Pick<Category, "documentId" | "name" | "slug"> | null;
}

export interface ProductLocalization {
  locale: string;
  slug: string;
}

export interface ProductDetails extends ProductCard {
  description: StrapiBlock[] | null;
  sizes: ProductSize[];
  colors: ProductColor[];
  specifications: ProductSpecification[];
  seo: StrapiSeo | null;
  localizations: ProductLocalization[];
}

/* API responses */
export type CategoriesResponse = StrapiCollectionResponse<Category>;
export type ProductsResponse = StrapiCollectionResponse<ProductCard>;
export type ProductDetailsResponse = StrapiCollectionResponse<ProductDetails>;
