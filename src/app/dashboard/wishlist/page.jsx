"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import { Button, Card, Chip } from "@heroui/react";
import Image from "next/image";

const WishlistPage = () => {
  const { data: session, isPending } = authClient.useSession();

  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending) return;

    if (!session?.user?.id) {
      setLoading(false);
      return;
    }

    const fetchWishlist = async () => {
      try {
        const res = await fetch(
          `https://resell-hub-server-291c.onrender.com/wishlist?userId=${session.user.id}`,
          { cache: "no-store" },
        );

        if (!res.ok) throw new Error("Failed to fetch wishlist");

        setWishlist(await res.json());
      } catch (error) {
        console.error("Failed to fetch wishlist:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, [session?.user?.id, isPending]);

  const handleRemove = async (productId) => {
    try {
      const res = await fetch(
        `https://resell-hub-server-291c.onrender.com/wishlist/${productId}?userId=${session.user.id}`,
        { method: "DELETE" },
      );

      if (!res.ok) throw new Error("Failed to remove wishlist item");

      setWishlist((prev) =>
        prev.filter((item) => item.productId !== productId),
      );
    } catch (error) {
      console.error("Failed to remove wishlist item:", error);
    }
  };

  if (isPending || loading) {
    return (
      <p className="w-full p-6 text-gray-600 dark:text-gray-400">
        Loading Wishlist...
      </p>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          My Wishlist
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Products you have saved for later.
        </p>
      </div>

      {wishlist.length > 0 ? (
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {wishlist.map((item, index) => {
            const product = item.productInfo;

            return (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.07 }}
                whileHover={{ y: -4 }}
                className="w-full"
              >
                <Card className="w-full gap-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
                  <div className="relative h-48 w-full">
                    <Image
                      src={product.images?.[0] || "/placeholder.png"}
                      alt={product.title || "Wishlist product"}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>

                  <div className="flex w-full flex-col gap-3 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Chip size="sm" variant="soft" color="default">
                        {product.category}
                      </Chip>
                      <Chip size="sm" variant="soft" color="success">
                        {product.condition}
                      </Chip>
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {product.title}
                    </h3>

                    <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                      ৳{Number(product.price).toLocaleString("en-BD")}
                    </p>

                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Seller: {product.sellerInfo?.name || "Unknown"}
                    </p>

                    <Button
                      color="danger"
                      variant="flat"
                      className="self-center font-semibold text-red-600 transition-colors hover:bg-red-100 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/50 dark:hover:text-red-300"
                      onPress={() => handleRemove(item.productId)}
                    >
                      Remove from Wishlist
                    </Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <Card className="w-full items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 py-14 text-center shadow-sm dark:border-gray-800 dark:bg-gray-950">
          <p className="text-base font-semibold text-gray-700 dark:text-gray-200">
            Your wishlist is empty.
          </p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Saved products will appear here.
          </p>
        </Card>
      )}
    </motion.div>
  );
};

export default WishlistPage;
