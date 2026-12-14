"use client";

import React from "react";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <div className="py-24 w-full bg-black text-white" id="experience">
      <div className="max-w-[89vw] md:max-w-4xl lg:max-w-[80vw] mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-4xl md:text-6xl font-bold mb-20 tracking-tighter uppercase border-b border-white/10 pb-8"
        >
          <span id="experience-heading" className="inline-block">
            Work <span className="text-white/40">Experience</span>
          </span>
        </motion.h1>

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
              
              <div className="w-full md:w-2/3 space-y-4 text-white/60 text-lg leading-relaxed font-light">
                {card.desc}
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
    desc: (
      <>
        <p>
          Built and delivered <strong className="font-semibold text-white">more than five web applications</strong>.
        </p>
        <ul className="list-disc space-y-3 pl-5 marker:text-white/40">
          <li>
            <strong className="block font-semibold text-white/90">Full-stack development</strong>
            Built Next.js and React interfaces and developed REST APIs with Node.js,
            NestJS, and Express.js. Used TypeScript across the stack.
          </li>
          <li>
            <strong className="block font-semibold text-white/90">Databases and access control</strong>
            Integrated PostgreSQL and MongoDB for relational and document data.
            Implemented JWT authentication and role-based access control.
          </li>
          <li>
            <strong className="block font-semibold text-white/90">Deployment and storage</strong>
            Deployed multiple web apps on Hostinger and DigitalOcean and used
            Amazon S3 for application storage.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 2,
    title: "Backend Engineer - Master n Masters",
    desc: (
      <p>
        Developed and maintained Backend Services using <span className="text-white font-medium">Node.js and TypeScript</span>, applying Clean Architecture and microservices principles. Created <span className="text-white font-medium">backend APIs for a mobile game</span> ensuring seamless data sync. Designed secure RESTful APIs supporting web applications, and managed <span className="text-white font-medium">data validation for student, school, and admin portals</span>. Integrated third-party services like <span className="text-white font-medium">Razorpay and Google Auth</span>.
      </p>
    ),
  }
];
