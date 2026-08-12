"use client";

import React from "react";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <div className="py-24 w-full bg-black text-white" id="experience">
      <div className="max-w-[89vw] md:max-w-4xl lg:max-w-[80vw] mx-auto">
        <h1 id="experience-heading" className="text-4xl md:text-6xl font-bold mb-20 tracking-tighter uppercase border-b border-white/10 pb-8">
          Work <span className="text-white/40">Experience</span>
        </h1>

        <div className="flex flex-col">
          {workExperience.map((card, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              key={card.id}
              className="group flex flex-col md:flex-row border-b border-white/10 py-12 hover:bg-white/5 transition-colors px-4 -mx-4"
            >
              {/* Year/Duration placeholder - assuming current layout doesn't have it, we'll just style the role */}
              <div className="w-full md:w-1/3 mb-6 md:mb-0 pr-8">
                <span className="text-white/40 text-sm tracking-widest uppercase font-semibold block mb-2">
                  0{card.id}
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-white group-hover:pl-2 transition-all duration-300">
                  {card.title.split(" - ")[0]}
                </h3>
                <p className="text-white/40 mt-1 font-medium group-hover:pl-2 transition-all duration-300 delay-75">
                  {card.title.split(" - ")[1]}
                </p>
              </div>
              
              <div className="w-full md:w-2/3">
                <p className="text-white/60 text-lg leading-relaxed font-light">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;

const workExperience = [
  {
    id: 1,
    title: "Fullstack Engineer - Ashcorp Technologies",
    desc: "Worked on production-grade applications using Node.js, Express.js, TypeScript, Next.js, and AWS. Contributed to a scalable fitness monitoring platform and a Learning Management System with secure RESTful APIs, JWT auth, and RBAC.",
  },
  {
    id: 2,
    title: "Backend Engineer - Master n Masters",
    desc: "Developed and maintained Backend Services using Node.js and TypeScript, applying Clean Architecture and microservices principles. Designed secure RESTful APIs supporting web and game applications, integrating Razorpay and Google Auth.",
  }
];
