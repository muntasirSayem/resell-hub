"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getOrders, getProducts } from "@/lib/action";

const BuyerDashboard = () => {
  const { data: session, isPending } = authClient.useSession();

  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBuyerData = async () => {
      try {
        const [ordersData, productsData, wishlistRes] = await Promise.all([
          getOrders(),
          getProducts(),
          fetch(`http://localhost:5000/wishlist?userId=${session.user.id}`, {
            cache: "no-store",
          }),
        ]);

        if (!wishlistRes.ok) {
          throw new Error("Failed to fetch wishlist.");
        }

        const wishlistData = await wishlistRes.json();

        const buyerOrders = ordersData.filter(
          (order) => order.buyerInfo?.userId === session.user.id,
        );

        setOrders(buyerOrders);
        setProducts(productsData);
        setWishlistCount(wishlistData.length);
      } catch (error) {
        console.error("Failed to fetch buyer dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (isPending) return;

    if (session?.user?.id && session.user.role === "buyer") {
      setLoading(true);
      fetchBuyerData();
    } else {
      setLoading(false);
    }
  }, [session?.user?.id, session?.user?.role, isPending]);

  const recentPurchases = orders.filter(
    (order) => order.paymentStatus === "success",
  );

  const getProduct = (productId) =>
    products.find((product) => String(product._id) === String(productId));

  if (isPending || loading) {
    return (
      <p className="p-6 text-gray-600 dark:text-gray-400">
        Loading Dashboard...
      </p>
    );
  }

  if (session?.user?.role !== "buyer") {
    return <p className="p-6 text-red-500">Unauthorized Access</p>;
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome Back, {session.user.name || "Buyer"}!
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Here's an overview of your shopping activity.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
            Wishlist Items
          </p>
          <h3 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {wishlistCount}
          </h3>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Recent Purchases
          </p>
          <h3 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {recentPurchases.length}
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
                    colSpan="3"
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

export default BuyerDashboard;
