import type {
  CategoriesResponse,
  Category,
  ProductCard,
  ProductDetails,
  ProductDetailsResponse,
  ProductsResponse,
} from "@/types/store";
import { strapiFetch } from "./strapi/client";

const MEDIA_FIELDS = [
  "url",
  "name",
  "mime",
  "alternativeText",
  "width",
  "height",
];

const CARD_POPULATE = {
  images: { fields: MEDIA_FIELDS },
  category: { fields: ["name", "slug"] },
};

const PRODUCT_TAGS = ["products", "categories"];

export async function getCategories(locale: string): Promise<Category[]> {
  const response = await strapiFetch<CategoriesResponse>("/categories", {
    locale,
    query: { sort: ["order:asc"] },
    tags: ["categories"],
  });

  return response.data;
}

export async function getProducts(
  locale: string,
  categorySlug?: string,
): Promise<ProductCard[]> {
  const response = await strapiFetch<ProductsResponse>("/products", {
    locale,
    query: {
      populate: CARD_POPULATE,
      filters: categorySlug
        ? { category: { slug: { $eq: categorySlug } } }
        : undefined,
      pagination: { pageSize: 100 },
    },
    tags: PRODUCT_TAGS,
  });

  return response.data;
}

export async function getProductBySlug(
  locale: string,
  slug: string,
): Promise<ProductDetails | null> {
  const response = await strapiFetch<ProductDetailsResponse>("/products", {
    locale,
    query: {
      filters: { slug: { $eq: slug } },
      populate: {
        ...CARD_POPULATE,
        sizes: true,
        colors: true,
        specifications: true,
        seo: { populate: ["ogImage"] },
        localizations: { fields: ["locale", "slug"] },
      },
    },
    tags: PRODUCT_TAGS,
  });

  return response.data[0] ?? null;
}
