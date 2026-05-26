"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

const FloatingParticles = () => {
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });
  const [particles, setParticles] = useState<{ id: number; size: number; initX: number; initY: number; type: number }[]>([]);

  useEffect(() => {
    setDimensions({ width: window.innerWidth, height: window.innerHeight });
    
    // Generate particles client-side to avoid hydration mismatch
    const newParticles = [...Array(25)].map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      initX: Math.random() * window.innerWidth,
      initY: Math.random() * window.innerHeight,
      type: i % 3,
    }));
    setParticles(newParticles);

    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden mix-blend-screen">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-full ${p.type === 0 ? "bg-purple-light/50 blur-[1px]" : "bg-purple/20"} animate-pulse`}
          style={{ width: p.size, height: p.size }}
          initial={{
            x: p.initX,
            y: p.initY,
          }}
          animate={{
            x: [
              p.initX,
              Math.random() * dimensions.width,
              Math.random() * dimensions.width,
              p.initX,
            ],
            y: [
              p.initY,
              Math.random() * dimensions.height,
              Math.random() * dimensions.height,
              p.initY,
            ],
          }}
          transition={{
            duration: Math.random() * 30 + 40,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export const InteractiveBackground = () => {
  const [isMounted, setIsMounted] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out the mouse movement for the spotlight
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  const bgGradient1 = useMotionTemplate`radial-gradient(700px circle at ${springX}px ${springY}px, rgba(147, 51, 234, 0.12), transparent 80%)`;
  const bgGradient2 = useMotionTemplate`radial-gradient(350px circle at ${springX}px ${springY}px, rgba(216, 180, 254, 0.15), transparent 80%)`;

  useEffect(() => {
    setIsMounted(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 top-0 left-0 w-full h-full pointer-events-none z-[-1] overflow-hidden bg-black-100">
      {/* Static Background Effects */}
      <div className="absolute inset-0 top-0 left-0 w-full h-full bg-black-100 flex items-center justify-center pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-black-300)_0%,_transparent_60%)] opacity-40 blur-3xl animate-pulse" />
        <div className="w-full h-full grid-background absolute opacity-50 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-black-100 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Interactive Spotlight Effects */}
      {isMounted && (
        <>
          <motion.div
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-500"
            style={{
              background: bgGradient1,
            }}
          />
          <motion.div
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-500 mix-blend-screen opacity-50"
            style={{
              background: bgGradient2,
            }}
          />
          <FloatingParticles />
        </>
      )}
    </div>
  );
};
