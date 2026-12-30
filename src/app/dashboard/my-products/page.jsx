"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getProducts } from "@/lib/action";
import { Button } from "@heroui/react";
import toast from "react-hot-toast";

const MyProductsPage = () => {
  const { data: session } = authClient.useSession();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyProducts = async () => {
    try {
      const data = await getProducts();

      const myProducts = data.filter(
        (product) => product.sellerInfo?.email === session?.user?.email,
      );

      setProducts(myProducts);
    } catch (error) {
      toast.error("Failed to fetch products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session?.user?.email) {
      fetchMyProducts();
    }
  }, [session?.user?.email]);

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

  if (loading) {
    return (
      <p className="p-6 text-gray-600 dark:text-gray-400">
        Loading Products...
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          My Products
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Manage your listed products.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500 dark:border-gray-700 dark:text-gray-400">
              <th className="py-3 pr-4">Product</th>
              <th className="py-3 pr-4">Category</th>
              <th className="py-3 pr-4">Price</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 pr-4">Action</th>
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
                  <td className="py-4 pr-4 capitalize">{product.category}</td>
                  <td className="py-4 pr-4">
                    ৳{Number(product.price).toLocaleString("en-BD")}
                  </td>
                  <td className="py-4 pr-4 capitalize">{product.status}</td>
                  <td className="py-4 pr-4">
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
                  colSpan="5"
                  className="py-6 text-center text-gray-500 dark:text-gray-400"
                >
                  You haven't listed any products yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyProductsPage;
