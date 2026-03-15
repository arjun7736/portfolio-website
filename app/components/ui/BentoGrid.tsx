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
        "row-span-1 relative overflow-hidden rounded-3xl border border-white/10 group/bento hover:shadow-xl transition duration-200 shadow-none justify-between flex flex-col space-y-4",
        className,
      )}
      style={{
        background: "rgb(4,7,29)",
        backgroundColor:
          "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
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
                id === 1 && "opacity-50",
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
            "group-hover/bento:translate-x-2 transition duration-200 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10",
          )}
        >
          <div className="font-sans font-extralight md:max-w-32 md:text-xs lg:text-base text-[#C1C2D3] z-10">
            {description}
          </div>
          <div
            className={`font-sans text-lg lg:text-2xl max-w-96 font-bold z-10`}
          >
            {title}
          </div>

          {id === 2 && (
            <div className="mt-5 relative h-full w-full">
              <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/World_map_-_low_resolution.svg/1200px-World_map_-_low_resolution.svg.png')] bg-cover opacity-20" />
              <div className="flex gap-2 absolute top-10 left-10">
                <span className="px-3 py-1 bg-[#10132E] rounded-full text-xs border border-white/10">
                  USA
                </span>
                <span className="px-3 py-1 bg-[#10132E] rounded-full text-xs border border-white/10">
                  Russia
                </span>
              </div>
              <div className="flex gap-2 absolute bottom-10 right-10">
                <span className="px-3 py-1 bg-[#10132E] rounded-full text-xs border border-white/10">
                  Germany
                </span>
              </div>
            </div>
          )}

          {id === 3 && (
            <div className="flex gap-1 lg:gap-5 w-fit absolute -right-3 lg:-right-2 h-full overflow-hidden">
              <div className="flex flex-col gap-3 md:gap-3 lg:gap-8">
                <motion.div
                  animate={{
                    y: [0, -400],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="flex flex-col gap-3 md:gap-3 lg:gap-8"
                >
                  {technologies.map((item, i) => (
                    <span
                      key={i}
                      className="lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50 
                      lg:opacity-100 rounded-lg text-center bg-[#10132E] border border-white/10"
                    >
                      {item}
                    </span>
                  ))}
                  {/* Duplicate for infinite loop */}
                  {technologies.map((item, i) => (
                    <span
                      key={`dup-${i}`}
                      className="lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50 
                      lg:opacity-100 rounded-lg text-center bg-[#10132E] border border-white/10"
                    >
                      {item}
                    </span>
                  ))}
                </motion.div>
                <span className="lg:py-4 lg:px-3 py-2 px-3 rounded-lg text-center bg-[#10132E]"></span>
              </div>
              <div className="flex flex-col gap-3 md:gap-3 lg:gap-8">
                <span className="lg:py-4 lg:px-3 py-2 px-3 rounded-lg text-center bg-[#10132E]"></span>
                <motion.div
                  animate={{
                    y: [-400, 0],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="flex flex-col gap-3 md:gap-3 lg:gap-8"
                >
                  {seccondRowTech.map((item, i) => (
                    <span
                      key={i}
                      className="lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50 
                      lg:opacity-100 rounded-lg text-center bg-[#10132E] border border-white/10"
                    >
                      {item}
                    </span>
                  ))}
                  {/* Duplicate for infinite loop */}
                  {seccondRowTech.map((item, i) => (
                    <span
                      key={`dup-${i}`}
                      className="lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50 
                      lg:opacity-100 rounded-lg text-center bg-[#10132E] border border-white/10"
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
              <div className="absolute top-0 right-0 p-5 bg-[#10132E] border border-white/10 rounded-xl overflow-hidden shadow-2xl scale-75 origin-top-right">
                <pre className="text-[10px] md:text-sm text-[#C1C2D3] leading-[1.6]">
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
            <div className="mt-5 relative flex justify-center">
              <button className="bg-[#161A31] px-7 py-2 rounded-lg text-white text-sm font-medium hover:bg-[#1C213E] transition-colors border border-white/10 flex items-center gap-2">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                </svg>
                Copy my email address
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
