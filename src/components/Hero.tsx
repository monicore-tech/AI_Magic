"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, MeshDistortMaterial, Sphere, MeshWobbleMaterial } from "@react-three/drei";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShimmerButton } from "./ui/ShimmerButton";

const HeroScene = () => {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#3b82f6" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#6366f1" />

        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            {/* Core glowing sphere */}
            <Sphere args={[1, 64, 64]}>
              <MeshDistortMaterial
                color="#3b82f6"
                attach="material"
                distort={0.4}
                speed={2}
                roughness={0}
                emissive="#1e40af"
                emissiveIntensity={2}
              />
            </Sphere>

            {/* Outer glass shell */}
            <Sphere args={[1.6, 64, 64]}>
              <meshPhysicalMaterial
                color="#ffffff"
                metalness={0.2}
                roughness={0}
                transmission={1}
                thickness={1}
                transparent
                opacity={0.3}
                ior={1.5}
                clearcoat={1}
                clearcoatRoughness={0.1}
              />
            </Sphere>

            {/* Orbiting ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[2.2, 0.01, 16, 100]} />
              <MeshWobbleMaterial
                color="#ffffff"
                factor={0.5}
                speed={1}
                opacity={0.2}
                transparent
              />
            </mesh>
          </Float>
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  );
};

export const Hero = () => {
  const { scrollYProgress } = useScroll();

  // Kinetic Typography transformations
  const fontWeight = useTransform(scrollYProgress, [0, 0.2], [100, 900]);
  const letterSpacing = useTransform(scrollYProgress, [0, 0.2], ["0.05em", "-0.05em"]);
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.1], [1, 0.95]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      <HeroScene />

      <div className="max-w-6xl w-full text-center space-y-12">
        <motion.div
          style={{ scale, opacity }}
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] font-mono uppercase tracking-[0.3em] text-white/50 mb-8">
            Established 2024 // Research Lab
          </span>

          <motion.h1
            className="text-6xl md:text-9xl font-serif text-white mb-8 leading-[0.85]"
            style={{ fontWeight, letterSpacing }}
          >
            We don&apos;t use AI. <br />
            <span className="text-gradient italic">We choreograph it.</span>
          </motion.h1>

          <p className="text-lg md:text-xl font-mono text-white/40 max-w-3xl mx-auto mb-12 tracking-tight leading-relaxed">
            [ DIGITAL ARCHITECTURES FOR THE POST-HUMAN ERA ]
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <ShimmerButton className="text-xs uppercase tracking-widest px-10 py-4">Initiate Protocol</ShimmerButton>
            <button className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/30 hover:text-white transition-colors border-b border-white/10 pb-1">
              View Showreel
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[9px] font-mono uppercase tracking-[0.4em] text-white/20">System Exploration</span>
        <div className="w-px h-16 bg-gradient-to-b from-white/20 via-white/10 to-transparent" />
      </motion.div>
    </section>
  );
};
