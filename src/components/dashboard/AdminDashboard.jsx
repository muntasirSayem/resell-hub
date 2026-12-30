"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getUsers, getProducts, getOrders } from "@/lib/action";

const AdminDashboard = () => {
  const { data: session, isPending } = authClient.useSession();

  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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

    if (isPending) return;

    if (session?.user?.id && session.user.role === "admin") {
      setLoading(true);
      fetchAdminData();
    } else {
      setLoading(false);
    }
  }, [session?.user?.id, session?.user?.role, isPending]);

  const recentUsers = [...users]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 5);

  if (isPending || loading) {
    return (
      <p className="p-6 text-gray-600 dark:text-gray-400">
        Loading Dashboard...
      </p>
    );
  }

  if (session?.user?.role !== "admin") {
    return <p className="p-6 text-red-500">Unauthorized Access</p>;
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome Back, {session.user.name || "Admin"}!
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Here's an overview of your platform activity.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Total Users
          </p>
          <h3 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {users.length}
          </h3>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Total Products
          </p>
          <h3 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {products.length}
          </h3>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Total Orders
          </p>
          <h3 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {orders.length}
          </h3>
        </div>
      </div>

      {/* Recent Users */}
      <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
        <h3 className="mb-5 text-lg font-semibold text-gray-900 dark:text-white">
          Recent Users
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500 dark:border-gray-700 dark:text-gray-400">
                <th className="py-3 pr-4">Name</th>
                <th className="py-3 pr-4">Email</th>
                <th className="py-3 pr-4">Role</th>
              </tr>
            </thead>

            <tbody className="text-gray-700 dark:text-gray-300">
              {recentUsers.length > 0 ? (
                recentUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b border-gray-100 dark:border-gray-800"
                  >
                    <td className="py-4 pr-4">{user.name}</td>
                    <td className="py-4 pr-4">{user.email}</td>
                    <td className="py-4 pr-4 capitalize">{user.role}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="3"
                    className="py-6 text-center text-gray-500 dark:text-gray-400"
                  >
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
