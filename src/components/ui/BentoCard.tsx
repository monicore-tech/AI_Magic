"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
  delay?: number;
  children?: React.ReactNode;
}

export const BentoCard = ({ title, description, icon, className, delay = 0, children }: BentoCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      animate={{
        scale: [1, 1.01, 1],
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      transition={{
        duration: 0.5, delay, ease: "easeOut",
        scale: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 2 // Offset breathing for rhythm
        }
      }}
      viewport={{ once: true }}
      className={cn(
        "group relative glass rounded-[2rem] p-8 flex flex-col justify-end overflow-hidden min-h-[350px] cursor-none",
        className
      )}
    >
      <div
        style={{ transform: "translateZ(50px)" }}
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"
      />

      <div
        style={{ transform: "translateZ(75px)" }}
        className="relative z-10 space-y-4"
      >
        {icon && (
          <div className="text-white/40 group-hover:text-accent group-hover:scale-110 transition-all duration-500">
            {icon}
          </div>
        )}
        <div>
          <h3 className="text-2xl font-serif text-white mb-2">{title}</h3>
          <p className="text-xs font-mono uppercase tracking-widest text-white/30 group-hover:text-white/60 transition-colors">
            {description}
          </p>
        </div>

        {children && (
          <div className="mt-4 pt-4 border-t border-white/5">
            {children}
          </div>
        )}
      </div>

      {/* Dynamic Glow */}
      <motion.div
        style={{
          background: useTransform(
            [mouseXSpring, mouseYSpring],
            ([mx, my]) => `radial-gradient(circle at ${(mx as number + 0.5) * 100}% ${(my as number + 0.5) * 100}%, rgba(59, 130, 246, 0.15), transparent 80%)`
          ),
        }}
        className="absolute inset-0 pointer-events-none"
      />
    </motion.div>
  );
};
