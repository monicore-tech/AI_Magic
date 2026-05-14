"use client";

import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export const MeshGradient = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 50 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const x = useTransform(springX, (val) => val * 100);
  const y = useTransform(springY, (val) => val * 100);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set(clientX / innerWidth - 0.5);
      mouseY.set(clientY / innerHeight - 0.5);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 -z-20 overflow-hidden bg-background">
      <motion.div
        style={{
          x,
          y,
        }}
        className="absolute inset-[-100%] opacity-40 mix-blend-soft-light"
      >
        <div
          className="absolute top-1/4 left-1/4 w-[50%] h-[50%] bg-blue-600/30 blur-[120px] rounded-full"
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full"
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-indigo-500/20 blur-[100px] rounded-full"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--color-background)_80%)]" />
    </div>
  );
};
