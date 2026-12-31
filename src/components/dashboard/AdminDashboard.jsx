"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, Chip } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { getUsers, getProducts, getOrders } from "@/lib/action";

const AdminDashboard = () => {
  const { data: session, isPending } = authClient.useSession();

  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending) return;

    if (!session?.user?.id || session.user.role !== "admin") {
      setLoading(false);
      return;
    }

    const fetchAdminData = async () => {
      try {
        const [usersData, productsData, ordersData] = await Promise.all([
          getUsers(),
          getProducts(),
          getOrders(),
        ]);

        setUsers(usersData);
        setProducts(productsData);
        setOrders(ordersData);
      } catch (error) {
        console.error("Failed to fetch admin dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [session?.user?.id, session?.user?.role, isPending]);

  const recentUsers = [...users]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 5);

  if (isPending || loading) {
    return (
      <p className="w-full p-6 text-gray-600 dark:text-gray-400">
        Loading Dashboard...
      </p>
    );
  }

  if (session?.user?.role !== "admin") {
    return <p className="w-full p-6 text-red-500">Unauthorized Access</p>;
  }

  const stats = [
    { label: "Total Users", value: users.length },
    { label: "Total Products", value: products.length },
    { label: "Total Orders", value: orders.length },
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
          Welcome Back, {session.user.name || "Admin"}!
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Here's an overview of your platform activity.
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

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <Card className="w-full gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Users
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Latest registered users on the platform.
            </p>
          </div>

          {recentUsers.length > 0 ? (
            <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {recentUsers.map((user, index) => (
                <motion.div
                  key={user._id}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="flex min-w-0 items-center gap-3 rounded-xl border border-gray-100 p-4 dark:border-gray-800"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400">
                    {user.name?.charAt(0).toUpperCase() || "U"}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-gray-900 dark:text-white">
                      {user.name || "Unknown"}
                    </p>
                    <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                      {user.email}
                    </p>
                    <Chip
                      size="sm"
                      variant="soft"
                      color={user.role === "admin" ? "success" : "default"}
                      className="mt-2 capitalize"
                    >
                      {user.role || "buyer"}
                    </Chip>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
              No users found.
            </p>
          )}
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default AdminDashboard;
