"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { motion } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import { getProducts } from "@/lib/action";
import ProductCard from "@/components/ProductCard";

const FeaturedProducts = () => {
  const { data: session, isPending } = authClient.useSession();

  const [products, setProducts] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();

        const featured = data
          .filter((product) => product.status === "available")
          .sort((a, b) => b._id.localeCompare(a._id))
          .slice(0, 4);

        setProducts(featured);
      } catch (error) {
        console.error("Failed to fetch featured products:", error);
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
    <section className="bg-white px-4 py-20 dark:bg-[#111C18] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
            Handpicked For You
          </p>

          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Featured Products
          </h2>

          <p className="mx-auto max-w-2xl text-gray-600 dark:text-gray-400">
            Explore our latest available products and discover great deals from
            our marketplace.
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
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {products.map((product) => (
              <motion.div
                key={product._id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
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
          <div className="rounded-2xl border border-dashed border-gray-300 py-16 text-center dark:border-gray-700">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
              No Products Available
            </h3>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Featured products will appear here.
            </p>
          </div>
        )}

        <div className="mt-12 text-center">
          <Link href="/all-products">
            <Button
              color="success"
              size="lg"
              className="bg-emerald-600 px-8 font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500"
            >
              Explore All Products →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
