import React from "react";
import { cn } from "@/utils/cn";

const Experience = () => {
  return (
    <div className="py-20 w-full" id="experience">
      <h1 className="heading text-center text-4xl lg:text-5xl font-bold mb-16 tracking-tight text-white-100">
        My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-light to-purple">
          work experience
        </span>
      </h1>

      <div className="w-full mt-12 grid lg:grid-cols-2 grid-cols-1 gap-8 max-w-7xl mx-auto px-4 sm:px-6">
        {workExperience.map((card) => (
          <div
            key={card.id}
            className="group relative flex-1 text-white border border-white-300/10 bg-black-200 p-6 lg:p-10 rounded-3xl hover:border-purple/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(147,51,234,0.05)] overflow-hidden"
          >
            {/* Background glowing effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple/0 via-purple/10 to-purple/0 opacity-0 group-hover:opacity-100 transition duration-500 blur-xl pointer-events-none" />
            
            <div className="relative z-10 flex lg:flex-row flex-col lg:items-center gap-6 md:gap-8">
              <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-2xl bg-white-100/5 backdrop-blur-md border border-white-300/10 shadow-sm p-3">
                <img
                  src={card.thumbnail}
                  alt={card.title}
                  className="w-full h-full object-contain"
                />
              </div>
              
              <div className="flex-1">
                <h1 className="text-start text-xl md:text-2xl font-bold text-white-100 tracking-tight group-hover:text-purple-light transition-colors duration-300">
                  {card.title}
                </h1>
                <p className="text-start text-white-300 mt-3 font-normal leading-relaxed text-sm lg:text-base">
                  {card.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;

const workExperience = [
  {
    id: 1,
    title: "Frontend Engineer Intern",
    desc: "Assisted in the development of a web-based platform using React.js, enhancing interactivity and performance.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Mobile App Dev - JSM Tech",
    desc: "Designed and developed mobile app for both iOS & Android platforms using React Native, achieving a 5-star rating.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Freelance App Dev Project",
    desc: "Led the dev of a mobile app for a client, from initial consultation to final deployment on app stores.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "Lead Frontend Developer",
    desc: "Developed and maintained user-facing features using modern frontend technologies. Architected scalable CSS.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];
