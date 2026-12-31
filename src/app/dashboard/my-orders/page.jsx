"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, Chip } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { getOrders, getProducts } from "@/lib/action";

const MyOrdersPage = () => {
  const { data: session, isPending } = authClient.useSession();

  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending) return;

    if (!session?.user?.id) {
      setLoading(false);
      return;
    }

    const fetchMyOrders = async () => {
      try {
        const [ordersData, productsData] = await Promise.all([
          getOrders(),
          getProducts(),
        ]);

        setOrders(
          ordersData.filter(
            (order) => order.buyerInfo?.userId === session.user.id,
          ),
        );
        setProducts(productsData);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyOrders();
  }, [session?.user?.id, isPending]);

  if (isPending || loading) {
    return (
      <p className="w-full p-6 text-gray-600 dark:text-gray-400">
        Loading Orders...
      </p>
    );
  }

  const getProduct = (productId) =>
    products.find((product) => String(product._id) === String(productId));

  const getStatusColor = (status) =>
    status === "success" || status === "delivered"
      ? "success"
      : status === "pending"
        ? "warning"
        : status === "cancelled" || status === "failed"
          ? "danger"
          : "default";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          My Orders
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          View and track all your purchases.
        </p>
      </div>

      <Card className="w-full gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Order History
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {orders.length} {orders.length === 1 ? "order" : "orders"} found
            </p>
          </div>
        </div>

        {orders.length > 0 ? (
          <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {orders.map((order, index) => {
              const product = getProduct(order.productId);

              return (
                <motion.div
                  key={order._id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.07 }}
                  whileHover={{ y: -3 }}
                  className="flex w-full flex-col gap-4 rounded-xl border border-gray-200 p-4 dark:border-gray-800"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Order ID
                      </p>
                      <p className="mt-1 truncate text-sm font-medium text-gray-700 dark:text-gray-300">
                        #{String(order._id).slice(-8)}
                      </p>
                    </div>

                    <Chip
                      size="sm"
                      variant="soft"
                      color={getStatusColor(order.orderStatus)}
                      className="shrink-0 capitalize"
                    >
                      {order.orderStatus || "Unknown"}
                    </Chip>
                  </div>

                  <div>
                    <h4 className="text-base font-semibold text-gray-900 dark:text-white">
                      {product?.title || "Product not found"}
                    </h4>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      Seller: {order.sellerInfo?.name || "Unknown"}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-gray-100 pt-3 dark:border-gray-800">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Price
                      </p>
                      <p className="mt-1 text-lg font-bold text-emerald-600 dark:text-emerald-400">
                        {product
                          ? `৳${Number(product.price).toLocaleString("en-BD")}`
                          : "N/A"}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Payment
                      </p>
                      <Chip
                        size="sm"
                        variant="soft"
                        color={getStatusColor(order.paymentStatus)}
                        className="mt-1 capitalize"
                      >
                        {order.paymentStatus || "Unknown"}
                      </Chip>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="py-12 text-center">
            <p className="text-base font-semibold text-gray-700 dark:text-gray-200">
              No orders yet
            </p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Your purchases will appear here.
            </p>
          </div>
        )}
      </Card>
    </motion.div>
  );
};

export default MyOrdersPage;
