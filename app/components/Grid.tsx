"use client";

import React from "react";
import { motion } from "framer-motion";

const Grid = () => {
  const technologies = [
    "React.js", "Next.js", "TypeScript", "Node.js", 
    "Express.js", "Tailwind CSS", "MongoDB", "PostgreSQL", 
    "Docker", "AWS", "Redis", "Microservices"
  ];

  return (
    <section id="about" className="bg-black text-white w-full py-24 border-b border-white/10">
      <div className="max-w-[89vw] md:max-w-4xl lg:max-w-[80vw] mx-auto">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column: About Text */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="w-full lg:w-1/2 flex flex-col"
          >
            <h1 id="about-me-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 tracking-tighter uppercase">
              About <span className="text-white/40">Me</span>
            </h1>
            <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed mb-6">
              I am a Backend-Focused Fullstack Developer with a passion for building robust, scalable applications. With a strong foundation in modern web technologies, I specialize in engineering seamless server-side solutions and intuitive user interfaces.
            </p>
            <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed">
              My approach prioritizes clean architecture, performance optimization, and writing code that scales. Whether it's designing RESTful APIs or managing complex state on the frontend, I thrive on turning complex problems into elegant digital solutions.
            </p>
          </motion.div>

          {/* Right Column: Tech Stack */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="w-full lg:w-1/2 flex flex-col"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 tracking-tighter uppercase">
              Tech <span className="text-white/40">Stack</span>
            </h1>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, index) => (
                <motion.span 
                  key={tech} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.05 }}
                  viewport={{ once: true, margin: "-50px" }}
                  id={`tech-stack-${index}`}
                  className="px-5 py-3 text-sm font-semibold uppercase tracking-widest text-white/80 border border-white/10 rounded-full bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all cursor-default inline-block"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Grid;
