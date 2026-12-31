"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { getOrders, getProducts } from "@/lib/action";

const AnalyticsPage = () => {
  const { data: session, isPending } = authClient.useSession();
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending) return;

    if (
      !session?.user?.id ||
      !["admin", "seller"].includes(session.user.role)
    ) {
      setLoading(false);
      return;
    }

    const fetchAnalytics = async () => {
      try {
        const [ordersData, productsData] = await Promise.all([
          getOrders(),
          getProducts(),
        ]);

        setOrders(
          session.user.role === "admin"
            ? ordersData
            : ordersData.filter(
                (order) => order.sellerInfo?.userId === session.user.id,
              ),
        );

        setProducts(
          session.user.role === "admin"
            ? productsData
            : productsData.filter(
                (product) => product.sellerInfo?.userId === session.user.id,
              ),
        );
      } catch (error) {
        console.error("Failed to fetch analytics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [session?.user?.id, session?.user?.role, isPending]);

  if (isPending || loading) {
    return (
      <p className="w-full p-6 text-gray-600 dark:text-gray-400">
        Loading Analytics...
      </p>
    );
  }

  if (!["admin", "seller"].includes(session?.user?.role)) {
    return <p className="w-full p-6 text-red-500">Unauthorized Access</p>;
  }

  const paidOrders = orders.filter(
    (order) => order.paymentStatus === "success",
  );

  const totalRevenue = paidOrders.reduce((total, order) => {
    const product = products.find((item) => item._id === order.productId);
    return total + Number(product?.price || 0);
  }, 0);

  const stats = [
    { label: "Total Products", value: products.length },
    { label: "Total Orders", value: orders.length },
    { label: "Successful Payments", value: paidOrders.length },
    {
      label: "Total Revenue",
      value: `৳${totalRevenue.toLocaleString("en-BD")}`,
    },
    {
      label: "Delivered Orders",
      value: orders.filter((order) => order.orderStatus === "delivered").length,
    },
    {
      label: "Pending Orders",
      value: orders.filter((order) => order.orderStatus === "pending").length,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full space-y-6 sm:space-y-8"
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {session.user.role === "admin"
            ? "Platform Analytics"
            : "Sales Analytics"}
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Overview of your marketplace performance.
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
            whileHover={{ y: -4 }}
            className="w-full"
          >
            <Card className="w-full rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-6">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {stat.label}
              </p>
              <h3
                className={`mt-3 text-2xl font-bold sm:text-3xl ${stat.label === "Total Revenue" ? "text-emerald-600 dark:text-emerald-400" : "text-gray-900 dark:text-white"}`}
              >
                {stat.value}
              </h3>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default AnalyticsPage;
