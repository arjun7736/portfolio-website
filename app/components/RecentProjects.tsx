"use client";

import React from "react";
import { FaArrowRight } from "react-icons/fa6";

const RecentProjects = () => {
  return (
    <div className="py-20 w-full" id="projects">
      <h1 className="heading text-center text-4xl lg:text-5xl font-bold mb-16 tracking-tight text-white-100">
        A curated selection of{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-light to-purple">
          recent work
        </span>
      </h1>
      <div className="flex flex-wrap items-center justify-center gap-10 mt-10">
        {projects.map((item) => (
          <div
            className="group relative flex flex-col w-full sm:w-[500px] lg:w-[550px] rounded-3xl bg-black-200 border border-white-300/10 p-6 hover:border-purple/30 transition-all duration-500 hover:shadow-[0_0_40px_rgba(147,51,234,0.1)]"
            key={item.id}
          >
            <div className="relative w-full h-[250px] sm:h-[300px] overflow-hidden rounded-2xl mb-6 bg-black-300/50 flex items-center justify-center">
              <div
                className="absolute inset-0 w-full h-full bg-cover bg-center opacity-30 group-hover:opacity-50 transition-opacity duration-500"
                style={{ backgroundImage: "url(/bg.png)" }}
              />
              <img
                src={item.img}
                alt={item.title}
                className="z-10 w-[85%] h-[85%] object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-2xl"
              />
            </div>

            <h2 className="font-bold text-xl lg:text-2xl text-white-100 tracking-tight mb-3 line-clamp-1 group-hover:text-purple-light transition-colors duration-300">
              {item.title}
            </h2>

            <p className="text-white-300 text-sm lg:text-base mb-8 line-clamp-2 leading-relaxed font-light">
              {item.des}
            </p>

            <div className="flex items-center justify-between mt-auto w-full pt-4 border-t border-white-300/10">
              <div className="flex items-center">
                {item.iconLists.map((icon, index) => (
                  <div
                    key={index}
                    className="border border-white-300/20 rounded-full bg-black-200 w-10 h-10 flex items-center justify-center relative shadow-sm"
                    style={{
                      transform: `translateX(-${10 * index}px)`,
                      zIndex: 10 - index,
                    }}
                  >
                    <img src={icon} alt="tech icon" className="p-2 w-full h-full object-contain" />
                  </div>
                ))}
              </div>

              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="flex justify-center items-center gap-2 group/btn"
              >
                <p className="text-sm md:text-base font-medium text-purple group-hover/btn:text-purple-light transition-colors">
                  Live Preview
                </p>
                <FaArrowRight className="text-purple group-hover/btn:text-purple-light group-hover/btn:translate-x-1 transition-all" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentProjects;

const projects = [
  {
    id: 1,
    title: "3D Solar System Planets to Explore",
    des: "Explore the wonders of our solar system with this captivating 3D simulation of the planets using Three.js.",
    img: "/p1.svg",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/fm.svg"],
    link: "https://github.com/adrianhajdin/project_3d_developer_portfolio",
  },
  {
    id: 2,
    title: "Yoom - Video Conferencing App",
    des: "Simplify your video conferencing experience with Yoom. Seamlessly connect with colleagues and friends.",
    img: "/p2.svg",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/stream.svg", "/c.svg"],
    link: "https://github.com/adrianhajdin/zoom-clone",
  },
  {
    id: 3,
    title: "AI Image SaaS - Canva Application",
    des: "A REAL Software-as-a-Service app with AI features and a payments and credits system using the latest tech stack.",
    img: "/p3.svg",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/c.svg"],
    link: "https://github.com/adrianhajdin/imaginify",
  },
  {
    id: 4,
    title: "Animated Apple Iphone 3D Website",
    des: "Recreated the Apple iPhone 15 Pro website, combining GSAP animations and Three.js 3D effects..",
    img: "/p4.svg",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.svg"],
    link: "https://github.com/adrianhajdin/iphone",
  },
];
