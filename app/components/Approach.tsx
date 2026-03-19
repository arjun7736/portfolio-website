"use client";

import React from "react";

const Approach = () => {
  return (
    <section className="w-full py-20">
      <h1 className="heading text-center text-4xl lg:text-5xl font-bold mb-16 tracking-tight text-white-100">
        My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-light to-purple">
          approach
        </span>
      </h1>
      <div className="my-20 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-10 max-w-7xl mx-auto px-4">
        <Card
          title="Planning & Strategy"
          icon={<PhaseBadge order="01" label="Phase 1" />}
          description="We'll collaborate to map out your website's goals, target audience, and key functionalities. We'll discuss things like site structure, navigation, and content requirements."
        />
        <Card
          title="Development Update"
          icon={<PhaseBadge order="02" label="Phase 2" />}
          description="Once we agree on the plan, I cue my lofi playlist and dive into coding. From initial sketches to polished code, I keep you updated every step of the way."
        />
        <Card
          title="Testing & Launch"
          icon={<PhaseBadge order="03" label="Phase 3" />}
          description="This is where the magic happens! Based on the approved design, I'll translate everything into functional code, building your website from the ground up."
        />
      </div>
    </section>
  );
};

const Card = ({
  title,
  icon,
  children,
  description,
}: {
  title: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  description: string;
}) => {
  return (
    <div className="group relative border border-white-300/10 flex flex-col items-center max-w-sm w-full mx-auto p-8 h-[24rem] bg-black-200 rounded-3xl hover:border-purple/30 transition-all duration-500 hover:shadow-[0_0_40px_rgba(147,51,234,0.1)] overflow-hidden">
      
      {/* Decorative corners */}
      <span className="absolute top-4 left-4 w-2 h-2 rounded-full bg-white-300/20 group-hover:bg-purple/50 transition-colors" />
      <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-white-300/20 group-hover:bg-purple/50 transition-colors" />
      <span className="absolute bottom-4 left-4 w-2 h-2 rounded-full bg-white-300/20 group-hover:bg-purple/50 transition-colors" />
      <span className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-white-300/20 group-hover:bg-purple/50 transition-colors" />
      
      <div className="relative z-20 flex flex-col items-center h-full w-full">
        {/* Phase Badge */}
        <div className="mb-auto mt-4 transition-transform duration-500 group-hover:-translate-y-2">
          {icon}
        </div>
        
        {/* Content Reveal Area */}
        <div className="flex flex-col items-center text-center mt-auto w-full transition-all duration-500 transform group-hover:-translate-y-4">
          <h2 className="text-white-100 text-2xl font-bold tracking-tight mb-4 group-hover:text-purple-light transition-colors">
            {title}
          </h2>
          <p className="text-sm lg:text-base text-white-300 text-center leading-relaxed font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 h-0 group-hover:h-auto overflow-hidden">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

const PhaseBadge = ({ order, label }: { order: string; label: string }) => {
  return (
    <div className="flex flex-col items-center">
      <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white-300/50 to-white-300/10 mb-2">
        {order}
      </span>
      <span className="px-4 py-1.5 rounded-full bg-white-100/5 backdrop-blur-md border border-white-300/10 text-xs uppercase tracking-widest text-purple font-medium">
        {label}
      </span>
    </div>
  );
};

export default Approach;
