"use client";

import React from "react";
import { SectionHeading } from "./ui/SectionHeading";
import { motion } from "framer-motion";

const services = [
  {
    name: "AI Creative Direction",
    description: "Merging human intuition with algorithmic precision to define your brand's unique visual language.",
  },
  {
    name: "Generative Branding",
    description: "Dynamic identity systems that evolve and respond across all digital and physical environments.",
  },
  {
    name: "Intelligent UX/UI",
    description: "Predictive interfaces that anticipate user needs and deliver friction-less digital journeys.",
  },
  {
    name: "Synthetic Media",
    description: "Hyper-realistic video and audio production powered by the latest advancements in generative AI.",
  },
];

export const Services = () => {
  return (
    <section className="py-24 px-4 bg-white/[0.02] border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Our Specialized Services"
          subtitle="Capabiltities"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 rounded-2xl transition-colors hover:bg-white/[0.03]"
            >
              <div className="flex items-start gap-6">
                <span className="text-3xl font-bold text-white/10 group-hover:text-accent/40 transition-colors">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-2xl font-semibold text-white mb-4 tracking-tight">
                    {service.name}
                  </h3>
                  <p className="text-white/50 leading-relaxed tracking-tight group-hover:text-white/70 transition-colors">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
