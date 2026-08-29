"use client";

import React, { useState, useEffect } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { motion } from "framer-motion";

const ProjectImageCarousel = ({ images }: { images: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images]);

  if (images.length === 1) {
    return (
      <img
        src={images[0]}
        alt="Project screenshot"
        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
      />
    );
  }

  return (
    <>
      {images.map((img, index) => (
        <img
          key={img}
          src={img}
          alt={`Project screenshot ${index + 1}`}
          className={`absolute top-0 left-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-1000 ease-in-out ${
            index === currentIndex
              ? "opacity-80 group-hover:opacity-100 z-0"
              : "opacity-0 -z-10"
          }`}
        />
      ))}

      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
        {images.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-white scale-125 shadow-[0_0_8px_rgba(255,255,255,0.8)]" : "bg-white/30"}`}
          />
        ))}
      </div>
    </>
  );
};

const RecentProjects = () => {
  return (
    <div className="py-24 w-full bg-black text-white" id="projects">
      <div className="max-w-[89vw] md:max-w-4xl lg:max-w-[80vw] mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-4xl md:text-6xl font-bold mb-20 tracking-tighter uppercase border-b border-white/10 pb-8"
        >
          <span id="selected-work-heading" className="inline-block">
            Selected <span className="text-white/40">Work</span>
          </span>
        </motion.h1>

        <div className="flex flex-col gap-24">
          {projects.map((item, index) => (
            <div
              key={item.id}
              className={`flex flex-col ${index % 2 !== 0 ? "lg:flex-row-reverse" : "lg:flex-row"} gap-8 lg:gap-16 items-center group`}
            >
              {/* Image Container */}
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                id={`project-img-${index}`}
                className="w-full lg:w-3/5 aspect-video bg-[#111] rounded-xl overflow-hidden relative border border-white/5 group-hover:border-white/20 transition-colors duration-500"
              >
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay pointer-events-none" />
                <ProjectImageCarousel images={item.images || [item.img]} />
              </motion.div>

              {/* Text Container */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="w-full lg:w-2/5 flex flex-col justify-center"
              >
                <span className="text-white/40 text-sm tracking-widest uppercase mb-4 font-semibold">
                  0{item.id}
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-6">
                  <span id={`project-title-${index}`} className="inline-block">
                    {item.title}
                  </span>
                </h2>
                <p className="text-white/60 text-base lg:text-lg mb-10 leading-relaxed font-light">
                  {item.des}
                </p>

                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:gap-4 transition-all w-fit"
                  >
                    <span>View Source</span>
                    <FaArrowRight />
                  </a>

                  {item.liveLink && (
                    <a
                      href={item.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:gap-4 transition-all w-fit text-white/80 hover:text-white"
                    >
                      <span>Live / NPM</span>
                      <FaArrowRight />
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentProjects;

const projects = [
  {
    id: 1,
    title: "Data Structures & Algorithms Visualiser",
    des: "An interactive visualizer for common data structures and algorithms, helping developers and students understand complex operations step-by-step.",
    images: ["/algo1.png", "/algo2.png", "/algo3.png", "/algo4.png"],
    img: "/p1.svg",
    iconLists: [],
    link: "https://github.com/arjun7736/ds-visualiser",
    liveLink: "https://ds-visualiser-self.vercel.app",
  },
  {
    id: 2,
    title: "Online Code Compiler",
    des: "A full-stack online code editor and compiler that supports multiple languages, providing a seamless in-browser coding experience.",
    img: "/p2.svg",
    images: ["/code1.png", "/code2.png", "/code3.png", "/code4.png"],
    iconLists: [],
    link: "https://github.com/arjun7736/code-compiler",
  },
  {
    id: 3,
    title: "why-slow Performance Analyzer",
    des: "A diagnostic tool to help developers identify and debug performance bottlenecks in their Node.js applications.",
    img: "/p3.svg",
    iconLists: [],
    images: ["/slow.png", "slow2.png"],
    link: "https://github.com/arjun7736/why-slow",
    liveLink: "https://www.npmjs.com/package/why-api-slow",
  },
  {
    id: 4,
    title: "Express Smart Limiter",
    des: "A Redis-powered rate-limiting middleware for Express to protect APIs from abuse and DoS attacks in distributed environments.",
    img: "/p4.svg",
    iconLists: [],
    images: ["/limiter1.png", "limiter2.png"],
    link: "https://github.com/arjun7736/express-smart-limiter",
    liveLink: "https://www.npmjs.com/package/express-smart-limiter",
  },
  {
    id: 5,
    title: "Perf-Scan CLI",
    des: "A TypeScript CLI tool that analyzes JS/TS codebases for performance bottlenecks and security risks like console leaks, blocking loops, and hardcoded secrets.",
    img: "/p1.svg",
    iconLists: [],
    images: ["/scan1.png", "/scan2.png"],
    link: "https://github.com/arjun7736/perf-scan",
  },
  {
    id: 6,
    title: "CLI Todo App",
    des: "A fast and efficient command-line based Todo application for managing daily tasks seamlessly from the terminal.",
    img: "/p2.svg",
    iconLists: [],
    images: ["/todo1.png", "/todo2.png", "/todo3.png", "/todo4.png"],
    link: "https://github.com/arjun7736/cli_todo",
  },
];
