"use client";

import React, { useState, useEffect } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { motion } from "framer-motion";

const ScrambleText = ({ hoverText, defaultText, isHovered }: { hoverText: string, defaultText: string, isHovered: boolean }) => {
  const [displayText, setDisplayText] = useState(defaultText);
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  useEffect(() => {
    let iteration = 0;
    const target = isHovered ? hoverText : defaultText;
    
    const interval = setInterval(() => {
      setDisplayText(
        target
          .split("")
          .map((letter, index) => {
            if (index < iteration) {
              return target[index];
            }
            if (letter === " ") return " ";
            return letters[Math.floor(Math.random() * 26)];
          })
          .join("")
      );

      if (iteration >= target.length) {
        clearInterval(interval);
      }

      iteration += 1 / 3;
    }, 40);

    return () => clearInterval(interval);
  }, [isHovered, hoverText, defaultText]);

  return <>{displayText}</>;
};

const Hero = () => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsActive(prev => !prev);
    }, 2000); // Toggle every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pb-20 pt-36 relative min-h-screen flex items-center justify-center bg-black">
      <div className="flex justify-center relative z-20 w-full">
        <div className="max-w-[89vw] md:max-w-4xl lg:max-w-[80vw] flex flex-col items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 mb-8"
          >
            <span id="magic-dot-start" className="w-3 h-3 rounded-full opacity-0"></span>
            <span className="text-xs tracking-widest uppercase text-white/60 font-medium">
              Arjun V.
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="text-center text-6xl md:text-8xl lg:text-[10rem] font-bold leading-none tracking-tighter text-white uppercase cursor-default"
          >
            <ScrambleText hoverText="FULLSTACK" defaultText="BACKEND" isHovered={isActive} />
            <br />
            <span className="text-white/40">
              <ScrambleText hoverText="ENGINEER" defaultText="FOCUSED" isHovered={isActive} />
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="text-center text-white/60 mb-10 mt-10 text-lg md:text-xl lg:text-2xl max-w-2xl font-light tracking-wide"
          >
            I engineer scalable server-side solutions, robust RESTful APIs, and seamless integrations. Based in tech.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          >
            <a href="#projects" className="inline-block group">
              <button className="relative inline-flex h-14 items-center justify-center rounded-full bg-white px-10 py-2 text-sm font-semibold text-black transition-transform hover:scale-105 focus:outline-none gap-3">
                <span>View Projects</span>
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </button>
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

