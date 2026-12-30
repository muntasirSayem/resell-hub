"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getProducts } from "@/lib/action";
import { Button } from "@heroui/react";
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
        `http://localhost:5000/products/${productId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        },
      );

      if (!res.ok) {
        throw new Error("Failed to update product status.");
      }

      setProducts((prev) =>
        prev.map((product) =>
          product._id === productId ? { ...product, status } : product,
        ),
      );

      toast.success("Product status updated.");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    }
  };

  const handleDelete = async (productId) => {
    try {
      const res = await fetch(`http://localhost:5000/products/${productId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete product.");
      }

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
      <p className="p-6 text-gray-600 dark:text-gray-400">
        Loading Products...
      </p>
    );
  }

  if (session?.user?.role !== "admin") {
    return <p className="p-6 text-red-500">Unauthorized Access</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Manage Products
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Review, manage, and remove marketplace listings.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500 dark:border-gray-700 dark:text-gray-400">
              <th className="py-3 pr-4">Product</th>
              <th className="py-3 pr-4">Seller</th>
              <th className="py-3 pr-4">Category</th>
              <th className="py-3 pr-4">Price</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 pr-4">Actions</th>
            </tr>
          </thead>

          <tbody className="text-gray-700 dark:text-gray-300">
            {products.length > 0 ? (
              products.map((product) => (
                <tr
                  key={product._id}
                  className="border-b border-gray-100 dark:border-gray-800"
                >
                  <td className="py-4 pr-4">{product.title}</td>
                  <td className="py-4 pr-4">
                    {product.sellerInfo?.name || "Unknown"}
                  </td>
                  <td className="py-4 pr-4 capitalize">{product.category}</td>
                  <td className="py-4 pr-4">
                    ৳{Number(product.price).toLocaleString("en-BD")}
                  </td>
                  <td className="py-4 pr-4 capitalize">{product.status}</td>
                  <td className="space-x-2 py-4 pr-4">
                    <Button
                      size="sm"
                      color="success"
                      variant="flat"
                      onPress={() =>
                        handleUpdateStatus(product._id, "available")
                      }
                    >
                      Approve
                    </Button>

                    <Button
                      size="sm"
                      color="warning"
                      variant="flat"
                      onPress={() =>
                        handleUpdateStatus(product._id, "rejected")
                      }
                    >
                      Reject
                    </Button>

                    <Button
                      size="sm"
                      color="danger"
                      variant="flat"
                      onPress={() => handleDelete(product._id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="py-6 text-center text-gray-500 dark:text-gray-400"
                >
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageProductsPage;
