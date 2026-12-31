"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button, Card, Chip } from "@heroui/react";
import { motion } from "framer-motion";
import { getProducts, getUsers } from "@/lib/action";

const HeroSection = () => {
  const [stats, setStats] = useState({
    products: 0,
    sellers: 0,
    buyers: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [products, users] = await Promise.all([
          getProducts(),
          getUsers(),
        ]);

        setStats({
          products: products.length,
          sellers: users.filter((user) => user.role === "seller").length,
          buyers: users.filter((user) => user.role === "buyer").length,
        });
      } catch (error) {
        console.error("Failed to fetch hero statistics:", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <section className="overflow-hidden bg-[#F4F8F5] dark:bg-[#111C18]">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Chip color="success" variant="flat" className="mb-6 font-semibold">
            ♻️ A Smarter Way to Shop Sustainably
          </Chip>

          <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-[#29483C] dark:text-emerald-100 sm:text-5xl lg:text-6xl">
            Find Great Deals.
            <br />
            <span className="text-emerald-600 dark:text-emerald-400">
              Give Items
            </span>
            <br />A New Life.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-gray-600 dark:text-gray-300 sm:text-lg">
            Buy quality pre-loved products at affordable prices or sell the
            things you no longer need. Make every purchase meaningful with
            ResellHub.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/all-products">
              <Button
                color="success"
                size="lg"
                className="bg-[#29483C] px-7 font-semibold text-white dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                Explore Products →
              </Button>
            </Link>

            <Link href="/auth/register">
              <Button
                color="success"
                variant="bordered"
                size="lg"
                className="border-[#29483C] px-7 font-semibold text-[#29483C] dark:border-emerald-400 dark:text-emerald-300"
              >
                Start Selling
              </Button>
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F4F8F5] bg-emerald-200 dark:border-[#111C18]">
                🧑
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F4F8F5] bg-yellow-200 dark:border-[#111C18]">
                👩
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F4F8F5] bg-blue-200 dark:border-[#111C18]">
                👨
              </div>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-300">
              Join a community that shops smarter.
            </p>
          </div>

          {/* Dynamic Marketplace Statistics */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-gray-200 pt-7 dark:border-gray-700">
            {[
              { label: "Products", value: stats.products },
              { label: "Sellers", value: stats.sellers },
              { label: "Buyers", value: stats.buyers },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400 sm:text-3xl">
                  {stat.value.toLocaleString("en-BD")}+
                </p>
                <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex min-h-[420px] items-center justify-center"
        >
          <div className="absolute h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl dark:bg-emerald-700/20" />
          <div className="absolute right-0 bottom-0 h-52 w-52 rounded-full bg-yellow-200/60 blur-3xl dark:bg-yellow-700/10" />

          <Card
            shadow="lg"
            className="relative w-full max-w-md overflow-visible rounded-[2rem] border border-emerald-100 bg-white p-8 dark:border-emerald-900 dark:bg-[#1C2B24]"
          >
            <div className="absolute -top-7 -right-5 flex h-20 w-20 rotate-12 items-center justify-center rounded-2xl bg-emerald-600 text-4xl shadow-lg">
              ♻️
            </div>

            <Chip color="success" variant="flat" className="mb-6">
              Sustainable Marketplace
            </Chip>

            <h2 className="text-3xl leading-tight font-extrabold text-[#29483C] dark:text-emerald-100">
              Give Your Items
              <br />
              <span className="text-emerald-600 dark:text-emerald-400">
                A Second Chance.
              </span>
            </h2>

            <p className="mt-4 leading-7 text-gray-500 dark:text-gray-300">
              Discover pre-loved treasures, find great value, and make
              sustainable choices every day.
            </p>

            <div className="my-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-emerald-50 p-5 dark:bg-emerald-950/50">
                <span className="text-3xl">🛍️</span>
                <h3 className="mt-3 font-bold text-[#29483C] dark:text-emerald-100">
                  Buy Smart
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-300">
                  Find quality products for less.
                </p>
              </div>

              <div className="rounded-2xl bg-amber-50 p-5 dark:bg-amber-950/40">
                <span className="text-3xl">🤝</span>
                <h3 className="mt-3 font-bold text-[#29483C] dark:text-amber-100">
                  Sell Easy
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-300">
                  Give unused items a new home.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-[#29483C] p-4 text-white dark:bg-emerald-900">
              <span className="text-2xl">🌱</span>
              <p className="text-sm font-medium">
                Better choices today, a greener tomorrow.
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
