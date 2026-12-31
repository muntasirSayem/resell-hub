"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Input, Button } from "@heroui/react";
import { getProducts } from "@/lib/action";
import ProductCard from "@/components/ProductCard";

const AllProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data.filter((product) => product.status === "available"));
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = `${product.title} ${product.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-[#111C18] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
            Explore Our Marketplace
          </p>

          <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
            Find Your Perfect{" "}
            <span className="text-emerald-600 dark:text-emerald-400">Deal</span>
          </h1>

          <p className="mx-auto max-w-2xl text-gray-600 dark:text-gray-400">
            Discover quality second-hand products at affordable prices. Browse,
            compare, and find something you love.
          </p>
        </motion.div>

        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                All Products
              </h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {filteredProducts.length} products found
              </p>
            </div>

            <div className="w-full sm:max-w-sm">
              <Input
                aria-label="Search products"
                placeholder="Search by product name or category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                size="sm"
                variant={selectedCategory === category ? "solid" : "bordered"}
                color={selectedCategory === category ? "success" : "default"}
                onPress={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? "bg-emerald-600 font-semibold text-white dark:bg-emerald-500"
                    : "border-gray-300 text-gray-700 dark:border-gray-700 dark:text-gray-300"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, index) => (
              <div
                key={index}
                className="h-80 animate-pulse rounded-2xl bg-gray-200 dark:bg-gray-800"
              />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filteredProducts.map((product) => (
              <motion.div
                key={product._id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 py-20 text-center dark:border-gray-700">
            <h3 className="mb-2 text-xl font-semibold text-gray-800 dark:text-white">
              No Products Found
            </h3>
            <p className="mb-5 text-gray-500 dark:text-gray-400">
              Try another search term or select a different category.
            </p>
            <Button
              color="success"
              onPress={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="bg-emerald-600 font-semibold text-white dark:bg-emerald-500"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </main>
  );
};

export default AllProductsPage;
