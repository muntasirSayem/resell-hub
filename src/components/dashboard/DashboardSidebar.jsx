"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

const DashboardSidebar = ({ isOpen, onClose }) => {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();

  const role = session?.user?.role;

  const buyerMenu = [
    { name: "Overview", href: "/dashboard" },
    { name: "My Orders", href: "/dashboard/my-orders" },
    { name: "Wishlist", href: "/dashboard/wishlist" },
    { name: "Payment History", href: "/dashboard/payment-history" },
    { name: "Profile Settings", href: "/dashboard/profile" },
  ];

  const sellerMenu = [
    { name: "Overview", href: "/dashboard" },
    { name: "Add Product", href: "/dashboard/add-product" },
    { name: "My Products", href: "/dashboard/my-products" },
    { name: "Manage Orders", href: "/dashboard/manage-orders" },
    { name: "Sales Analytics", href: "/dashboard/analytics" },
    { name: "Profile Settings", href: "/dashboard/profile" },
  ];

  const adminMenu = [
    { name: "Overview", href: "/dashboard" },
    { name: "Manage Users", href: "/dashboard/manage-users" },
    { name: "Manage Products", href: "/dashboard/manage-products" },
    { name: "Manage Orders", href: "/dashboard/manage-orders" },
    { name: "Platform Analytics", href: "/dashboard/analytics" },
    { name: "Profile Settings", href: "/dashboard/profile" },
  ];

  const menuItems =
    role === "buyer"
      ? buyerMenu
      : role === "seller"
        ? sellerMenu
        : role === "admin"
          ? adminMenu
          : [];

  return (
    <>
      {isOpen && (
        <Button
          variant="ghost"
          aria-label="Close sidebar"
          onPress={onClose}
          className="absolute inset-0 z-40 h-full w-full rounded-none bg-black/40 p-0 md:hidden"
        />
      )}

      <aside
        className={`z-50 min-h-screen w-72 shrink-0 border-r border-gray-200 bg-white p-5 transition-transform duration-300 dark:border-gray-800 dark:bg-gray-950 md:sticky md:top-0 md:block md:h-screen md:w-64 md:translate-x-0 md:overflow-y-auto ${
          isOpen
            ? "absolute left-0 top-0 translate-x-0"
            : "absolute left-0 top-0 -translate-x-full md:translate-x-0"
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            onClick={onClose}
            className="text-2xl font-bold text-emerald-700 dark:text-emerald-400"
          >
            ResellHub
          </Link>

          <Button
            variant="ghost"
            aria-label="Close sidebar"
            onPress={onClose}
            className="text-xl text-gray-600 md:hidden dark:text-gray-300"
          >
            ×
          </Button>
        </div>

        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
          {role || "Dashboard"}
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`block rounded-lg px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                    : "text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 dark:text-gray-300 dark:hover:bg-emerald-950 dark:hover:text-emerald-400"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default DashboardSidebar;
