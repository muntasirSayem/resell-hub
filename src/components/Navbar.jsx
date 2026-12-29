"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = (
    <>
      <li><Link href="/" onClick={() => setIsOpen(false)}>Home</Link></li>
      <li><Link href="/products" onClick={() => setIsOpen(false)}>Products</Link></li>
      <li><Link href="/categories" onClick={() => setIsOpen(false)}>Categories</Link></li>
      <li><Link href="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</Link></li>
    </>
  );

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-emerald-600">
          ResellHub
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks}
        </ul>

        <div className="hidden md:block">
          <Button as={Link} href="/login" color="success">
            Login / Register
          </Button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-5">
            {navLinks}
          </ul>

          <Button
            as={Link}
            href="/login"
            color="success"
            className="mt-5 w-full"
            onPress={() => setIsOpen(false)}
          >
            Login / Register
          </Button>
        </div>
      )}
    </header>
  );
};

export default Navbar;