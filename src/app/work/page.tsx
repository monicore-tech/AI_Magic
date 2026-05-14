"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MeshGradient } from "@/components/MeshGradient";
import Link from "next/link";
import { X } from "lucide-react";

const projects = [
  {
    id: "p1",
    title: "AETHERIS",
    category: "Synthetic Brand",
    year: "2024",
    description: "A complete autonomous branding system that evolves based on real-time market sentiment and cultural shifts."
  },
  {
    id: "p2",
    title: "NEURALIS",
    category: "Generative UI",
    year: "2024",
    description: "Interfaces that don't just respond, but predict. A research project into fluid, context-aware digital surfaces."
  },
  {
    id: "p3",
    title: "ORION",
    category: "AI Strategy",
    year: "2023",
    description: "Architecting the transition for legacy conglomerates into the era of agentic workflows and decentralized intelligence."
  },
  {
    id: "p4",
    title: "CHRONOS",
    category: "Temporal Media",
    year: "2024",
    description: "Video content that is generated and streamed in real-time, personalized for each individual viewer's cognitive profile."
  },
];

export default function WorkPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedProject = projects.find(p => p.id === selectedId);

  return (
    <main className="min-h-screen bg-background p-8 md:p-24">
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
            onClick={() => setSelectedId(project.id)}
            className="group relative glass rounded-3xl p-12 min-h-[500px] flex flex-col justify-between overflow-hidden cursor-pointer"
          >
            <div className="absolute inset-0 bg-white/[0.02] group-hover:bg-accent/5 transition-colors duration-700" />

            <div className="relative z-10 flex justify-between items-start">
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/20">{project.year}</span>
              <motion.span layoutId={`cat-${project.id}`} className="text-[10px] font-mono uppercase tracking-widest text-white/20">{project.category}</motion.span>
            </div>

            <motion.h2 layoutId={`title-${project.id}`} className="relative z-10 text-5xl md:text-7xl font-serif text-white group-hover:italic transition-all duration-500">
              {project.title}
            </motion.h2>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-xl"
            />

            <motion.div
              layoutId={selectedId}
              className="relative w-full max-w-5xl glass rounded-[40px] p-8 md:p-20 overflow-hidden"
            >
              <button
                onClick={() => setSelectedId(null)}
                className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <div className="space-y-12">
                <div className="flex justify-between items-start border-b border-white/10 pb-8">
                  <motion.span layoutId={`cat-${selectedId}`} className="text-xs font-mono uppercase tracking-[0.3em] text-accent">
                    {selectedProject.category}
                  </motion.span>
                  <span className="text-xs font-mono uppercase tracking-[0.3em] text-white/20">
                    Project Ref: {selectedProject.id} {"//"} {selectedProject.year}
                  </span>
                </div>

                <motion.h2 layoutId={`title-${selectedId}`} className="text-6xl md:text-9xl font-serif text-white">
                  {selectedProject.title}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-xl md:text-3xl text-white/60 font-light leading-relaxed max-w-3xl"
                >
                  {selectedProject.description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-8"
                >
                  {[
                    { label: "Role", value: "Lead Design" },
                    { label: "Tech", value: "Next.js / 3D" },
                    { label: "Status", value: "Deployed" },
                    { label: "Vibe", value: "Post-Human" },
                  ].map((meta, i) => (
                    <div key={i} className="space-y-2">
                      <p className="text-[10px] font-mono uppercase tracking-widest text-white/20">{meta.label}</p>
                      <p className="text-sm text-white/80">{meta.value}</p>
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
