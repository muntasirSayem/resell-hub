"use client";

import { useEffect, useState } from "react";
import { Card, Button, Chip } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { getOrders, getProducts } from "@/lib/action";
import toast from "react-hot-toast";

const ManageOrdersPage = () => {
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

    const fetchOrders = async () => {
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
        setProducts(productsData);
      } catch {
        toast.error("Failed to fetch orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [session?.user?.id, session?.user?.role, isPending]);

  const handleUpdateStatus = async (orderId, orderStatus) => {
    try {
      const res = await fetch(`https://resell-hub-server-291c.onrender.com/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderStatus }),
      });

      if (!res.ok) throw new Error("Failed to update order.");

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
      <p className="w-full p-6 text-gray-600 dark:text-gray-400">
        Loading Orders...
      </p>
    );
  }

  if (!["admin", "seller"].includes(session?.user?.role)) {
    return <p className="w-full p-6 text-red-500">Unauthorized Access</p>;
  }

  return (
    <div className="w-full space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Manage Orders
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          View and update customer orders.
        </p>
      </div>

      {orders.length > 0 ? (
        <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {orders.map((order) => {
            const product = products.find(
              (item) => item._id === order.productId,
            );

            return (
              <Card
                key={order._id}
                className="w-full gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                      ORDER ID
                    </p>
                    <p className="mt-1 break-all text-sm font-semibold text-gray-800 dark:text-gray-200">
                      {order._id}
                    </p>
                  </div>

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

                <div className="space-y-3 rounded-xl bg-gray-50 p-4 dark:bg-gray-900">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Buyer
                    </p>
                    <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                      {order.buyerInfo?.name || "Unknown"}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {order.buyerInfo?.email}
                    </p>
                  </div>

                  <div className="border-t border-gray-200 pt-3 dark:border-gray-700">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Product
                    </p>
                    <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                      {product?.title || "Product not found"}
                    </p>
                    {product && (
                      <p className="mt-1 font-semibold text-emerald-600 dark:text-emerald-400">
                        ৳{Number(product.price).toLocaleString("en-BD")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    color="success"
                    variant="solid"
                    onPress={() => handleUpdateStatus(order._id, "shipped")}
                    isDisabled={["shipped", "delivered", "cancelled"].includes(
                      order.orderStatus,
                    )}
                  >
                    Ship Order
                  </Button>

                  <Button
                    size="sm"
                    color="danger"
                    variant="flat"
                    onPress={() => handleUpdateStatus(order._id, "cancelled")}
                    isDisabled={["delivered", "cancelled"].includes(
                      order.orderStatus,
                    )}
                  >
                    Cancel Order
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="w-full items-center gap-3 rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center shadow-sm dark:border-gray-700 dark:bg-gray-950">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            No Orders Found
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            There are no orders to manage right now.
          </p>
        </Card>
      )}
    </div>
  );
};

export default ManageOrdersPage;
