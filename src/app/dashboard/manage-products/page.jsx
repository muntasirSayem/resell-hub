"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import { getProducts } from "@/lib/action";
import { Button, Card } from "@heroui/react";
import toast from "react-hot-toast";

const ManageProductsPage = () => {
  const { data: session, isPending } = authClient.useSession();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        toast.error("Failed to fetch products.");
      } finally {
        setLoading(false);
      }
    };

    if (isPending) return;

    if (session?.user?.role === "admin") {
      setLoading(true);
      fetchProducts();
    } else {
      setLoading(false);
    }
  }, [session?.user?.role, isPending]);

  const handleUpdateStatus = async (productId, status) => {
    try {
      const res = await fetch(
        `https://resell-hub-server-291c.onrender.com/products/${productId}/status`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        },
      );

      if (!res.ok) throw new Error("Failed to update product status.");

      setProducts((prev) =>
        prev.map((product) =>
          String(product._id) === String(productId)
            ? { ...product, status }
            : product,
        ),
      );

      toast.success("Product status updated.");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    }
  };

  const handleDelete = async (productId) => {
    try {
      const res = await fetch(`https://resell-hub-server-291c.onrender.com/products/${productId}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete product.");

      setProducts((prev) =>
        prev.filter((product) => String(product._id) !== String(productId)),
      );

      toast.success("Product deleted successfully.");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    }
  };

  if (isPending || loading) {
    return (
      <p className="p-6 text-gray-600 dark:text-gray-400">
        Loading Products...
      </p>
    );
  }

  if (session?.user?.role !== "admin") {
    return <p className="p-6 text-red-500">Unauthorized Access</p>;
  }

  return (
    <div className="w-full space-y-6">
      {/* Page Heading */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Manage Products
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Review, manage, and remove marketplace listings.
        </p>
      </div>

      {/* Product Cards */}
      {products.length > 0 ? (
        <div className="grid w-full grid-cols-1 gap-5 xl:grid-cols-2">
          {products.map((product, index) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
            >
              <Card className="w-full border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="break-words font-semibold text-gray-900 dark:text-white">
                      {product.title}
                    </h3>
                    <p className="mt-1 text-sm capitalize text-gray-500 dark:text-gray-400">
                      {product.category} · {product.condition}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      product.status === "available"
                        ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                        : product.status === "rejected"
                          ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400"
                          : "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400"
                    }`}
                  >
                    {product.status || "pending"}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Seller
                    </p>
                    <p className="mt-1 break-words font-medium text-gray-800 dark:text-gray-200">
                      {product.sellerInfo?.name || "Unknown"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Price
                    </p>
                    <p className="mt-1 font-bold text-emerald-600 dark:text-emerald-400">
                      ৳{Number(product.price).toLocaleString("en-BD")}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-gray-100 pt-4 dark:border-gray-800">
                  <Button
                    size="sm"
                    color="success"
                    variant="flat"
                    isDisabled={product.status === "available"}
                    onPress={() => handleUpdateStatus(product._id, "available")}
                  >
                    Approve
                  </Button>

                  <Button
                    size="sm"
                    color="warning"
                    variant="flat"
                    isDisabled={product.status === "rejected"}
                    onPress={() => handleUpdateStatus(product._id, "rejected")}
                  >
                    Reject
                  </Button>

                  <Button
                    size="sm"
                    color="danger"
                    variant="flat"
                    className="font-semibold text-red-600 hover:bg-red-100 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/50 dark:hover:text-red-300"
                    onPress={() => handleDelete(product._id)}
                  >
                    Delete
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <Card className="w-full border border-gray-200 bg-white px-5 py-12 text-center dark:border-gray-800 dark:bg-gray-900">
          <p className="font-medium text-gray-700 dark:text-gray-300">
            No products found.
          </p>
        </Card>
      )}
    </div>
  );
};

export default ManageProductsPage;
