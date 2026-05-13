"use client";

import React, { useState, useEffect, useRef } from "react";

export const NeuralTransformer = () => {
  const [input, setInput] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.05;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const seed = input.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

      ctx.strokeStyle = "rgba(59, 130, 246, 0.5)";
      ctx.lineWidth = 1;

      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        for (let x = 0; x < canvas.width; x += 5) {
          const y = canvas.height / 2 +
            Math.sin(x * 0.02 + time + i + seed) * 20 +
            Math.cos(x * 0.01 - time * 0.5 + seed) * 10;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [input]);

  return (
    <div className="space-y-4">
      <canvas
        ref={canvasRef}
        width={300}
        height={80}
        className="w-full h-20 rounded-lg bg-black/40 border border-white/5"
      />
      <input
        type="text"
        placeholder="INPUT BRAND SEED..."
        className="w-full bg-transparent border-b border-white/10 py-2 text-[10px] font-mono uppercase tracking-[0.2em] outline-none focus:border-accent transition-colors text-white"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
    </div>
  );
};
