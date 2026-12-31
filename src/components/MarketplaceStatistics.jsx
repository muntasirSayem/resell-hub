"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getProducts, getUsers, getOrders } from "@/lib/action";

const MarketplaceStatistics = () => {
  const [stats, setStats] = useState({
    products: 0,
    sellers: 0,
    buyers: 0,
    orders: 0,
  });

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        const [products, users, orders] = await Promise.all([
          getProducts(),
          getUsers(),
          getOrders(),
        ]);

        setStats({
          products: products.length,
          sellers: users.filter((user) => user.role === "seller").length,
          buyers: users.filter((user) => user.role === "buyer").length,
          orders: orders.filter((order) => order.orderStatus === "delivered")
            .length,
        });
      } catch (error) {
        console.error("Failed to fetch marketplace statistics:", error);
      }
    };

    fetchStatistics();
  }, []);

  const statistics = [
    { label: "Total Products", value: stats.products, icon: "🛍️" },
    { label: "Total Sellers", value: stats.sellers, icon: "🏪" },
    { label: "Total Buyers", value: stats.buyers, icon: "👥" },
    { label: "Completed Orders", value: stats.orders, icon: "✅" },
  ];

  return (
    <section className="bg-[#29483C] px-4 py-20 dark:bg-[#111C18] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Our Growing Community
          </p>

          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            Marketplace Statistics
          </h2>

          <p className="mx-auto max-w-2xl text-gray-200 dark:text-gray-400">
            Together, we are building a smarter and more sustainable
            marketplace.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur-sm"
            >
              <span className="text-4xl">{stat.icon}</span>

              <h3 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">
                {stat.value.toLocaleString("en-BD")}
              </h3>

              <p className="mt-2 font-medium text-emerald-100">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketplaceStatistics;
