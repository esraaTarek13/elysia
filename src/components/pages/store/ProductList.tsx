import { getProducts } from "@/api/store";

export default async function ProductList({ locale }: { locale: string }) {
  const products = await getProducts(locale);
  return <div>ProductList</div>;
}
