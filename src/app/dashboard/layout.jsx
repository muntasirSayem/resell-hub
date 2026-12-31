"use client";

import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

const DashboardLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen w-full bg-gray-50 dark:bg-[#111C18]">
      <DashboardSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="min-w-0 flex-1">
        <DashboardHeader onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="w-full p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
