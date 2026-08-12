"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/utils/cn";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
}) => {
  const navRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll();

  const [visible, setVisible] = useState(true);
  const [activeLink, setActiveLink] = useState(navItems[0]?.link ?? "");

  const getScrollOffset = () => {
    const navBottom = navRef.current?.getBoundingClientRect().bottom ?? 96;
    return navBottom + 16;
  };

  const getSectionId = (link: string) => {
    if (!link.startsWith("#")) {
      return null;
    }
    return link.slice(1);
  };

  const scrollToSection = (link: string) => {
    const sectionId = getSectionId(link);
    if (!sectionId) {
      window.location.assign(link);
      return;
    }

    const section = document.getElementById(sectionId);
    if (!section) {
      return;
    }

    const top = section.getBoundingClientRect().top + window.scrollY - getScrollOffset();
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    setActiveLink(link);

    const cleanUrl = `${window.location.pathname}${window.location.search}`;
    window.history.replaceState(null, "", cleanUrl);
  };

  useEffect(() => {
    if (!navItems.length) {
      return;
    }

    const updateActiveFromScroll = () => {
      const threshold = window.scrollY + getScrollOffset() + 4;
      let current = navItems[0]?.link ?? "";

      navItems.forEach((item) => {
        const sectionId = getSectionId(item.link);
        if (!sectionId) {
          return;
        }

        const section = document.getElementById(sectionId);
        if (!section) {
          return;
        }

        if (section.offsetTop <= threshold) {
          current = item.link;
        }
      });

      setActiveLink(current);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    window.addEventListener("resize", updateActiveFromScroll);

    return () => {
      window.removeEventListener("scroll", updateActiveFromScroll);
      window.removeEventListener("resize", updateActiveFromScroll);
    };
  }, [navItems]);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const previous = scrollYProgress.getPrevious() ?? 0;
      const direction = current - previous;

      if (scrollYProgress.get() < 0.05) {
        setVisible(true);
      } else {
        if (direction < 0) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
        ref={navRef}
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn(
          "flex max-w-fit fixed top-10 inset-x-0 mx-auto border border-white/10 rounded-full bg-white/5 backdrop-blur-md shadow-2xl z-[5000] px-8 py-4 items-center justify-center space-x-8",
          className
        )}
      >
        {navItems.map((navItem, idx) => (
          <button
            key={`link=${idx}`}
            type="button"
            onClick={() => scrollToSection(navItem.link)}
            className={cn(
              "relative items-center flex flex-col space-y-1 transition-colors duration-300",
              activeLink === navItem.link ? "text-white" : "text-white/40 hover:text-white"
            )}
          >
            <span className="block sm:hidden">{navItem.icon}</span>
            <span className="hidden sm:block text-xs uppercase tracking-widest font-bold cursor-pointer">{navItem.name}</span>
          </button>
        ))}
      </motion.div>
    </AnimatePresence>
  );
};
