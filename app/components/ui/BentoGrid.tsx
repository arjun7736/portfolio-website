"use client";

import { cn } from "@/utils/cn";
import { motion } from "framer-motion";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mx-auto",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  id,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  id?: number;
}) => {
  // Common technologies to display in block 3
  const technologies = [
    "React.js", "Next.js", "TypeScript", "Node.js", 
    "Express.js", "Tailwind CSS", "MongoDB", "PostgreSQL", 
    "Docker", "AWS", "Redis", "Microservices"
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: id ? id * 0.1 : 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className={cn(
        "row-span-1 relative overflow-hidden rounded-[2rem] border border-white/5 bg-[#0a0a0a] group hover:border-white/20 transition-all duration-500 flex flex-col justify-between p-8 lg:p-12",
        className,
      )}
    >
      {/* Editorial Number */}
      <div className="absolute top-8 right-8 text-white/20 text-sm font-bold tracking-widest font-mono">
        0{id}
      </div>

      <div className="flex flex-col h-full z-10 relative mt-8">
        <div className="text-white/40 text-xs tracking-widest uppercase font-semibold mb-4">
          {description}
        </div>
        
        {/* Dynamic content based on block type */}
        {id === 3 ? (
          <div className="flex flex-col h-full justify-between">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white leading-tight uppercase mb-8">
              {title}
            </h2>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech) => (
                <span key={tech} className="px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white/60 border border-white/10 rounded-full bg-white/5">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ) : id === 6 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white leading-none uppercase mb-8 max-w-lg">
              {title}
            </h2>
            <a href="mailto:arjunvengassery123@gmail.com">
              <button className="inline-flex h-14 items-center justify-center rounded-full bg-white px-10 py-2 text-sm font-bold uppercase tracking-widest text-black hover:scale-105 transition-transform duration-300">
                Copy Email
              </button>
            </a>
          </div>
        ) : (
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-white leading-tight uppercase max-w-md">
            {title}
          </h2>
        )}
      </div>
    </motion.div>
  );
};
