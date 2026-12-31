"use client";

import Image from "next/image";
import { Card, Button } from "@heroui/react";
import Link from "next/link";
import { motion } from "framer-motion";

const ProductCard = ({ product }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      <Card className="h-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg dark:border-gray-800 dark:bg-gray-950">
        <div className="relative h-52 w-full overflow-hidden bg-gray-100 dark:bg-gray-900">
          <Image
            src={product.images?.[0] || "/placeholder.png"}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 hover:scale-105"
          />

          <span className="absolute left-3 top-3 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold capitalize text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
            {product.condition}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
            {product.category}
          </p>

          <h3 className="mb-2 line-clamp-1 text-lg font-bold text-gray-900 dark:text-white">
            {product.title}
          </h3>

          <p className="mb-4 line-clamp-2 min-h-10 text-sm text-gray-600 dark:text-gray-400">
            {product.description}
          </p>

          <div className="mt-auto flex items-center justify-between gap-3">
            <p className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
              ৳{Number(product.price).toLocaleString("en-BD")}
            </p>

            <Link href={`/all-products/${product._id}`}>
              <Button
                size="sm"
                color="success"
                className="bg-emerald-600 font-semibold text-white dark:bg-emerald-500"
              >
                View Details
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default ProductCard;
