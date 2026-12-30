"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getOrders, getProducts } from "@/lib/action";

const MyOrdersPage = () => {
  const { data: session, isPending } = authClient.useSession();

  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyOrders = async () => {
      try {
        const [ordersData, productsData] = await Promise.all([
          getOrders(),
          getProducts(),
        ]);

        const buyerOrders = ordersData.filter(
          (order) => order.buyerInfo?.userId === session.user.id,
        );

        setOrders(buyerOrders);
        setProducts(productsData);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };

    if (isPending) return;

    if (session?.user?.id) {
      setLoading(true);
      fetchMyOrders();
    } else {
      setLoading(false);
    }
  }, [session?.user?.id, isPending]);

  const getProduct = (productId) =>
    products.find((product) => product._id === productId);

  if (loading) {
    return (
      <p className="p-6 text-gray-600 dark:text-gray-400">Loading Orders...</p>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          My Orders
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          View and track all your purchases.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500 dark:border-gray-700 dark:text-gray-400">
              <th className="py-3 pr-4">Product</th>
              <th className="py-3 pr-4">Seller</th>
              <th className="py-3 pr-4">Price</th>
              <th className="py-3 pr-4">Payment</th>
              <th className="py-3 pr-4">Order Status</th>
            </tr>
          </thead>

          <tbody className="text-gray-700 dark:text-gray-300">
            {orders.length > 0 ? (
              orders.map((order) => {
                const product = getProduct(order.productId);

                return (
                  <tr
                    key={order._id}
                    className="border-b border-gray-100 dark:border-gray-800"
                  >
                    <td className="py-4 pr-4">
                      {product?.title || "Product not found"}
                    </td>

                    <td className="py-4 pr-4">
                      {order.sellerInfo?.name || "Unknown"}
                    </td>

                    <td className="py-4 pr-4">
                      {product
                        ? `৳${Number(product.price).toLocaleString("en-BD")}`
                        : "N/A"}
                    </td>

                    <td className="py-4 pr-4 capitalize">
                      {order.paymentStatus}
                    </td>

                    <td className="py-4 pr-4 capitalize">
                      {order.orderStatus}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="py-6 text-center text-gray-500 dark:text-gray-400"
                >
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyOrdersPage;
