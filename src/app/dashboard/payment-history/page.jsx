"use client";

import { useEffect, useState } from "react";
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

        const buyerOrders = ordersData.filter(
          (order) => order.buyerInfo?.userId === session.user.id,
        );

        const buyerOrderIds = buyerOrders.map((order) => order._id);

        const buyerPayments = paymentsData.filter((payment) =>
          buyerOrderIds.includes(payment.orderId),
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
      setLoading(false);
    }
  }, [session?.user?.id, isPending]);

  if (loading) {
    return (
      <p className="p-6 text-gray-600 dark:text-gray-400">
        Loading Payment History...
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Payment History
        </h2>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          View your previous payment transactions.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500 dark:border-gray-700 dark:text-gray-400">
              <th className="py-3 pr-4">Transaction ID</th>
              <th className="py-3 pr-4">Order ID</th>
              <th className="py-3 pr-4">Amount</th>
              <th className="py-3 pr-4">Payment Status</th>
            </tr>
          </thead>

          <tbody className="text-gray-700 dark:text-gray-300">
            {payments.length > 0 ? (
              payments.map((payment) => (
                <tr
                  key={payment._id}
                  className="border-b border-gray-100 dark:border-gray-800"
                >
                  <td className="py-4 pr-4">{payment.transactionId}</td>
                  <td className="py-4 pr-4">{payment.orderId}</td>
                  <td className="py-4 pr-4">
                    ৳{Number(payment.amount).toLocaleString("en-BD")}
                  </td>
                  <td className="py-4 pr-4 capitalize">
                    {payment.paymentStatus}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="py-6 text-center text-gray-500 dark:text-gray-400"
                >
                  No payment history found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentHistoryPage;
