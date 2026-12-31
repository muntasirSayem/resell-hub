"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import { getProducts } from "@/lib/action";
import { Button, Card } from "@heroui/react";
import toast from "react-hot-toast";

const MyProductsPage = () => {
  const { data: session, isPending } = authClient.useSession();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending) return;

    if (!session?.user?.email) {
      setLoading(false);
      return;
    }

    const fetchMyProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(
          data.filter(
            (product) => product.sellerInfo?.email === session.user.email,
          ),
        );
      } catch {
        toast.error("Failed to fetch products.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyProducts();
  }, [session?.user?.email, isPending]);

  const handleDelete = async (productId) => {
    try {
      const res = await fetch(`https://resell-hub-server-291c.onrender.com/products/${productId}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete product.");

      setProducts((prev) =>
        prev.filter((product) => product._id !== productId),
      );
      toast.success("Product deleted successfully.");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    }
  };

  if (isPending || loading) {
    return (
      <p className="w-full p-6 text-gray-600 dark:text-gray-400">
        Loading Products...
      </p>
    );
  }

  return (
    <div className="w-full space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          My Products
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage and track your listed products.
        </p>
      </div>

      {products.length > 0 ? (
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="w-full"
            >
              <Card className="w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
                {product.images?.[0] && (
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="h-48 w-full object-cover"
                  />
                )}

                <div className="w-full space-y-4 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="line-clamp-1 text-lg font-semibold text-gray-900 dark:text-white">
                        {product.title}
                      </h3>
                      <p className="mt-1 text-sm capitalize text-gray-500 dark:text-gray-400">
                        {product.category}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium capitalize text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400">
                      {product.status}
                    </span>
                  </div>

                  <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                    ৳{Number(product.price).toLocaleString("en-BD")}
                  </p>

                  <Button
                    size="md"
                    color="danger"
                    variant="flat"
                    className="w-full text-red-600 font-semibold hover:text-red-700"
                    onPress={() => handleDelete(product._id)}
                  >
                    Delete Product
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <Card className="w-full items-center gap-3 rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center shadow-sm dark:border-gray-700 dark:bg-gray-950">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            No Products Listed
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            You haven't listed any products yet.
          </p>
        </Card>
      )}
    </div>
  );
};

export default MyProductsPage;
