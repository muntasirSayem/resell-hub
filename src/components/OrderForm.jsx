"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Card, Button, Form } from "@heroui/react";
import toast from "react-hot-toast";

const OrderForm = ({ product }) => {
  const { data: session, isPending } = authClient.useSession();
  const [loading, setLoading] = useState(false);

  const user = session?.user;

  const handleOrder = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please login to place an order.");
      return;
    }

    if (user.role !== "buyer") {
      toast.error("Only buyers can place orders.");
      return;
    }

    if (user.id === product.sellerInfo?.userId) {
      toast.error("You cannot order your own product.");
      return;
    }

    setLoading(true);

    try {
      const formData = Object.fromEntries(
        new FormData(e.currentTarget).entries(),
      );

      const orderData = {
        buyerInfo: {
          userId: user.id,
          name: user.name,
          email: user.email,
        },
        sellerInfo: product.sellerInfo,
        productId: formData.productId,
        paymentStatus: "pending",
        orderStatus: "pending",
      };

      const res = await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to place order.");
      }

      toast.success("Order placed successfully!");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-8">
      <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
        Place Your Order
      </h2>

      <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
        Confirm your order to purchase this product.
      </p>

      <div className="mb-6 flex items-center justify-between rounded-xl bg-gray-50 p-4 dark:bg-gray-900">
        <span className="font-medium text-gray-700 dark:text-gray-300">
          Total Amount
        </span>
        <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
          ৳{Number(product.price).toLocaleString("en-BD")}
        </span>
      </div>

      {isPending ? (
        <p className="text-center text-gray-500">Checking account...</p>
      ) : !user ? (
        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
          Please login to place an order.
        </p>
      ) : user.role !== "buyer" ? (
        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
          Only buyers can place orders.
        </p>
      ) : user.id === product.sellerInfo?.userId ? (
        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
          You cannot order your own product.
        </p>
      ) : (
        <Form onSubmit={handleOrder} className="w-full">
          <input type="hidden" name="productId" value={product._id} />

          <Button
            type="submit"
            color="success"
            isDisabled={loading}
            className="w-full bg-emerald-600 font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </Button>
        </Form>
      )}
    </Card>
  );
};

export default OrderForm;
