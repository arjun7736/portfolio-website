import React from "react";

const Approach = () => {
  return (
    <section className="w-full py-20">
      <h1 className="heading text-center text-4xl lg:text-5xl font-bold">
        My <span className="text-purple">approach</span>
      </h1>
      <div className="my-20 flex flex-col lg:flex-row items-center justify-center gap-4">
        <Card
          title="Planning & Strategy"
          icon={<PhaseIcon order="Phase 1" />}
          description="We'll collaborate to map out your website's goals, target audience, and key functionalities. We'll discuss things like site structure, navigation, and content requirements."
        />
        <Card
          title="Development & Progress Update"
          icon={<PhaseIcon order="Phase 2" />}
          description="Once we agree on the plan, I cue my lofi playlist and dive into coding. From initial sketches to polished code, I keep you updated every step of the way."
        />
        <Card
          title="Development & Launch"
          icon={<PhaseIcon order="Phase 3" />}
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
    <div className="border border-white/10 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-4 relative h-120 glassmorphism rounded-3xl">
      <div className="absolute top-3 left-3 text-white-100 opacity-30">+</div>
      <div className="absolute top-3 right-3 text-white-100 opacity-30">+</div>
      <div className="absolute bottom-3 left-3 text-white-100 opacity-30">+</div>
      <div className="absolute bottom-3 right-3 text-white-100 opacity-30">+</div>

      <div className="relative z-20">
        <div className="text-center group-hover/canvas-card:-translate-y-4 transition duration-200">
          {icon}
        </div>
        <h2 className="text-white text-3xl opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4 font-bold group-hover/canvas-card:-translate-y-2 transition duration-200 text-center">
          {title}
        </h2>
        <p className="text-sm text-white opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-white-100 mt-4 group-hover/canvas-card:-translate-y-2 transition duration-200 text-center">
          {description}
        </p>
      </div>
    </div>
  );
};

const PhaseIcon = ({ order }: { order: string }) => {
  return (
    <div>
      <button className="relative inline-flex h-12 overflow-hidden rounded-full p-px focus:outline-none">
        <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
        <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-10 py-1 text-2xl font-bold text-white backdrop-blur-3xl">
          {order}
        </span>
      </button>
    </div>
  );
};

export default Approach;
