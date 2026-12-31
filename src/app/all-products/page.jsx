"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import { getProducts } from "@/lib/action";
import ProductCard from "@/components/ProductCard";

const AllProductsPage = () => {
  const { data: session, isPending } = authClient.useSession();

  const [products, setProducts] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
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

  useEffect(() => {
    const fetchWishlist = async () => {
      if (isPending || !session?.user || session.user.role !== "buyer") {
        setWishlistIds([]);
        return;
      }

      try {
        const res = await fetch(
          `https://resell-hub-server-291c.onrender.com/wishlist?userId=${session.user.id}`,
        );

        if (!res.ok) throw new Error("Failed to fetch wishlist");

        const data = await res.json();
        setWishlistIds(data.map((item) => item.productId));
      } catch (error) {
        console.error("Failed to fetch wishlist:", error);
      }
    };

    fetchWishlist();
  }, [session?.user?.id, session?.user?.role, isPending]);

  const handleWishlistChange = (productId, wasWishlisted) => {
    setWishlistIds((prev) =>
      wasWishlisted
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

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

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, index) => (
              <div
                key={index}
                className="h-80 animate-pulse rounded-2xl bg-gray-200 dark:bg-gray-800"
              />
            ))}
          </div>
        ) : products.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {products.map((product) => (
              <motion.div
                key={product._id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard
                  product={product}
                  isWishlisted={wishlistIds.includes(product._id)}
                  onWishlistChange={handleWishlistChange}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 py-20 text-center dark:border-gray-700">
            <h3 className="mb-2 text-xl font-semibold text-gray-800 dark:text-white">
              No Products Available
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              There are currently no products available.
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default AllProductsPage;
