"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@heroui/react";
import Image from "next/image";

const WishlistPage = () => {
  const { data: session, isPending } = authClient.useSession();

  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/wishlist?userId=${session.user.id}`,
          { cache: "no-store" },
        );

        if (!res.ok) {
          throw new Error("Failed to fetch wishlist");
        }

        const data = await res.json();
        setWishlist(data);
      } catch (error) {
        console.error("Failed to fetch wishlist:", error);
      } finally {
        setLoading(false);
      }
    };

    if (isPending) return;

    if (session?.user?.id) {
      setLoading(true);
      fetchWishlist();
    } else {
      setLoading(false);
    }
  }, [session?.user?.id, isPending]);

  const handleRemove = async (productId) => {
    try {
      const res = await fetch(
        `http://localhost:5000/wishlist/${productId}?userId=${session.user.id}`,
        { method: "DELETE" },
      );

      if (!res.ok) {
        throw new Error("Failed to remove wishlist item");
      }

      setWishlist((prev) =>
        prev.filter((item) => item.productId !== productId),
      );
    } catch (error) {
      console.error("Failed to remove wishlist item:", error);
    }
  };

  if (loading) {
    return (
      <p className="p-6 text-gray-600 dark:text-gray-400">
        Loading Wishlist...
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          My Wishlist
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Products you have saved for later.
        </p>
      </div>

      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {wishlist.map((item) => {
            const product = item.productInfo;

            return (
              <div
                key={item._id}
                className="overflow-hidden rounded-xl bg-white shadow-sm dark:bg-gray-900"
              >
                <div className="relative h-48 w-full">
                  <Image
                    src={product.images?.[0] || "/placeholder.png"}
                    alt={product.title}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>

                <div className="space-y-3 p-5">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {product.title}
                  </h3>

                  <p className="text-lg font-bold text-emerald-600">
                    ৳{product.price.toLocaleString("en-BD")}
                  </p>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {product.category} · {product.condition}
                  </p>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Seller: {product.sellerInfo.name}
                  </p>

                  <Button
                    color="danger"
                    variant="flat"
                    className="w-full"
                    onPress={() => handleRemove(item.productId)}
                  >
                    Remove from Wishlist
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl bg-white p-10 text-center shadow-sm dark:bg-gray-900">
          <p className="text-gray-500 dark:text-gray-400">
            Your wishlist is empty.
          </p>
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
