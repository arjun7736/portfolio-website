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
          "flex max-w-fit fixed top-10 inset-x-0 mx-auto border border-white/20 rounded-full bg-black-100 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] z-5000 px-10 py-5 items-center justify-center space-x-4",
          className
        )}
      >
        {navItems.map((navItem, idx) => (
          <button
            key={`link=${idx}`}
            type="button"
            onClick={() => scrollToSection(navItem.link)}
            className={cn(
              "relative text-neutral-50 items-center flex flex-col space-y-1 hover:text-neutral-300"
            )}
          >
            <span className="block sm:hidden">{navItem.icon}</span>
            <span className="hidden sm:block text-sm cursor-pointer">{navItem.name}</span>
            {activeLink === navItem.link && (
              <span className="w-1 h-1 bg-white rounded-full absolute -bottom-2" />
            )}
          </button>
        ))}
      </motion.div>
    </AnimatePresence>
  );
};
