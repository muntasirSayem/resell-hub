"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { getProducts } from "@/lib/action";
import ProductCard from "@/components/ProductCard";

const CategoryPage = () => {
  const params = useParams();

  const category = decodeURIComponent(params.category).toLowerCase();

  const normalizeCategory = (value) =>
    value
      ?.toLowerCase()
      .replaceAll("&", "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();

        const filteredProducts = data.filter(
          (product) =>
            product.status === "available" &&
            normalizeCategory(product.category) === normalizeCategory(category),
        );

        setProducts(filteredProducts);
      } catch (error) {
        console.error("Failed to fetch category products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  const categoryName = category
    .replaceAll("-", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <main className="min-h-screen bg-[#F4F8F5] px-4 py-16 dark:bg-[#111C18] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
            Explore Category
          </p>

          <h1 className="text-3xl font-extrabold text-[#29483C] dark:text-white sm:text-4xl">
            {categoryName} Products
          </h1>

          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Discover available pre-loved products in {categoryName}.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, index) => (
              <div
                key={index}
                className="h-80 animate-pulse rounded-2xl bg-gray-200 dark:bg-gray-800"
              />
            ))}
          </div>
        ) : products.length > 0 ? (
          <>
            <p className="mb-6 font-medium text-gray-600 dark:text-gray-400">
              {products.length} Products Found
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product, index) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 py-16 text-center dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">
              No Products Found
            </h2>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              No available products in this category right now.
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default CategoryPage;
