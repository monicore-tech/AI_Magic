"use client";

import React from "react";
import { motion } from "framer-motion";
import { MeshGradient } from "@/components/MeshGradient";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";

const timeline = [
  {
    year: "2024",
    title: "The Emergence",
    description: "Inception of our neural-core architecture. Bridging the gap between human intuition and machine precision.",
  },
  {
    year: "2025",
    title: "Synthetic Co-creation",
    description: "Launch of 'Protocol 01'. AI agents transition from tools to autonomous creative partners.",
  },
  {
    year: "2026",
    title: "Ubiquitous Intelligence",
    description: "Seamless integration of generative systems into every layer of digital experience.",
  },
  {
    year: "2030",
    title: "The Post-Human Canvas",
    description: "Redefining the essence of 'creativity' in an era of infinite synthetic possibilities.",
  },
];

export default function VisionPage() {
  return (
    <main className="min-h-screen bg-background">
      <MeshGradient />

      <section className="relative pt-32 pb-24 px-8 md:px-24">
        <Link href="/" className="text-[10px] font-mono uppercase tracking-[0.4em] text-white/30 hover:text-white transition-colors">
          [ RETURN TO NEXUS ]
        </Link>

        <div className="mt-16">
          <SectionHeading
            title="Our Vision"
            subtitle="The Long Game"
            className="items-start text-left"
          />
        </div>

        <div className="max-w-4xl mt-24 space-y-24">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative pl-12 border-l border-white/10"
            >
              <div className="absolute top-0 left-[-5px] w-[9px] h-[9px] rounded-full bg-accent shadow-[0_0_15px_rgba(59,130,246,0.5)]" />

              <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-accent mb-4 block">
                [ {item.year} ]
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">
                {item.title}
              </h2>
              <p className="text-lg font-mono text-white/40 leading-relaxed max-w-2xl">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="h-[50vh]" />
    </main>
  );
}
