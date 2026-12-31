"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button, Card } from "@heroui/react";
import { motion } from "framer-motion";
import OrderForm from "@/components/OrderForm";

const ProductDetails = ({ product }) => {
  const [selectedImage, setSelectedImage] = useState(
    product?.images?.[0] || "",
  );

  if (!product || product.status !== "available") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 dark:bg-[#111C18]">
        <div className="text-center">
          <h2 className="mb-3 text-2xl font-bold text-gray-900 dark:text-white">
            Product Not Found
          </h2>
          <p className="mb-6 text-gray-600 dark:text-gray-400">
            This product is unavailable or may have been removed.
          </p>
          <Link href="/all-products">
            <Button className="bg-emerald-600 font-semibold text-white">
              Browse Products
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 dark:bg-[#111C18] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/all-products"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
        >
          ← Back to All Products
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid items-start gap-8 lg:grid-cols-2"
        >
          {/* Product Images */}
          <Card className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-950">
            <div className="relative h-80 w-full overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-900 sm:h-[450px]">
              {selectedImage && (
                <Image
                  src={selectedImage}
                  alt={product.title}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              )}
            </div>

            {product.images?.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {product.images.map((image, index) => (
                  <Button
                    key={index}
                    variant="light"
                    onPress={() => setSelectedImage(image)}
                    aria-label={`View image ${index + 1}`}
                    className={`relative h-20 min-w-20 overflow-hidden rounded-lg border-2 p-0 ${
                      selectedImage === image
                        ? "border-emerald-500"
                        : "border-gray-200 dark:border-gray-700"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.title} ${index + 1}`}
                      fill
                      unoptimized
                      sizes="80px"
                      className="object-cover"
                    />
                  </Button>
                ))}
              </div>
            )}
          </Card>

          {/* Product Information */}
          <div className="space-y-6">
            <Card className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold capitalize text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                  {product.category}
                </span>

                <span className="rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold capitalize text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                  {product.condition}
                </span>
              </div>

              <h1 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                {product.title}
              </h1>

              <p className="mb-6 text-3xl font-bold text-emerald-700 dark:text-emerald-400">
                ৳{Number(product.price).toLocaleString("en-BD")}
              </p>

              <div className="border-t border-gray-200 pt-5 dark:border-gray-800">
                <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">
                  Product Description
                </h2>
                <p className="whitespace-pre-line leading-7 text-gray-600 dark:text-gray-400">
                  {product.description}
                </p>
              </div>

              <div className="mt-6 border-t border-gray-200 pt-5 dark:border-gray-800">
                <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                  Seller Information
                </h2>

                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <p>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      Name:
                    </span>{" "}
                    {product.sellerInfo?.name}
                  </p>
                  <p>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      Email:
                    </span>{" "}
                    {product.sellerInfo?.email}
                  </p>
                  <p>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      Phone:
                    </span>{" "}
                    {product.sellerInfo?.phone}
                  </p>
                </div>
              </div>
            </Card>

            <OrderForm product={product} />
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default ProductDetails;
