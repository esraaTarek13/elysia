import ProductToolbar from "@/components/pages/store/product-toolbar/ProductToolbar";
import ProductList from "@/components/pages/store/ProductList";
import { StoreHeroContent } from "@/components/pages/store/StoreHeroContent";
import Hero from "@/components/ui/Hero";
import ProductListSkeleton from "@/components/ui/skeleton/ProductListSkeleton";
import { Suspense } from "react";

export default async function StorePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <div className="flex flex-col gap-8 md:gap-12 mb-8 md:mb-12">
      <Hero overlay="uniform">
        <StoreHeroContent />
      </Hero>

      <ProductToolbar />

      <Suspense fallback={<ProductListSkeleton />}>
        <ProductList locale={locale} />
      </Suspense>
    </div>
  );
}
