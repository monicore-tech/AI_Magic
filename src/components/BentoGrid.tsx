"use client";

import React from "react";
import { SectionHeading } from "./ui/SectionHeading";
import { BentoCard } from "./ui/BentoCard";
import { BrainCircuit, Cpu, Sparkles, Zap, Layers, Globe } from "lucide-react";
import { NeuralTransformer } from "./ui/NeuralTransformer";

const features = [
  {
    title: "Neural Content Engine",
    description: "Generate high-fidelity visual assets and copy at the speed of thought.",
    icon: <BrainCircuit className="w-8 h-8" />,
    className: "md:col-span-2",
    delay: 0.1,
    component: <NeuralTransformer />,
  },
  {
    title: "Real-time Iteration",
    description: "Collaborative design workflows enhanced by machine learning.",
    icon: <Zap className="w-8 h-8" />,
    className: "md:col-span-1",
    delay: 0.2,
  },
  {
    title: "Edge Optimization",
    description: "Lightning-fast delivery with global edge network integration.",
    icon: <Globe className="w-8 h-8" />,
    className: "md:col-span-1",
    delay: 0.3,
  },
  {
    title: "Autonomous Strategy",
    description: "Data-driven creative direction that evolves with your audience.",
    icon: <Cpu className="w-8 h-8" />,
    className: "md:col-span-2",
    delay: 0.4,
  },
  {
    title: "Brand DNA",
    description: "Maintaining consistency across all touchpoints with AI-driven style guides.",
    icon: <Layers className="w-8 h-8" />,
    className: "md:col-span-1",
    delay: 0.5,
  },
  {
    title: "Future Proof",
    description: "Staying ahead of the curve with early access to emerging technologies.",
    icon: <Sparkles className="w-8 h-8" />,
    className: "md:col-span-1",
    delay: 0.6,
  },
];

export const BentoGrid = () => {
  return (
    <section className="py-32 px-4 max-w-7xl mx-auto">
      <SectionHeading
        title="The Bento Framework"
        subtitle="Systems Architecture"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <BentoCard key={index} {...feature}>
            {feature.component}
          </BentoCard>
        ))}
      </div>
    </section>
  );
};
