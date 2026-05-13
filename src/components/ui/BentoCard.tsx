"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
  delay?: number;
}

export const BentoCard = ({ title, description, icon, className, delay = 0 }: BentoCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      viewport={{ once: true }}
      className={cn(
        "group relative glass rounded-3xl p-8 flex flex-col justify-end overflow-hidden min-h-[300px]",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

      <div className="relative z-10 space-y-2">
        {icon && (
          <div className="mb-4 text-accent group-hover:scale-110 transition-transform duration-500">
            {icon}
          </div>
        )}
        <h3 className="text-xl font-semibold tracking-tight text-white">{title}</h3>
        <p className="text-sm text-white/60 line-clamp-2 group-hover:text-white/80 transition-colors">
          {description}
        </p>
      </div>

      {/* Rhythmic border glow on hover */}
      <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 rounded-3xl transition-colors duration-500" />
    </motion.div>
  );
};
