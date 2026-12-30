"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, Button } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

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
          className={`transition-colors hover:text-emerald-600 ${
            pathname === "/"
              ? "font-semibold text-emerald-600"
              : "text-gray-700"
          }`}
        >
          Home
        </Link>
      </li>
      <li>
        <Link
          href="/products"
          onClick={() => setIsOpen(false)}
          className={`transition-colors hover:text-emerald-600 ${
            pathname === "/products" || pathname.startsWith("/products/")
              ? "font-semibold text-emerald-600"
              : "text-gray-700"
          }`}
        >
          Products
        </Link>
      </li>
      <li>
        <Link
          href="/categories"
          onClick={() => setIsOpen(false)}
          className={`transition-colors hover:text-emerald-600 ${
            pathname === "/categories" || pathname.startsWith("/categories/")
              ? "font-semibold text-emerald-600"
              : "text-gray-700"
          }`}
        >
          Categories
        </Link>
      </li>
      <li>
        <Link
          href="/dashboard"
          onClick={() => setIsOpen(false)}
          className={`transition-colors hover:text-emerald-600 ${
            pathname === "/dashboard" || pathname.startsWith("/dashboard/")
              ? "font-semibold text-emerald-600"
              : "text-gray-700"
          }`}
        >
          Dashboard
        </Link>
      </li>
    </>
  );

  const profileMenu = (
    <div className="absolute right-0 z-50 mt-3 w-40 rounded-lg border bg-white py-2 shadow-lg">
      <Link
        href="/profile"
        onClick={() => {
          setIsProfileOpen(false);
          setIsOpen(false);
        }}
        className="block px-4 py-2 hover:bg-gray-100"
      >
        Profile
      </Link>

      <Button
        variant="light"
        radius="none"
        className="w-full justify-start px-4 text-red-500"
        onPress={handleLogout}
      >
        Logout
      </Button>
    </div>
  );

  const userAvatar = (
    <Avatar className="h-10 w-10 rounded-full">
      {user?.image && (
        <Avatar.Image
          src={user.image}
          alt={user.name || "User"}
          className="rounded-full"
        />
      )}
      <Avatar.Fallback className="rounded-full bg-emerald-100 font-semibold text-emerald-700">
        {user?.name?.charAt(0).toUpperCase() || "U"}
      </Avatar.Fallback>
    </Avatar>
  );

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-emerald-600">
          ResellHub
        </Link>

        <ul className="hidden items-center gap-8 md:flex">{navLinks}</ul>

        <div className="hidden items-center gap-3 md:flex">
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
              <Button variant="tertiary" className="rounded">
                Login / Register
              </Button>
            </Link>
          )}
        </div>

        <Button
          isIconOnly
          variant="light"
          className="text-2xl md:hidden"
          aria-label="Toggle menu"
          onPress={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </Button>
      </nav>

      {isOpen && (
        <div className="border-t px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-5">{navLinks}</ul>

          {session ? (
            <div className="relative mt-5 border-t pt-4">
              <Button
                variant="light"
                className="flex w-full justify-start"
                onPress={() => setIsProfileOpen(!isProfileOpen)}
              >
                {userAvatar}
                <span>{user?.name || "User"}</span>
              </Button>

              {isProfileOpen && (
                <div className="mt-2 rounded-lg border bg-white py-2">
                  <Link
                    href="/profile"
                    onClick={() => {
                      setIsProfileOpen(false);
                      setIsOpen(false);
                    }}
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Profile
                  </Link>

                  <Button
                    variant="light"
                    radius="none"
                    className="w-full justify-start px-4 text-red-500"
                    onPress={handleLogout}
                  >
                    Logout
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/auth/login">
              <Button className="mt-5 w-full" onPress={() => setIsOpen(false)}>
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
