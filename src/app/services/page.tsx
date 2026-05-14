"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MeshGradient } from "@/components/MeshGradient";
import Link from "next/link";

const capabilities = [
  { title: "Generative Branding", detail: "Dynamic systems that evolve." },
  { title: "Neural Experience", detail: "Predictive user interfaces." },
  { title: "Synthetic Production", detail: "Hyper-realistic content." },
  { title: "Autonomous Direction", detail: "Algorithmic creativity." },
];

export default function ServicesPage() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <main className="bg-background">
      <MeshGradient />

      <section className="h-screen flex items-center px-8 md:px-24">
        <div className="max-w-4xl">
          <Link href="/" className="text-[10px] font-mono uppercase tracking-[0.4em] text-white/30 hover:text-white transition-colors">
            [ RETURN TO NEXUS ]
          </Link>
          <h1 className="text-6xl md:text-8xl font-serif text-white mt-8">Technical <br /> <span className="text-gradient">Capabilities</span></h1>
          <p className="text-xl font-mono text-white/40 mt-8 max-w-2xl">[ DECODING THE FUTURE OF CREATIVE SYSTEMS ]</p>
        </div>
      </section>

      <section ref={targetRef} className="relative h-[300vh]">
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-12 px-24">
            {capabilities.map((cap, i) => (
              <div key={i} className="min-w-[600px] h-[400px] glass rounded-[3rem] p-16 flex flex-col justify-between">
                <span className="text-5xl font-serif text-white/10 italic">0{i+1}</span>
                <div>
                  <h2 className="text-4xl font-serif text-white mb-4">{cap.title}</h2>
                  <p className="text-sm font-mono uppercase tracking-widest text-white/40">{cap.detail}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="h-screen" />
    </main>
  );
}
