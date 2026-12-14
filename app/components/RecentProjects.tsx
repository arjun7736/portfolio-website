"use client";

import React, { useState, useEffect } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { motion } from "framer-motion";

const ProjectImageCarousel = ({
  images,
  imageAlt,
}: {
  images: string[];
  imageAlt: string;
}) => {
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
        alt={imageAlt}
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
          alt={index === currentIndex ? `${imageAlt} ${index + 1}` : ""}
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
                <ProjectImageCarousel
                  images={item.images ?? [item.img]}
                  imageAlt={item.imageAlt ?? `${item.title} screenshot`}
                />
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
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-6">
                  <span id={`project-title-${index}`} className="inline-block">
                    {item.title}
                  </span>
                </h2>
                <p className="text-white/60 text-base lg:text-lg leading-relaxed font-light">
                  {item.des}
                </p>

                <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/65 marker:text-white/40">
                  {item.features.map(({ title, description }) => (
                    <li key={title}>
                      <strong className="font-semibold text-white/90">{title}.</strong>{" "}
                      {description}
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-sm leading-relaxed text-white/60">
                  <span className="font-semibold text-white/90">Built with </span>
                  {item.stack.join(", ")}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View source for ${item.title}`}
                    className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:gap-4 transition-all w-fit"
                  >
                    <span>View Source</span>
                    <FaArrowRight />
                  </a>

                  {item.liveLink && (
                    <a
                      href={item.liveLink.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:gap-4 transition-all w-fit text-white/80 hover:text-white"
                    >
                      <span>{item.liveLink.label}</span>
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
    id: 7,
    title: "Baresto Restaurant Management (Under Development)",
    des: "A full-stack restaurant platform that connects guest ordering and payments with kitchen, delivery, and back-office workflows.",
    img: "/projects/baresto.webp",
    imageAlt: "Baresto’s customer-facing restaurant website",
    features: [
      {
        title: "Guest ordering",
        description: "Guests can customize menu items, check out for pickup or delivery, and track orders without an account. The API also supports QR-based dine-in ordering.",
      },
      {
        title: "Restaurant operations",
        description: "Staff can manage orders and a live kitchen queue. The admin API also handles menus, ingredients, delivery, coupons, and staff access.",
      },
      {
        title: "Inventory and payments",
        description: "Checkout reserves ingredient and product stock, calculates taxes and fees, and supports Razorpay and offline payments. The backend handles refunds, PDF invoices, and CSV revenue reports.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Socket.IO"],
    link: "https://github.com/arjun7736/restorent-management",
  },
  {
    id: 8,
    title: "Scale or Fail",
    des: "A browser-based system design game where you scale a startup architecture through traffic spikes, outages, and rising infrastructure costs.",
    img: "/projects/scale-or-fail.webp",
    imageAlt: "Scale or Fail’s architecture canvas alongside the infrastructure toolbox, telemetry, and traffic charts",
    features: [
      {
        title: "Build and scale",
        description: "Wire and reconfigure infrastructure on a drag-and-drop canvas. Unlock load balancers, caches, queues, database shards, and more across eight traffic stages.",
      },
      {
        title: "Simulate load and cost",
        description: "A deterministic Web Worker simulation models capacity, queueing latency, traffic spikes, and operating costs across three difficulty modes. The game includes a one-million-concurrent-request milestone.",
      },
      {
        title: "Diagnose incidents",
        description: "Use live throughput, p95 latency, error rates, and event logs to identify bottlenecks. The game provides incident diagnoses and postmortems.",
      },
    ],
    stack: ["Next.js", "TypeScript", "React Flow", "Zustand", "Recharts", "Web Workers"],
    link: "https://github.com/arjun7736/scale_or_fail",
    liveLink: { url: "https://scale.arjun.quest", label: "Play live" },
  },
  {
    id: 1,
    title: "Data Structures & Algorithms Visualiser",
    des: "An interactive learning tool for exploring how sorting, searching, and data structures work step by step.",
    features: [
      {
        title: "Sorting and search",
        description: "Play, pause, or step through six sorting algorithms and explore searches such as linear and binary search.",
      },
      {
        title: "Data structure lab",
        description: "Build structures from your own inputs and see how trees, linked lists, graphs, heaps, stacks, queues, and tries change.",
      },
      {
        title: "Side-by-side comparison",
        description: "Run two sorting algorithms on the same input and compare their comparisons and swaps. The sorting studio shows the corresponding code in four languages.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    images: ["/algo1.png", "/algo2.png", "/algo3.png", "/algo4.png"],
    img: "/p1.svg",
    iconLists: [],
    link: "https://github.com/arjun7736/ds-visualiser",
    liveLink: { url: "https://ds-visualiser-self.vercel.app", label: "Live demo" },
  },
  {
    id: 2,
    title: "Online Code Compiler",
    des: "A browser-based workspace for writing and running programs and checking their output.",
    features: [
      {
        title: "Browser editor",
        description: "Write code with automatic bracket pairing, switch between light and dark themes, and copy or download your work.",
      },
      {
        title: "Multi-language execution",
        description: "Run JavaScript, Python, Java, or C++ and see standard output and errors. The backend runs submissions in Docker containers with CPU, memory, and process limits.",
      },
    ],
    stack: ["React", "Vite", "TypeScript", "Zustand", "Express", "Docker"],
    img: "/p2.svg",
    images: ["/code1.png", "/code2.png", "/code3.png", "/code4.png"],
    iconLists: [],
    link: "https://github.com/arjun7736/code-compiler",
  },
  {
    id: 3,
    title: "why-slow Performance Analyzer",
    des: "An Express middleware that shows where API requests spend their time, from database queries to external services and application code.",
    features: [
      {
        title: "Automatic timing",
        description: "Track outbound fetch requests and calls made through supported database libraries, including MongoDB, Mongoose, and PostgreSQL drivers.",
      },
      {
        title: "Per-request reports",
        description: "Read color-coded terminal breakdowns of database, HTTP, middleware, and application time. Reports also flag repeated queries.",
      },
      {
        title: "Custom instrumentation",
        description: "Measure individual Express middleware functions and record database timing events for drivers that need manual instrumentation.",
      },
    ],
    stack: ["Node.js", "TypeScript", "Express", "AsyncLocalStorage", "Chalk"],
    img: "/p3.svg",
    iconLists: [],
    images: ["/slow.png", "slow2.png"],
    link: "https://github.com/arjun7736/why-slow",
    liveLink: { url: "https://www.npmjs.com/package/why-api-slow", label: "View on npm" },
  },
  {
    id: 4,
    title: "Express Smart Limiter",
    des: "An Express middleware that uses Redis to enforce shared request limits across API instances.",
    features: [
      {
        title: "Shared request counters",
        description: "Use Redis to count requests across servers and set the maximum number a client can make within a fixed time window.",
      },
      {
        title: "Configurable client keys",
        description: "Apply limits by IP address or provide a custom key based on a user ID, API key, or another request attribute.",
      },
      {
        title: "Limit feedback",
        description: "Send remaining quota and reset headers, return HTTP 429 with retry timing, and optionally call a custom hook when a client exceeds the limit.",
      },
    ],
    stack: ["Node.js", "TypeScript", "Express", "Redis", "ioredis", "Jest"],
    img: "/p4.svg",
    iconLists: [],
    images: ["/limiter1.png", "limiter2.png"],
    link: "https://github.com/arjun7736/express-smart-limiter",
    liveLink: { url: "https://www.npmjs.com/package/express-smart-limiter", label: "View on npm" },
  },
  {
    id: 5,
    title: "Perf-Scan CLI",
    des: "A command-line scanner that flags common performance and security issues in JavaScript and TypeScript source code.",
    features: [
      {
        title: "Configurable scans",
        description: "Recursively scan a project directory for JS, TS, JSX, and TSX files, with an option to choose which extensions to include.",
      },
      {
        title: "Rule-based checks",
        description: "Flag patterns worth investigating, including nested loops, synchronous I/O, noisy logging, and possible hardcoded secrets.",
      },
      {
        title: "Terminal reports",
        description: "Review findings by category with file paths, line numbers, and available code snippets. Exit codes distinguish a clean run, findings, and errors.",
      },
    ],
    stack: ["Node.js", "TypeScript", "Commander", "glob", "Chalk"],
    img: "/p1.svg",
    iconLists: [],
    images: ["/scan1.png", "/scan2.png"],
    link: "https://github.com/arjun7736/perf-scan",
  },
  {
    id: 6,
    title: "CLI Todo App",
    des: "An interactive terminal app for organizing daily tasks and tracking due dates.",
    features: [
      {
        title: "Task management",
        description: "Add, view, edit, delete, and complete tasks through an interactive terminal menu.",
      },
      {
        title: "Natural-language deadlines",
        description: "Enter due dates in everyday language, such as tomorrow at 5 pm, and see the resulting date and time in the task list.",
      },
      {
        title: "Local storage and progress",
        description: "Save tasks to a local JSON file between sessions and see total, completed, and pending counts at a glance.",
      },
    ],
    stack: ["Node.js", "JavaScript", "Inquirer", "chrono-node", "Chalk", "cli-table3"],
    img: "/p2.svg",
    iconLists: [],
    images: ["/todo1.png", "/todo2.png", "/todo3.png", "/todo4.png"],
    link: "https://github.com/arjun7736/cli_todo",
  },
];
