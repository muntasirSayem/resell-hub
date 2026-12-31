import { Suspense } from "react";
import { getProducts } from "@/lib/action";
import ProductDetails from "@/components/ProductDetails";

const ProductDetailsPage = ({ params }) => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen animate-pulse bg-gray-50 dark:bg-[#111C18]" />
      }
    >
      <ProductDetailsData params={params} />
    </Suspense>
  );
};

const ProductDetailsData = async ({ params }) => {
  const { id } = await params;
  const products = await getProducts();
  const product = products.find((item) => item._id.toString() === id);

  return <ProductDetails product={product} />;
};

export default ProductDetailsPage;
