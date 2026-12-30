"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getOrders, getProducts } from "@/lib/action";

const SellerDashboard = () => {
  const { data: session, isPending } = authClient.useSession();

  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSellerData = async () => {
      try {
        const [ordersData, productsData] = await Promise.all([
          getOrders(),
          getProducts(),
        ]);

        const sellerId = session.user.id;

        const sellerProducts = productsData.filter(
          (product) => product.sellerInfo?.userId === sellerId,
        );

        const sellerOrders = ordersData.filter(
          (order) => order.sellerInfo?.userId === sellerId,
        );

        setProducts(sellerProducts);
        setOrders(sellerOrders);
      } catch (error) {
        console.error("Failed to fetch seller dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (isPending) return;

    if (session?.user?.id && session.user.role === "seller") {
      setLoading(true);
      fetchSellerData();
    } else {
      setLoading(false);
    }
  }, [session?.user?.id, session?.user?.role, isPending]);

  const totalSales = orders.filter(
    (order) => order.paymentStatus === "success",
  ).length;

  const totalRevenue = orders.reduce((total, order) => {
    if (order.paymentStatus !== "success") return total;

    const product = products.find((item) => item._id === order.productId);

    return total + Number(product?.price || 0);
  }, 0);

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "pending",
  ).length;

  const getProduct = (productId) =>
    products.find((product) => product._id === productId);

  if (isPending || loading) {
    return (
      <p className="p-6 text-gray-600 dark:text-gray-400">
        Loading Dashboard...
      </p>
    );
  }

  if (session?.user?.role !== "seller") {
    return <p className="p-6 text-red-500">Unauthorized Access</p>;
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome Back, {session.user.name || "Seller"}!
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Here's an overview of your selling activity.
        </p>
      </div>

      {/* Statistics Cards */}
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
            Total Sales
          </p>
          <h3 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {totalSales}
          </h3>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Total Revenue
          </p>
          <h3 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            ৳{totalRevenue.toLocaleString("en-BD")}
          </h3>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Pending Orders
          </p>
          <h3 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {pendingOrders}
          </h3>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
        <h3 className="mb-5 text-lg font-semibold text-gray-900 dark:text-white">
          Recent Orders
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500 dark:border-gray-700 dark:text-gray-400">
                <th className="py-3 pr-4">Product</th>
                <th className="py-3 pr-4">Buyer</th>
                <th className="py-3 pr-4">Price</th>
                <th className="py-3 pr-4">Status</th>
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
                        {order.buyerInfo?.name || "Unknown"}
                      </td>

                      <td className="py-4 pr-4">
                        {product
                          ? `৳${Number(product.price).toLocaleString("en-BD")}`
                          : "N/A"}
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
                    colSpan="4"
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
    </div>
  );
};

export default SellerDashboard;
