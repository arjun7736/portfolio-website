"use client";

import { cn } from "@/utils/cn";
import { motion } from "framer-motion";

const technologies = [
  "Node.js",
  "TypeScript",
  "JavaScript",
  "React.js",
  "Next.js",
  "MongoDB",
  "GraphQL",
];

const seccondRowTech = [
  "REST",
  "WebSockets",
  "Docker",
  "AWS",
  "Linux",
  "Ollama (Local LLM)",
  "Redis",
];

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
        "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 md:grid-row-7 gap-4 lg:gap-8 mx-auto",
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
  img,
  imgClassName,
  titleClassName,
  spareImg,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  id?: number;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
}) => {
  return (
    <div
      className={cn(
        "row-span-1 relative overflow-hidden rounded-3xl border border-white-300/10 group/bento transition duration-300 shadow-none justify-between flex flex-col space-y-4 bg-black-200 hover:border-purple/30 hover:shadow-[0_0_30px_rgba(147,51,234,0.1)]",
        className,
      )}
    >
      <div className={`${id === 6 && "flex justify-center"} h-full`}>
        <div className="w-full h-full absolute">
          {img && (
            <img
              src={img}
              alt={img}
              className={cn(
                imgClassName,
                "object-cover object-center ",
                id === 1 && "opacity-40 grayscale mix-blend-luminosity",
              )}
            />
          )}
        </div>
        <div
          className={`absolute right-0 -bottom-5 ${
            id === 5 && "w-full opacity-80"
          } `}
        >
          {spareImg && (
            <img
              src={spareImg}
              alt={spareImg}
              className="object-cover object-center w-full h-full"
            />
          )}
        </div>
        {id === 6 && (
          <div className="absolute z-50 inset-0 flex items-center justify-center text-white font-bold px-4 pointer-events-none text-3xl text-center md:text-4xl lg:text-7xl"></div>
        )}

        <div
          className={cn(
            titleClassName,
            "group-hover/bento:translate-x-2 transition duration-300 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10",
          )}
        >
          <div className="font-sans font-medium md:max-w-32 tracking-wider text-xs lg:text-sm text-purple z-10 uppercase mb-2">
            {description}
          </div>
          <div
            className={`font-sans text-lg lg:text-3xl max-w-96 font-medium z-10 text-white-100 tracking-tight leading-snug`}
          >
            {title}
          </div>

          {id === 2 && (
            <div className="mt-5 relative h-full w-full">
              <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/World_map_-_low_resolution.svg/1200px-World_map_-_low_resolution.svg.png')] bg-cover opacity-10 filter invert" />
              <div className="flex gap-2 absolute top-10 left-10">
                <span className="px-4 py-1.5 bg-white-100/5 backdrop-blur-md rounded-full text-xs font-medium text-white-200 border border-white-300/10 shadow-sm shadow-purple/10">
                  USA
                </span>
                <span className="px-4 py-1.5 bg-white-100/5 backdrop-blur-md rounded-full text-xs font-medium text-white-200 border border-white-300/10 shadow-sm shadow-purple/10">
                  Russia
                </span>
              </div>
              <div className="flex gap-2 absolute bottom-10 right-10">
                <span className="px-4 py-1.5 bg-white-100/5 backdrop-blur-md rounded-full text-xs font-medium text-white-200 border border-white-300/10 shadow-sm shadow-purple/10">
                  Germany
                </span>
              </div>
            </div>
          )}

          {id === 3 && (
            <div className="flex gap-2 lg:gap-4 w-fit absolute -right-3 lg:-right-2 h-full overflow-hidden mask-[linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] py-4">
              <div className="flex flex-col gap-3 md:gap-3 lg:gap-4">
                <motion.div
                  animate={{
                    y: [0, -400],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="flex flex-col gap-3 md:gap-3 lg:gap-4"
                >
                  {technologies.map((item, i) => (
                    <span
                      key={i}
                      className="py-2.5 px-4 text-xs font-medium lg:text-sm opacity-50 
                      lg:opacity-100 rounded-xl text-center bg-white-100/5 text-white-200 border border-white-300/10 shadow-sm"
                    >
                      {item}
                    </span>
                  ))}
                  {/* Duplicate for infinite loop */}
                  {technologies.map((item, i) => (
                    <span
                      key={`dup-${i}`}
                      className="py-2.5 px-4 text-xs font-medium lg:text-sm opacity-50 
                      lg:opacity-100 rounded-xl text-center bg-white-100/5 text-white-200 border border-white-300/10 shadow-sm"
                    >
                      {item}
                    </span>
                  ))}
                </motion.div>
              </div>
              <div className="flex flex-col gap-3 md:gap-3 lg:gap-4 mt-10">
                <motion.div
                  animate={{
                    y: [-400, 0],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="flex flex-col gap-3 md:gap-3 lg:gap-4"
                >
                  {seccondRowTech.map((item, i) => (
                    <span
                      key={i}
                      className="py-2.5 px-4 text-xs font-medium lg:text-sm opacity-50 
                      lg:opacity-100 rounded-xl text-center bg-white-100/5 text-white-200 border border-white-300/10 shadow-sm"
                    >
                      {item}
                    </span>
                  ))}
                  {/* Duplicate for infinite loop */}
                  {seccondRowTech.map((item, i) => (
                    <span
                      key={`dup-${i}`}
                      className="py-2.5 px-4 text-xs font-medium lg:text-sm opacity-50 
                      lg:opacity-100 rounded-xl text-center bg-white-100/5 text-white-200 border border-white-300/10 shadow-sm"
                    >
                      {item}
                    </span>
                  ))}
                </motion.div>
              </div>
            </div>
          )}

          {id === 5 && (
            <div className="mt-5 relative w-full h-full">
              <div className="absolute top-0 right-0 p-5 bg-black-300/50 backdrop-blur-md border border-white-300/10 rounded-xl overflow-hidden shadow-2xl scale-75 origin-top-right group-hover/bento:scale-90 transition-transform duration-500">
                <pre className="text-[10px] md:text-sm text-white-300 font-mono leading-relaxed">
                  <code>
                    {`1  // Importing a single module
2  import moduleName from
3  'modulePath';
4
5  // Importing multiple modules
6  import { module1, module2 } from
7  'modulePath';`}
                  </code>
                </pre>
              </div>
            </div>
          )}

          {id === 6 && (
            <div className="mt-4 relative flex justify-center w-full">
              <button className="relative group inline-flex h-12 w-full max-w-sm items-center justify-center rounded-lg bg-white-100/10 px-8 py-2 text-sm font-medium text-white-100 backdrop-blur-3xl border border-white-300/20 transition-all duration-300 hover:bg-white-100/20 hover:border-purple/50 focus:outline-none focus:ring-2 focus:ring-purple gap-3">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform group-hover:scale-110"
                >
                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                </svg>
                <span>Copy email address</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
