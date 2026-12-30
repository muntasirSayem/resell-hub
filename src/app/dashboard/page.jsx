"use client";

import { authClient } from "@/lib/auth-client";
import BuyerDashboard from "@/components/dashboard/BuyerDashboard";
import SellerDashboard from "@/components/dashboard/SellerDashboard";
import AdminDashboard from "@/components/dashboard/AdminDashboard";

const DashboardPage = () => {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  if (isPending) {
    return <p className="p-6 text-gray-600">Loading Dashboard...</p>;
  }

  if (!user) {
    return (
      <p className="p-6 text-gray-600">Please login to access Dashboard.</p>
    );
  }

  if (user.role === "buyer") {
    return <BuyerDashboard />;
  }

  if (user.role === "seller") {
    return <SellerDashboard />;
  }

  if (user.role === "admin") {
    return <AdminDashboard />;
  }

  return <p className="p-6 text-red-500">Unauthorized Access</p>;
};

export default DashboardPage;
