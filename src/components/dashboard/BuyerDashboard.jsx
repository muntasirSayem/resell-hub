"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, Chip } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { getOrders, getProducts } from "@/lib/action";

const BuyerDashboard = () => {
  const { data: session, isPending } = authClient.useSession();

  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending) return;

    if (!session?.user?.id || session.user.role !== "buyer") {
      setLoading(false);
      return;
    }

    const fetchBuyerData = async () => {
      try {
        const [ordersData, productsData, wishlistRes] = await Promise.all([
          getOrders(),
          getProducts(),
          fetch(`https://resell-hub-server-291c.onrender.com/wishlist?userId=${session.user.id}`, {
            cache: "no-store",
          }),
        ]);

        if (!wishlistRes.ok) throw new Error("Failed to fetch wishlist.");

        const wishlistData = await wishlistRes.json();

        setOrders(
          ordersData.filter(
            (order) => order.buyerInfo?.userId === session.user.id,
          ),
        );
        setProducts(productsData);
        setWishlistCount(wishlistData.length);
      } catch (error) {
        console.error("Failed to fetch buyer dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBuyerData();
  }, [session?.user?.id, session?.user?.role, isPending]);

  const recentPurchases = orders.filter(
    (order) => order.paymentStatus === "success",
  );

  const getProduct = (productId) =>
    products.find((product) => String(product._id) === String(productId));

  if (isPending || loading) {
    return (
      <p className="w-full p-6 text-gray-600 dark:text-gray-400">
        Loading Dashboard...
      </p>
    );
  }

  if (session?.user?.role !== "buyer") {
    return <p className="w-full p-6 text-red-500">Unauthorized Access</p>;
  }

  const stats = [
    { label: "Total Orders", value: orders.length },
    { label: "Wishlist Items", value: wishlistCount },
    { label: "Recent Purchases", value: recentPurchases.length },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full space-y-8"
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome Back, {session.user.name || "Buyer"}!
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Here's an overview of your shopping activity.
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="w-full"
          >
            <Card className="w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-6">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {stat.label}
              </p>
              <h3 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </h3>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="w-full gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent Orders
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Track your latest purchases and order status.
          </p>
        </div>

        {orders.length > 0 ? (
          <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {orders.map((order, index) => {
              const product = getProduct(order.productId);

              return (
                <motion.div
                  key={order._id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="flex w-full flex-col gap-3 rounded-xl border border-gray-100 p-4 dark:border-gray-800"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {product?.title || "Product not found"}
                    </h4>

                    <Chip
                      size="sm"
                      variant="soft"
                      color={
                        order.orderStatus === "delivered"
                          ? "success"
                          : order.orderStatus === "cancelled"
                            ? "danger"
                            : order.orderStatus === "shipped"
                              ? "warning"
                              : "default"
                      }
                      className="shrink-0 capitalize"
                    >
                      {order.orderStatus}
                    </Chip>
                  </div>

                  <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                    {product
                      ? `৳${Number(product.price).toLocaleString("en-BD")}`
                      : "N/A"}
                  </p>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
            No orders found.
          </p>
        )}
      </Card>
    </motion.div>
  );
};

export default BuyerDashboard;
