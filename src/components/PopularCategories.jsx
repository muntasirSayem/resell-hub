"use client";

import Link from "next/link";
import { Card, Chip } from "@heroui/react";
import { motion } from "framer-motion";

const categories = [
  {
    name: "Electronics",
    description: "Discover pre-loved gadgets and devices.",
    icon: "💻",
    color: "bg-blue-50 dark:bg-blue-950/40",
    iconBg: "bg-blue-100 dark:bg-blue-900/60",
    href: "/categories/electronics",
  },
  {
    name: "Fashion",
    description: "Find stylish clothes and accessories.",
    icon: "👕",
    color: "bg-pink-50 dark:bg-pink-950/40",
    iconBg: "bg-pink-100 dark:bg-pink-900/60",
    href: "/categories/fashion",
  },
  {
    name: "Home & Living",
    description: "Make your space feel like home.",
    icon: "🛋️",
    color: "bg-amber-50 dark:bg-amber-950/40",
    iconBg: "bg-amber-100 dark:bg-amber-900/60",
    href: "/categories/home-living",
  },
  {
    name: "Books",
    description: "Give your favorite books a new reader.",
    icon: "📚",
    color: "bg-purple-50 dark:bg-purple-950/40",
    iconBg: "bg-purple-100 dark:bg-purple-900/60",
    href: "/categories/books",
  },
  {
    name: "Sports",
    description: "Explore sports gear and fitness essentials.",
    icon: "⚽",
    color: "bg-emerald-50 dark:bg-emerald-950/40",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/60",
    href: "/categories/sports",
  },
  {
    name: "Accessories",
    description: "Discover useful everyday accessories.",
    icon: "🎒",
    color: "bg-orange-50 dark:bg-orange-950/40",
    iconBg: "bg-orange-100 dark:bg-orange-900/60",
    href: "/categories/accessories",
  },
];

const PopularCategories = () => {
  return (
    <section className="bg-[#F4F8F5] px-6 py-20 dark:bg-[#111C18] md:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <Chip color="success" variant="flat" className="mb-4 font-semibold">
            Explore Categories
          </Chip>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#29483C] dark:text-emerald-100 sm:text-4xl">
            Find What You
            <span className="text-emerald-600 dark:text-emerald-400">
              {" "}
              Love
            </span>
          </h2>

          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
            Explore different categories and discover great pre-loved products
            that match your needs and lifestyle.
          </p>
        </motion.div>

        {/* Category Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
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
                      <h3 className="text-lg font-bold text-[#29483C] dark:text-emerald-100">
                        {category.name}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                        {category.description}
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
      </div>
    </section>
  );
};

export default PopularCategories;
