"use client";

import Link from "next/link";
import { Separator } from "@heroui/react";
import { ArrowUpRightFromSquare } from "@gravity-ui/icons";

const Footer = () => {
  return (
    <footer className="bg-[#29483C] text-white dark:bg-gray-950">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand Information */}
        <div>
          <Link href="/" className="text-2xl font-bold text-white">
            ResellHub
          </Link>

          <p className="mt-4 text-sm leading-6 text-gray-300">
            Your trusted marketplace for buying and selling pre-loved products.
            Give items a second life and discover great deals every day.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>

          <ul className="flex flex-col gap-3 text-sm text-gray-300">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className="transition-colors hover:text-white"
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                href="/categories"
                className="transition-colors hover:text-white"
              >
                Categories
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard"
                className="transition-colors hover:text-white"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="transition-colors hover:text-white"
              >
                About Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">
            <Link
              href="/contact"
              className="flex items-center gap-1 hover:underline"
            >
              Contact Us
              <ArrowUpRightFromSquare />
            </Link>
          </h3>

          <ul className="flex flex-col gap-3 text-sm text-gray-300">
            <li>Email: support@resellhub.com</li>
            <li>Phone: +880 1XXX-XXXXXX</li>
            <li>Address: Bangladesh</li>
          </ul>
        </div>

        {/* Social Media Links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>

          <ul className="flex flex-col gap-3 text-sm text-gray-300">
            <li>
              <Link
                href="https://facebook.com"
                target="_blank"
                className="transition-colors hover:text-white"
              >
                Facebook
              </Link>
            </li>

            <li>
              <Link
                href="https://instagram.com"
                target="_blank"
                className="transition-colors hover:text-white"
              >
                Instagram
              </Link>
            </li>

            <li>
              <Link
                href="https://linkedin.com"
                target="_blank"
                className="transition-colors hover:text-white"
              >
                LinkedIn
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <Separator className="bg-white/20" />

        <div className="py-5 text-center text-sm text-gray-300">
          &copy; 2026 ResellHub. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
