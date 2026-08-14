"use client";

import React from "react";
import { FaGithub, FaTwitter, FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="w-full pt-20 pb-10 bg-black text-white" id="contact">
      <div className="max-w-[89vw] md:max-w-4xl lg:max-w-[80vw] mx-auto flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center w-full mb-20"
        >
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter uppercase leading-none mb-8">
            Let&apos;s <span className="text-white/40">Work</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto mb-12">
            Have a project in mind? Let&apos;s build something extraordinary together.
          </p>
          
          <a href="mailto:arjunvengassery123@gmail.com" className="inline-block group">
            <button id="footer-button" className="relative inline-flex h-16 items-center justify-center rounded-full bg-white px-12 py-4 text-lg font-bold uppercase tracking-widest text-black transition-transform hover:scale-105 focus:outline-none">
              Get in Touch
            </button>
          </a>
        </motion.div>
        
        <div className="w-full flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-10">
          <p className="text-sm font-light text-white/40 uppercase tracking-widest mb-6 md:mb-0">
            © 2026 Arjun V. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {socialMedia.map((info) => (
              <a
                key={info.id}
                href={info.link}
                className="text-white/40 hover:text-white transition-colors duration-300"
              >
                {info.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

const socialMedia = [
  { id: 1, icon: <FaInstagram className="text-2xl" /> ,link:"https://www.instagram.com/i.am._arjun?igsh=ZDJmMjh6M3QyMjdj"},
  { id: 3, icon: <FaGithub className="text-2xl" /> ,link:"https://github.com/arjun7736"},
  { id: 4, icon: <FaWhatsapp className="text-2xl" /> ,link:"https://wa.me/+917736526154"},
  { id: 5, icon: <FaLinkedin className="text-2xl" /> ,link:"https://www.linkedin.com/in/arjun-vengassery/"},
];
