import ProductSearch from "./ProductSearch";
import CategoryFilter from "./CategoryFilter";

export default async function ProductToolbar() {
  return (
    <div className="container ">
      <div
        role="search"
        className="flex items-center gap-2 rounded-md border border-line-medium bg-surface px-6 shadow-soft"
      >
        <ProductSearch />

        <span aria-hidden="true" className="h-6 w-px shrink-0 bg-line-medium" />

        <CategoryFilter />
      </div>
    </div>
  );
}
