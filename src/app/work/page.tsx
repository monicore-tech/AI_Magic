"use client";

import React from "react";
import { motion } from "framer-motion";
import { MeshGradient } from "@/components/MeshGradient";
import Link from "next/link";

const projects = [
  { id: "p1", title: "AETHERIS", category: "Synthetic Brand", year: "2024" },
  { id: "p2", title: "NEURALIS", category: "Generative UI", year: "2024" },
  { id: "p3", title: "ORION", category: "AI Strategy", year: "2023" },
  { id: "p4", title: "CHRONOS", category: "Temporal Media", year: "2024" },
];

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#050505] p-8 md:p-24">
      <MeshGradient />

      <header className="mb-24">
        <Link href="/" className="text-[10px] font-mono uppercase tracking-[0.4em] text-white/30 hover:text-white transition-colors">
          [ RETURN TO NEXUS ]
        </Link>
        <h1 className="text-6xl md:text-8xl font-serif text-white mt-8">Selected <br /> <span className="text-gradient">Artifacts</span></h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            layoutId={project.id}
            className="group relative glass rounded-3xl p-12 min-h-[500px] flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/[0.02] group-hover:bg-accent/10 transition-colors duration-700" />

            <div className="relative z-10 flex justify-between items-start">
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/20">{project.year}</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/20">{project.category}</span>
            </div>

            <h2 className="relative z-10 text-5xl md:text-7xl font-serif text-white group-hover:italic transition-all duration-500">
              {project.title}
            </h2>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
