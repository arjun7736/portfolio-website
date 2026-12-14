"use client";

import React, { useState, useEffect } from "react";
import { FaArrowRight, FaDownload } from "react-icons/fa6";
import { motion } from "framer-motion";
import { Spotlight } from "./ui/Spotlight";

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
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo(0, 0);
    }

    const interval = setInterval(() => {
      setIsActive(prev => !prev);
    }, 2000); // Toggle every 2 seconds

    return () => clearInterval(interval);
  }, []);

  const handleViewProjectsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const section = document.getElementById("projects");
    if (section) {
      const top = section.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  return (
    <div className="pb-20 pt-36 relative min-h-screen flex items-center justify-center bg-black">
      {/* Full viewport width container for background lighting breaking out of max-w-7xl */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-screen h-full pointer-events-none overflow-hidden z-0">
        {/* Soft top-right ambient glow */}
        <div 
          className="absolute top-0 right-0 w-[1000px] h-[1000px] pointer-events-none rounded-full"
          style={{
            background: "radial-gradient(circle at 100% 0%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.04) 45%, rgba(0, 0, 0, 0) 75%)",
            filter: "blur(60px)",
          }}
        />

        {/* Spotlight with smooth radial mask */}
        <div 
          className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-10" 
          style={{ 
            transform: "scaleX(-1)",
            WebkitMaskImage: "radial-gradient(circle at 0% 0%, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 85%)",
            maskImage: "radial-gradient(circle at 0% 0%, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 85%)"
          }}
        >
          <Spotlight className="-top-40 left-0 md:left-0 md:-top-32 w-[180%] lg:w-[140%] h-[200%] scale-125 md:scale-150 origin-top-left" fill="white" />
        </div>
      </div>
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
              Arjun V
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
            className="flex flex-wrap justify-center gap-3"
          >
            <a
              href="#projects"
              onClick={handleViewProjectsClick}
              className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-white px-10 text-sm font-semibold text-black transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>View Projects</span>
              <FaArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/resume.pdf"
              download="Arjun-V-Resume.pdf"
              className="inline-flex h-14 items-center justify-center gap-3 rounded-full border border-white/25 bg-white/5 px-8 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <FaDownload aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

