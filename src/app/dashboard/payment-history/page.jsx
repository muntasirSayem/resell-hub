"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import { getPayments, getOrders } from "@/lib/action";

const PaymentHistoryPage = () => {
  const { data: session, isPending } = authClient.useSession();

  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPaymentHistory = async () => {
      try {
        const [paymentsData, ordersData] = await Promise.all([
          getPayments(),
          getOrders(),
        ]);

        const buyerOrderIds = ordersData
          .filter((order) => order.buyerInfo?.userId === session.user.id)
          .map((order) => String(order._id));

        const buyerPayments = paymentsData.filter((payment) =>
          buyerOrderIds.includes(String(payment.orderId)),
        );

        setPayments(buyerPayments);
      } catch (error) {
        console.error("Failed to fetch payment history:", error);
      } finally {
        setLoading(false);
      }
    };

    if (isPending) return;

    if (session?.user?.id) {
      setLoading(true);
      fetchPaymentHistory();
    } else {
      setPayments([]);
      setLoading(false);
    }
  }, [session?.user?.id, isPending]);

  if (isPending || loading) {
    return (
      <p className="p-6 text-gray-600 dark:text-gray-400">
        Loading Payment History...
      </p>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Page Heading */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Payment History
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          View your previous payment transactions.
        </p>
      </div>

      {/* Payment Cards */}
      {payments.length > 0 ? (
        <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2">
          {payments.map((payment, index) => (
            <motion.div
              key={payment._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="w-full rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Payment Transaction
                </h3>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    payment.paymentStatus === "success"
                      ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                      : payment.paymentStatus === "pending"
                        ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400"
                        : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400"
                  }`}
                >
                  {payment.paymentStatus}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Transaction ID
                  </p>
                  <p className="mt-1 break-all font-medium text-gray-800 dark:text-gray-200">
                    {payment.transactionId}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Order ID
                  </p>
                  <p className="mt-1 break-all font-medium text-gray-800 dark:text-gray-200">
                    {payment.orderId}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-800">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Amount Paid
                  </p>
                  <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                    ৳{Number(payment.amount).toLocaleString("en-BD")}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white px-5 py-12 text-center dark:border-gray-800 dark:bg-gray-900">
          <p className="font-medium text-gray-700 dark:text-gray-300">
            No payment history found.
          </p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Your payment transactions will appear here.
          </p>
        </div>
      )}
    </div>
  );
};

export default PaymentHistoryPage;
