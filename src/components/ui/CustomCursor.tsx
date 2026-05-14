"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export const CustomCursor = () => {
  const [variant, setVariant] = useState<"default" | "hover" | "play">("default");
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 200 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest("button, a, [data-cursor]");

      if (interactive) {
        const cursorType = (interactive as HTMLElement).dataset.cursor;
        if (cursorType === "play") {
          setVariant("play");
        } else {
          setVariant("hover");
        }
      } else {
        setVariant("default");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleHover);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleHover);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      style={{
        translateX: springX,
        translateY: springY,
        left: -12,
        top: -12,
      }}
      animate={{
        scale: variant === "default" ? 1 : 3,
        backgroundColor: variant === "play" ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)",
      }}
      className="fixed w-6 h-6 rounded-full border border-white/20 pointer-events-none z-[9999] flex items-center justify-center mix-blend-difference"
    >
      {variant === "play" ? (
        <svg
          viewBox="0 0 24 24"
          className="w-2 h-2 fill-black"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
      ) : (
        <motion.div
          animate={{ scale: variant === "hover" ? 0.5 : 1 }}
          className="w-1 h-1 bg-white rounded-full"
        />
      )}
    </motion.div>
  );
};
