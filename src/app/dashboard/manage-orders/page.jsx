"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getOrders, getProducts } from "@/lib/action";
import { Button } from "@heroui/react";
import toast from "react-hot-toast";

const ManageOrdersPage = () => {
  const { data: session, isPending } = authClient.useSession();

  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const [ordersData, productsData] = await Promise.all([
          getOrders(),
          getProducts(),
        ]);

        const role = session.user.role;
        const userId = session.user.id;

        const filteredOrders =
          role === "admin"
            ? ordersData
            : ordersData.filter((order) => order.sellerInfo?.userId === userId);

        setOrders(filteredOrders);
        setProducts(productsData);
      } catch (error) {
        toast.error("Failed to fetch orders.");
      } finally {
        setLoading(false);
      }
    };

    if (isPending) return;

    if (session?.user?.id && ["admin", "seller"].includes(session.user.role)) {
      setLoading(true);
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [session?.user?.id, session?.user?.role, isPending]);

  const getProduct = (productId) =>
    products.find((product) => product._id === productId);

  const handleUpdateStatus = async (orderId, orderStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/orders/${orderId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ orderStatus }),
      });

      if (!res.ok) {
        throw new Error("Failed to update order.");
      }

      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? { ...order, orderStatus } : order,
        ),
      );

      toast.success("Order status updated.");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    }
  };

  if (isPending || loading) {
    return (
      <p className="p-6 text-gray-600 dark:text-gray-400">Loading Orders...</p>
    );
  }

  if (!["admin", "seller"].includes(session?.user?.role)) {
    return <p className="p-6 text-red-500">Unauthorized Access</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Manage Orders
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          View and update customer orders.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500 dark:border-gray-700 dark:text-gray-400">
              <th className="py-3 pr-4">Order ID</th>
              <th className="py-3 pr-4">Buyer</th>
              <th className="py-3 pr-4">Product</th>
              <th className="py-3 pr-4">Order Status</th>
              <th className="py-3 pr-4">Actions</th>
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
                    <td className="py-4 pr-4">{order._id}</td>

                    <td className="py-4 pr-4">
                      {order.buyerInfo?.name || "Unknown"}
                    </td>

                    <td className="py-4 pr-4">
                      {product?.title || "Product not found"}
                    </td>

                    <td className="py-4 pr-4 capitalize">
                      {order.orderStatus}
                    </td>

                    <td className="space-x-2 py-4 pr-4">
                      <Button
                        size="sm"
                        color="success"
                        variant="flat"
                        onPress={() => handleUpdateStatus(order._id, "shipped")}
                        isDisabled={
                          order.orderStatus === "shipped" ||
                          order.orderStatus === "delivered" ||
                          order.orderStatus === "cancelled"
                        }
                      >
                        Ship
                      </Button>

                      <Button
                        size="sm"
                        color="danger"
                        variant="flat"
                        onPress={() =>
                          handleUpdateStatus(order._id, "cancelled")
                        }
                        isDisabled={
                          order.orderStatus === "delivered" ||
                          order.orderStatus === "cancelled"
                        }
                      >
                        Cancel
                      </Button>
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

export default ManageOrdersPage;
