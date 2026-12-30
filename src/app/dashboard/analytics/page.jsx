"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getOrders, getProducts } from "@/lib/action";

const AnalyticsPage = () => {
  const { data: session, isPending } = authClient.useSession();

  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [ordersData, productsData] = await Promise.all([
          getOrders(),
          getProducts(),
        ]);

        const role = session.user.role;
        const userId = session.user.id;

        if (role === "admin") {
          setOrders(ordersData);
          setProducts(productsData);
        } else if (role === "seller") {
          setOrders(
            ordersData.filter((order) => order.sellerInfo?.userId === userId),
          );

          setProducts(
            productsData.filter(
              (product) => product.sellerInfo?.userId === userId,
            ),
          );
        }
      } catch (error) {
        console.error("Failed to fetch analytics:", error);
      } finally {
        setLoading(false);
      }
    };

    if (isPending) return;

    if (session?.user?.id && ["admin", "seller"].includes(session.user.role)) {
      setLoading(true);
      fetchAnalytics();
    } else {
      setLoading(false);
    }
  }, [session?.user?.id, session?.user?.role, isPending]);

  const paidOrders = orders.filter(
    (order) => order.paymentStatus === "success",
  );

  const totalRevenue = paidOrders.reduce((total, order) => {
    const product = products.find((item) => item._id === order.productId);

    return total + Number(product?.price || 0);
  }, 0);

  const deliveredOrders = orders.filter(
    (order) => order.orderStatus === "delivered",
  ).length;

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "pending",
  ).length;

  if (isPending || loading) {
    return (
      <p className="p-6 text-gray-600 dark:text-gray-400">
        Loading Analytics...
      </p>
    );
  }

  if (!["admin", "seller"].includes(session?.user?.role)) {
    return <p className="p-6 text-red-500">Unauthorized Access</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {session.user.role === "admin"
            ? "Platform Analytics"
            : "Sales Analytics"}
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Overview of your marketplace performance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Successful Payments
          </p>
          <h3 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {paidOrders.length}
          </h3>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Total Revenue
          </p>
          <h3 className="mt-2 text-3xl font-bold text-emerald-600">
            ৳{totalRevenue.toLocaleString("en-BD")}
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Delivered Orders
          </h3>
          <p className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
            {deliveredOrders}
          </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Pending Orders
          </h3>
          <p className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
            {pendingOrders}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
