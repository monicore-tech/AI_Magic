"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const ShimmerButton = ({ children, className, ...props }: ShimmerButtonProps) => {
  return (
    <button
      className={cn(
        "group relative flex items-center justify-center overflow-hidden rounded-full border border-white/10 bg-black px-8 py-3 text-sm font-medium text-white transition-all hover:bg-white/5 active:scale-95 tracking-tighter",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] animate-shimmer" />
      <span className="relative z-10">{children}</span>
    </button>
  );
};
