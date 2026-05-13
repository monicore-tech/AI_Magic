"use client";

import React from "react";
import { MeshGradient } from "@/components/MeshGradient";
import { Hero } from "@/components/Hero";
import { BentoGrid } from "@/components/BentoGrid";
import { Services } from "@/components/Services";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <MeshGradient />

      {/* Navigation Overlay */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 glass-dark border-b border-white/5">
        <Link href="/" className="text-xl font-serif tracking-tighter text-white">
          CREATIVE<span className="text-accent italic">.AI</span>
        </Link>
        <div className="hidden md:flex items-center gap-12 text-[10px] font-mono uppercase tracking-[0.3em] text-white/40">
          <Link href="/work" className="hover:text-white transition-colors">[ WORK ]</Link>
          <Link href="/services" className="hover:text-white transition-colors">[ LAB ]</Link>
          <Link href="/vision" className="hover:text-white transition-colors">[ VISION ]</Link>
          <a href="mailto:hello@creative.ai" className="hover:text-white transition-colors">[ CONNECT ]</a>
        </div>
        <button className="px-6 py-2 rounded-full bg-white text-black text-[9px] font-bold uppercase tracking-widest hover:invert transition-all duration-500">
          Initialize
        </button>
      </nav>

      <Hero />
      <BentoGrid />
      <Services />

      {/* Footer */}
      <footer className="py-24 px-8 border-t border-white/5 relative z-10 glass-dark">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-3xl font-serif tracking-tighter text-white">
            CREATIVE<span className="text-accent italic">.AI</span>
          </div>
          <div className="text-[10px] font-mono text-white/20 tracking-widest uppercase">
            © 2024 AI Creative Agency // Protocol 01
          </div>
          <div className="flex gap-12 text-[9px] font-mono uppercase tracking-widest text-white/30">
            <a href="#" className="hover:text-white transition-colors">X-TWITTER</a>
            <a href="#" className="hover:text-white transition-colors">INSTAGRAM</a>
            <a href="#" className="hover:text-white transition-colors">LINKEDIN</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
