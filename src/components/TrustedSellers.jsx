"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { getUsers } from "@/lib/action";

const TrustedSellers = () => {
  const [sellers, setSellers] = useState([]);

  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const users = await getUsers();

        const activeSellers = users
          .filter((user) => user.role === "seller" && user.status === "active")
          .slice(0, 4);

        setSellers(activeSellers);
      } catch (error) {
        console.error("Failed to fetch sellers:", error);
      }
    };

    fetchSellers();
  }, []);

  return (
    <section className="bg-[#F4F8F5] px-4 py-20 dark:bg-[#111C18] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
            Meet Our Community
          </p>

          <h2 className="text-3xl font-extrabold text-[#29483C] dark:text-emerald-100 sm:text-4xl">
            Trusted Sellers
          </h2>

          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
            Connect with our active sellers and discover quality pre-loved
            products from our growing community.
          </p>
        </motion.div>

        {sellers.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sellers.map((seller, index) => (
              <motion.div
                key={seller._id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="rounded-2xl border border-gray-100 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="relative mx-auto mb-5 h-24 w-24 overflow-hidden rounded-full border-4 border-emerald-100 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950">
                  {seller.photo?.trim() ? (
                    <Image
                      src={seller.photo.trim()}
                      alt={seller.name || "Seller"}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-emerald-700 dark:text-emerald-300">
                      {seller.name?.charAt(0)?.toUpperCase() || "S"}
                    </div>
                  )}
                </div>

                <h3 className="text-lg font-bold text-[#29483C] dark:text-white">
                  {seller.name}
                </h3>

                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  {seller.location || "Location not provided"}
                </p>

                <span className="mt-4 inline-block rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                  Active Seller
                </span>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-gray-500 dark:text-gray-400">
            No active sellers available yet.
          </p>
        )}
      </div>
    </section>
  );
};

export default TrustedSellers;
