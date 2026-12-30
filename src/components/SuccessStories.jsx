"use client";

import { Card, Chip } from "@heroui/react";
import { motion } from "framer-motion";

const successStories = [
  {
    name: "Sarah Ahmed",
    role: "Happy Buyer",
    initials: "SA",
    color:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300",
    rating: "★★★★★",
    review:
      "I found exactly what I was looking for at a much better price. The whole experience was smooth, and I love the idea of giving products a second life.",
  },
  {
    name: "Tanvir Hasan",
    role: "Trusted Seller",
    initials: "TH",
    color:
      "bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300",
    rating: "★★★★★",
    review:
      "ResellHub made it easy to find new owners for things I no longer needed. Selling was simple, and connecting with buyers was a great experience.",
  },
  {
    name: "Nusrat Jahan",
    role: "Happy Buyer",
    initials: "NJ",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300",
    rating: "★★★★★",
    review:
      "Shopping on ResellHub feels different. I can discover useful pre-loved products, save money, and make more sustainable choices at the same time.",
  },
];

const SuccessStories = () => {
  return (
    <section className="bg-white px-6 py-20 dark:bg-[#111C18] md:py-24">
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
            Our Community
          </Chip>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#29483C] dark:text-emerald-100 sm:text-4xl">
            Stories That Make Us
            <span className="text-emerald-600 dark:text-emerald-400">
              {" "}
              Smile
            </span>
          </h2>

          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
            Real experiences from people who are making smarter shopping choices
            and giving pre-loved products a new home.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {successStories.map((story, index) => (
            <motion.div
              key={story.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Card className="h-full rounded-2xl border border-gray-100 bg-[#F9FBF9] shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg dark:border-gray-700 dark:bg-[#1C2B24]">
                <div className="flex flex-col p-7">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-xl tracking-wider text-amber-400">
                      {story.rating}
                    </span>

                    <Chip color="success" variant="flat" size="sm">
                      Verified Experience
                    </Chip>
                  </div>

                  <p className="flex-1 leading-8 text-gray-600 dark:text-gray-300">
                    "{story.review}"
                  </p>

                  <div className="mt-8 flex items-center gap-4 border-t border-gray-200 pt-6 dark:border-gray-700">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold ${story.color}`}
                    >
                      {story.initials}
                    </div>

                    <div>
                      <h3 className="font-bold text-[#29483C] dark:text-emerald-100">
                        {story.name}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        {story.role}
                      </p>
                    </div>

                    <span className="ml-auto text-2xl text-emerald-600 dark:text-emerald-400">
                      ❝
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
