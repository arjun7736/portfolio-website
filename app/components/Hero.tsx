"use client";

import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <div className="pb-20 pt-36 relative min-h-screen flex items-center justify-center">
      {/* Background Effects */}
      <div className="absolute inset-0 top-0 left-0 w-full h-full bg-black-100 flex items-center justify-center pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-black-300)_0%,_transparent_60%)] opacity-40 blur-3xl animate-pulse" />
        <div className="w-full h-full grid-background absolute opacity-50 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-black-100 via-transparent to-transparent pointer-events-none" />
      </div>

      <div className="flex justify-center relative z-10 w-full">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[70vw] flex flex-col items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white-300/20 bg-white-100/5 backdrop-blur-md mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-purple animate-pulse"></span>
            <span className="text-xs uppercase tracking-widest text-white-300 font-medium">
              Dynamic Web Excellence
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="text-center text-[40px] md:text-5xl lg:text-7xl font-bold leading-tight md:leading-tight text-white-100 tracking-tight"
          >
            Transforming Concepts into <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-light to-purple">
              Seamless Experiences
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="text-center text-white-300 mb-10 mt-8 text-base md:text-lg lg:text-xl max-w-2xl leading-relaxed"
          >
            Hi! I&apos;m Arjun, a Fullstack Engineer focused on building highly polished, performant, and accessible digital products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          >
            <a href="#about" className="inline-block group">
              <button className="relative inline-flex h-12 items-center justify-center rounded-lg bg-white-100/10 px-8 py-2 text-sm font-medium text-white-100 backdrop-blur-3xl border border-white-300/20 transition-all duration-300 hover:bg-white-100/20 hover:border-purple/50 focus:outline-none focus:ring-2 focus:ring-purple gap-3 shadow-[0_0_20px_rgba(147,51,234,0.1)] hover:shadow-[0_0_30px_rgba(147,51,234,0.3)]">
                <span>Explore My Work</span>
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
