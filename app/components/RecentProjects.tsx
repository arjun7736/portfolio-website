"use client";

import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import { motion } from "framer-motion";

const RecentProjects = () => {
  return (
    <div className="py-24 w-full bg-black text-white" id="projects">
      <div className="max-w-[89vw] md:max-w-4xl lg:max-w-[80vw] mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-20 tracking-tighter uppercase border-b border-white/10 pb-8">
          Selected <span className="text-white/40">Work</span>
        </h1>
        
        <div className="flex flex-col gap-24">
          {projects.map((item, index) => (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true, margin: "-100px" }}
              key={item.id}
              className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center group`}
            >
              {/* Image Container */}
              <div id={`project-img-${index}`} className="w-full lg:w-3/5 aspect-video bg-[#111] rounded-xl overflow-hidden relative border border-white/5 group-hover:border-white/20 transition-colors duration-500">
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay" />
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                />
              </div>

              {/* Text Container */}
              <div className="w-full lg:w-2/5 flex flex-col justify-center">
                <span className="text-white/40 text-sm tracking-widest uppercase mb-4 font-semibold">
                  0{item.id}
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-6">
                  {item.title}
                </h2>
                <p className="text-white/60 text-base lg:text-lg mb-10 leading-relaxed font-light">
                  {item.des}
                </p>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest hover:gap-5 transition-all w-fit"
                >
                  <span>View Project</span>
                  <FaArrowRight />
                </a>
              </div>
            </motion.div>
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
    img: "/p1.svg",
    iconLists: [],
    link: "https://github.com/arjun7736/ds-visualiser",
  },
  {
    id: 2,
    title: "Online Code Compiler",
    des: "A full-stack online code editor and compiler that supports multiple languages, providing a seamless in-browser coding experience.",
    img: "/p2.svg",
    iconLists: [],
    link: "https://github.com/arjun7736/code-compiler",
  },
  {
    id: 3,
    title: "why-slow Performance Analyzer",
    des: "A diagnostic tool to help developers identify and debug performance bottlenecks in their Node.js applications.",
    img: "/p3.svg",
    iconLists: [],
    link: "https://github.com/arjun7736/why-slow",
  },
  {
    id: 4,
    title: "Express Smart Limiter",
    des: "A Redis-powered rate-limiting middleware for Express to protect APIs from abuse and DoS attacks in distributed environments.",
    img: "/p4.svg",
    iconLists: [],
    link: "https://github.com/arjun7736/express-smart-limiter",
  },
  {
    id: 5,
    title: "Perf-Scan CLI",
    des: "A TypeScript CLI tool that analyzes JS/TS codebases for performance bottlenecks and security risks like console leaks, blocking loops, and hardcoded secrets.",
    img: "/p1.svg",
    iconLists: [],
    link: "https://github.com/arjun7736/perf-scan",
  },
  {
    id: 6,
    title: "CLI Todo App",
    des: "A fast and efficient command-line based Todo application for managing daily tasks seamlessly from the terminal.",
    img: "/p2.svg",
    iconLists: [],
    link: "https://github.com/arjun7736/cli_todo",
  }
];
