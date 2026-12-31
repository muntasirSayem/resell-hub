"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, Button } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const pathname = usePathname();

  const { data: session } = authClient.useSession();

  const user = session?.user;

  const handleLogout = async () => {
    await authClient.signOut();
    setIsProfileOpen(false);
    setIsOpen(false);
  };

  const navLinks = (
    <>
      <li>
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className={`transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${
            pathname === "/"
              ? "font-semibold text-emerald-600 dark:text-emerald-400"
              : "text-gray-700 dark:text-gray-300"
          }`}
        >
          Home
        </Link>
      </li>

      <li>
        <Link
          href="/all-products"
          onClick={() => setIsOpen(false)}
          className={`transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${
            pathname === "/all-products" || pathname.startsWith("/all-products/")
              ? "font-semibold text-emerald-600 dark:text-emerald-400"
              : "text-gray-700 dark:text-gray-300"
          }`}
        >
          Products
        </Link>
      </li>

      <li>
        <Link
          href="/categories"
          onClick={() => setIsOpen(false)}
          className={`transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${
            pathname === "/categories" || pathname.startsWith("/categories/")
              ? "font-semibold text-emerald-600 dark:text-emerald-400"
              : "text-gray-700 dark:text-gray-300"
          }`}
        >
          Categories
        </Link>
      </li>

      <li>
        <Link
          href="/dashboard"
          onClick={() => setIsOpen(false)}
          className={`transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${
            pathname === "/dashboard" || pathname.startsWith("/dashboard/")
              ? "font-semibold text-emerald-600 dark:text-emerald-400"
              : "text-gray-700 dark:text-gray-300"
          }`}
        >
          Dashboard
        </Link>
      </li>
    </>
  );

  const profileMenu = (
    <div className="absolute right-0 z-50 mt-3 w-44 rounded-lg border border-gray-200 bg-white py-2 text-gray-800 shadow-lg dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200">
      <Link
        href="/my-profile"
        onClick={() => {
          setIsProfileOpen(false);
          setIsOpen(false);
        }}
        className="block px-4 py-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
      >
        Profile
      </Link>

      <div className="px-3 py-2"></div>

      <Button
        variant="light"
        radius="none"
        className="w-full justify-start px-4 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
        onPress={handleLogout}
      >
        Logout
      </Button>
    </div>
  );

  const userAvatar = (
    <Avatar className="h-10 w-10 rounded-full">
      {user?.photo && (
        <Avatar.Image
          src={user.photo}
          alt={user.name || "User"}
          className="rounded-full"
        />
      )}

      <Avatar.Fallback className="rounded-full bg-emerald-100 font-semibold text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
        {user?.name?.charAt(0).toUpperCase() || "U"}
      </Avatar.Fallback>
    </Avatar>
  );

  return (
    <header className="sticky top-0 z-200 border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-2xl font-bold text-emerald-600 dark:text-emerald-400"
        >
          ResellHub
        </Link>
        <ul className="hidden items-center gap-8 md:flex">{navLinks}</ul>
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {session ? (
            <div className="relative">
              <Button
                isIconOnly
                variant="light"
                radius="full"
                aria-label="User profile"
                onPress={() => setIsProfileOpen(!isProfileOpen)}
                className="h-10 w-10 min-w-10 rounded-full p-0"
              >
                {userAvatar}
              </Button>

              {isProfileOpen && profileMenu}
            </div>
          ) : (
            <Link href="/auth/login">
              <Button className="rounded bg-emerald-600 font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600">
                Login / Register
              </Button>
            </Link>
          )}
        </div>
        <Button
          isIconOnly
          variant="light"
          className="text-2xl text-gray-700 dark:text-gray-200 md:hidden"
          aria-label="Toggle menu"
          onPress={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </Button>
      </nav>

      {isOpen && (
        <div className="border-t border-gray-200 bg-white px-6 py-4 dark:border-gray-800 dark:bg-gray-950 md:hidden">
          <ul className="flex flex-col gap-5">{navLinks}</ul>
          <ThemeToggle />

          {session ? (
            <div className="relative mt-5 border-t border-gray-200 pt-4 dark:border-gray-800">
              <Button
                variant="light"
                className="flex w-full justify-start text-gray-800 dark:text-gray-200"
                onPress={() => setIsProfileOpen(!isProfileOpen)}
              >
                {userAvatar}
                <span>{user?.name || "User"}</span>
              </Button>

              {isProfileOpen && (
                <div className="mt-2 rounded-lg border border-gray-200 bg-white py-2 text-gray-800 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200">
                  <Link
                    href="/my-profile"
                    onClick={() => {
                      setIsProfileOpen(false);
                      setIsOpen(false);
                    }}
                    className="block px-4 py-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    Profile
                  </Link>

                  <div className="px-3 py-2"></div>

                  <Button
                    variant="light"
                    radius="none"
                    className="w-full justify-start px-4 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                    onPress={handleLogout}
                  >
                    Logout
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/auth/login">
              <Button
                className="mt-5 w-full rounded bg-emerald-600 font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
                onPress={() => setIsOpen(false)}
              >
                Login / Register
              </Button>
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
