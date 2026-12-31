"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, Chip } from "@heroui/react";
import { motion } from "framer-motion";
import { getProducts } from "@/lib/action";

const categoryDetails = {
  Electronics: {
    description: "Discover pre-loved gadgets and devices.",
    icon: "💻",
    color: "bg-blue-50 dark:bg-blue-950/40",
    iconBg: "bg-blue-100 dark:bg-blue-900/60",
  },
  Fashion: {
    description: "Find stylish clothes and accessories.",
    icon: "👕",
    color: "bg-pink-50 dark:bg-pink-950/40",
    iconBg: "bg-pink-100 dark:bg-pink-900/60",
  },
  "Home & Living": {
    description: "Make your space feel like home.",
    icon: "🛋️",
    color: "bg-amber-50 dark:bg-amber-950/40",
    iconBg: "bg-amber-100 dark:bg-amber-900/60",
  },
  Books: {
    description: "Give your favorite books a new reader.",
    icon: "📚",
    color: "bg-purple-50 dark:bg-purple-950/40",
    iconBg: "bg-purple-100 dark:bg-purple-900/60",
  },
  Sports: {
    description: "Explore sports gear and fitness essentials.",
    icon: "⚽",
    color: "bg-emerald-50 dark:bg-emerald-950/40",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/60",
  },
  Accessories: {
    description: "Discover useful everyday accessories.",
    icon: "🎒",
    color: "bg-orange-50 dark:bg-orange-950/40",
    iconBg: "bg-orange-100 dark:bg-orange-900/60",
  },
};

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const products = await getProducts();

        const categoryCounts = products
          .filter((product) => product.status === "available")
          .reduce((acc, product) => {
            acc[product.category] = (acc[product.category] || 0) + 1;
            return acc;
          }, {});

        const dynamicCategories = Object.entries(categoryCounts)
          .map(([name, count]) => ({
            name,
            count,
            ...(categoryDetails[name] || {
              description: `Explore pre-loved ${name.toLowerCase()} products.`,
              icon: "🛍️",
              color: "bg-gray-50 dark:bg-gray-900/40",
              iconBg: "bg-gray-100 dark:bg-gray-800",
            }),
            href: `/categories/${name
              .toLowerCase()
              .replaceAll("&", "and")
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, "")}`,
          }))
          .sort((a, b) => b.count - a.count);

        setCategories(dynamicCategories);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <main className="min-h-screen bg-[#F4F8F5] px-4 py-20 dark:bg-[#111C18] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <Chip color="success" variant="flat" className="mb-4 font-semibold">
            Explore Categories
          </Chip>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#29483C] dark:text-emerald-100 sm:text-4xl">
            Find What You
            <span className="text-emerald-600 dark:text-emerald-400">
              {" "}
              Love
            </span>
          </h1>

          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
            Explore different categories and discover great pre-loved products
            that match your needs and lifestyle.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, index) => (
              <div
                key={index}
                className="h-36 animate-pulse rounded-2xl bg-gray-200 dark:bg-gray-800"
              />
            ))}
          </div>
        ) : categories.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <Link href={category.href}>
                  <Card
                    shadow="sm"
                    className={`group h-full rounded-2xl border border-transparent ${category.color} p-6 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-lg dark:hover:border-emerald-800`}
                  >
                    <div className="flex items-center gap-5">
                      <div
                        className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${category.iconBg} text-3xl transition-transform duration-300 group-hover:scale-110`}
                      >
                        {category.icon}
                      </div>

                      <div className="flex-1">
                        <h2 className="text-lg font-bold text-[#29483C] dark:text-emerald-100">
                          {category.name}
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                          {category.description}
                        </p>

                        <p className="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          {category.count} Products
                        </p>
                      </div>

                      <span className="text-xl text-emerald-700 transition-transform duration-300 group-hover:translate-x-1 dark:text-emerald-400">
                        →
                      </span>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 py-16 text-center dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">
              No Categories Available
            </h2>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Categories will appear here when products are available.
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default CategoriesPage;
