"use client";

import { Card, Chip } from "@heroui/react";
import { motion } from "framer-motion";

const impacts = [
  {
    icon: "♻️",
    title: "Reduce Waste",
    description:
      "Give pre-loved products another chance instead of letting useful items go to waste.",
    color: "bg-emerald-100 dark:bg-emerald-900/60",
  },
  {
    icon: "🌱",
    title: "Protect the Planet",
    description:
      "Choosing second-hand products helps reduce the demand for new manufacturing.",
    color: "bg-lime-100 dark:bg-lime-900/60",
  },
  {
    icon: "🤝",
    title: "Promote Reuse",
    description:
      "Connect buyers and sellers to keep valuable products in circulation for longer.",
    color: "bg-teal-100 dark:bg-teal-900/60",
  },
];

const SustainabilityImpact = () => {
  return (
    <section className="overflow-hidden bg-[#29483C] px-6 py-20 dark:bg-[#111C18] md:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <Chip
            color="success"
            variant="flat"
            className="mb-4 bg-emerald-100 font-semibold text-emerald-800"
          >
            Shop With Purpose
          </Chip>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Small Choices,
            <span className="text-emerald-300"> Big Impact</span>
          </h2>

          <p className="mt-4 leading-7 text-gray-300">
            Every second-hand purchase is an opportunity to make a positive
            difference. Together, we can build a more sustainable way of living.
          </p>
        </motion.div>

        {/* Impact Cards */}
        <div className="grid gap-7 md:grid-cols-3">
          {impacts.map((impact, index) => (
            <motion.div
              key={impact.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Card className="h-full rounded-2xl border border-white/10 bg-white p-8 shadow-lg transition-transform duration-300 hover:-translate-y-2 dark:border-white/10 dark:bg-white">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${impact.color} text-3xl`}
                >
                  {impact.icon}
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#29483C]">
                  {impact.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {impact.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Closing Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 text-center"
        >
          <p className="text-lg font-semibold text-emerald-200">
            Buy better. Reuse more. Make a difference. 🌍
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SustainabilityImpact;
