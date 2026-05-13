"use client";

import React from "react";
import { MeshGradient } from "@/components/MeshGradient";
import { Hero } from "@/components/Hero";
import { BentoGrid } from "@/components/BentoGrid";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <MeshGradient />

      {/* Navigation Overlay */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 glass-dark border-b border-white/5">
        <div className="text-xl font-bold tracking-tighter text-white">
          CREATIVE<span className="text-accent">.AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
          <a href="#" className="hover:text-white transition-colors">Work</a>
          <a href="#" className="hover:text-white transition-colors">Services</a>
          <a href="#" className="hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
        <button className="px-5 py-2 rounded-full bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-white/90 transition-colors">
          Get Started
        </button>
      </nav>

      <Hero />
      <BentoGrid />
      <Services />

      {/* Footer */}
      <footer className="py-20 px-4 text-center border-t border-white/5 relative z-10 glass-dark">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-2xl font-bold tracking-tighter text-white">
            CREATIVE<span className="text-accent">.AI</span>
          </div>
          <div className="text-sm text-white/40 tracking-tight">
            © 2024 AI Creative Agency. Built for the future of digital experiences.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 hover:text-white transition-colors">Twitter</a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
