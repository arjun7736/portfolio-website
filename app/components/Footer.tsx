import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import { FaGithub, FaTwitter, FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="w-full pt-20 pb-10 relative overflow-hidden" id="contact">
      {/* Background elegant gradient/noise */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden flex items-end justify-center">
        <div className="absolute bottom-0 w-[150%] h-[100%] bg-[radial-gradient(ellipse_at_bottom,_var(--color-purple-dark)_0%,_transparent_60%)] opacity-20 blur-[100px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <h1 className="heading lg:max-w-[45vw] text-center text-4xl lg:text-5xl font-bold text-white-100 tracking-tight leading-tight">
          Ready to take <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-light to-purple">your</span> digital
          presence to the next level?
        </h1>
        <p className="text-white-300 md:mt-10 my-6 text-center text-base lg:text-lg max-w-2xl font-light">
          Reach out to me today and let&apos;s discuss how I can help you
          achieve your goals with state-of-the-art web technologies.
        </p>
        
        <a href="mailto:contact@jsmastery.pro" className="group mt-6">
          <button className="relative inline-flex h-14 items-center justify-center rounded-lg bg-white-100/10 px-8 py-2 text-sm font-medium text-white-100 backdrop-blur-3xl border border-white-300/20 transition-all duration-300 hover:bg-white-100/20 hover:border-purple/50 focus:outline-none focus:ring-2 focus:ring-purple gap-3 shadow-[0_0_20px_rgba(147,51,234,0.1)] hover:shadow-[0_0_30px_rgba(147,51,234,0.3)]">
            <span>Contact Me Now</span>
            <FaArrowRight className="transition-transform group-hover:translate-x-1 text-purple" />
          </button>
        </a>
      </div>
      
      <div className="relative z-10 flex mt-20 md:flex-row flex-col justify-between items-center px-6 lg:px-10 border-t border-white-300/10 pt-8 max-w-7xl mx-auto">
        <p className="md:text-base text-sm font-light text-white-300">
          Copyright © 2026 Arjun
        </p>

        <div className="flex items-center gap-4 mt-6 md:mt-0">
          {socialMedia.map((info) => (
            <a
              key={info.id}
              href="#"
              className="w-10 h-10 cursor-pointer flex justify-center items-center bg-white-100/5 backdrop-blur-lg rounded-lg border border-white-300/10 hover:border-purple/50 hover:bg-white-100/10 transition-all duration-300 text-white-200 hover:text-purple-light"
            >
              {info.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;

const socialMedia = [
  {
    id: 1,
    icon: <FaInstagram className="text-lg" />,
  },
  {
    id: 2,
    icon: <FaTwitter className="text-lg" />,
  },
  {
    id: 3,
    icon: <FaGithub className="text-lg" />,
  },
  {
    id: 4,
    icon: <FaWhatsapp className="text-lg" />,
  },
  {
    id: 5,
    icon: <FaLinkedin className="text-lg" />,
  },
];
