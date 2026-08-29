"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";

export const MagicDot = () => {
  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, { stiffness: 60, damping: 20 });

  const x = useMotionValue(-1000); // Start offscreen
  const y = useMotionValue(-1000);
  const isArrow = useMotionValue(0);

  const [targets, setTargets] = useState<any[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  const updatePosition = (
    latestSmooth: number,
    rawScroll: number,
    currentTargets: any[],
  ) => {
    if (currentTargets.length === 0) return;

    let startIndex = 0;
    let endIndex = currentTargets.length - 1;

    for (let i = 0; i < currentTargets.length - 1; i++) {
      if (
        latestSmooth >= currentTargets[i].scrollY &&
        latestSmooth <= currentTargets[i + 1].scrollY
      ) {
        startIndex = i;
        endIndex = i + 1;
        break;
      } else if (latestSmooth > currentTargets[i + 1].scrollY) {
        startIndex = i + 1;
        endIndex = Math.min(i + 2, currentTargets.length - 1);
      }
    }

    const start = currentTargets[startIndex];
    const end = currentTargets[endIndex];

    if (start === end || latestSmooth <= start.scrollY) {
      x.set(start.x);
      y.set(start.y - rawScroll);
      isArrow.set(start.isArrow);
      return;
    }

    if (latestSmooth >= currentTargets[currentTargets.length - 1].scrollY) {
      const last = currentTargets[currentTargets.length - 1];
      x.set(last.x);
      y.set(last.y - rawScroll);
      isArrow.set(last.isArrow);
      return;
    }

    const progress =
      (latestSmooth - start.scrollY) / (end.scrollY - start.scrollY);

    const currentAbsoluteX = start.x + (end.x - start.x) * progress;
    let currentAbsoluteY = start.y + (end.y - start.y) * progress;

    if (end.isBounce) {
      const bounceHeight = 50;
      const arc = Math.sin(progress * Math.PI) * bounceHeight;
      currentAbsoluteY -= arc;
    }

    x.set(currentAbsoluteX);
    y.set(currentAbsoluteY - rawScroll);

    const arrowProgress =
      start.isArrow + (end.isArrow - start.isArrow) * progress;
    isArrow.set(arrowProgress);

    // Apply squish effect to targets based on smoothed scroll proximity
    currentTargets.forEach((t) => {
      if (t.id) {
        const el = document.getElementById(t.id);
        if (el) {
          const dist = Math.abs(latestSmooth - t.scrollY);
          const isTechStack = t.id.startsWith("tech-stack-");

          if (dist < 40) {
            const intensity = 1 - dist / 40;
            // Squish down and scale slightly
            el.style.transform = `translateY(${intensity * 10}px) scale(${1 - intensity * (isTechStack ? 0.1 : 0.05)})`;

            if (isTechStack) {
              el.style.backgroundColor = `rgba(255,255,255, ${0.05 + intensity * 0.3})`;
              el.style.borderColor = `rgba(255,255,255, ${0.1 + intensity * 0.5})`;
            }
            el.style.transition = "none"; // Instant reaction while near
          } else {
            el.style.transform = `translateY(0px) scale(1)`;
            if (isTechStack) {
              el.style.backgroundColor = "";
              el.style.borderColor = "";
            }
            el.style.transition =
              "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)"; // Bouncy recovery
          }
        }
      }
    });
  };

  useEffect(() => {
    const calculateTargets = () => {
      const getCenter = (el: HTMLElement) => {
        const rect = el.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2,
          y: rect.top + window.scrollY + rect.height / 2,
        };
      };

      const newTargets = [];

      const startEl = document.getElementById("magic-dot-start");
      if (startEl) {
        newTargets.push({
          ...getCenter(startEl),
          scrollY: 0,
          isBounce: false,
          isArrow: 0,
        });
      }

      const aboutEl = document.getElementById("about-me-heading");
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect();
        const absoluteTop = rect.top + window.scrollY;
        newTargets.push({
          id: "about-me-heading",
          x: rect.left + rect.width / 2,
          y: absoluteTop,
          scrollY: absoluteTop - window.innerHeight / 2,
          isBounce: true,
          isArrow: 0,
        });
      }

      for (let i = 0; i < 12; i++) {
        const techEl = document.getElementById(`tech-stack-${i}`);
        if (techEl) {
          const rect = techEl.getBoundingClientRect();
          const absoluteTop = rect.top + window.scrollY;
          newTargets.push({
            id: `tech-stack-${i}`,
            x: rect.left + rect.width / 2,
            y: absoluteTop,
            scrollY: absoluteTop - window.innerHeight / 2 + i * 20, // Slightly wider gap for spring target
            isBounce: true,
            isArrow: 0,
          });
        }
      }

      const workEl = document.getElementById("selected-work-heading");
      if (workEl) {
        const rect = workEl.getBoundingClientRect();
        const absoluteTop = rect.top + window.scrollY;
        newTargets.push({
          id: "selected-work-heading",
          x: rect.left + rect.width / 2,
          y: absoluteTop,
          scrollY: absoluteTop - window.innerHeight / 2,
          isBounce: true,
          isArrow: 0,
        });
      }

      for (let i = 0; i < 6; i++) {
        const projEl = document.getElementById(`project-title-${i}`);
        if (projEl) {
          const rect = projEl.getBoundingClientRect();
          const absoluteTop = rect.top + window.scrollY;
          newTargets.push({
            id: `project-title-${i}`,
            x: rect.left + rect.width / 2,
            y: absoluteTop,
            scrollY: absoluteTop - window.innerHeight / 2,
            isBounce: true,
            isArrow: 0,
          });
        }
      }



      const expEl = document.getElementById("experience-heading");
      if (expEl) {
        const rect = expEl.getBoundingClientRect();
        const absoluteTop = rect.top + window.scrollY;
        newTargets.push({
          id: "experience-heading",
          x: rect.left + rect.width / 2,
          y: absoluteTop,
          scrollY: absoluteTop - window.innerHeight / 2,
          isBounce: true,
          isArrow: 0,
        });
      }

      const footerEl = document.getElementById("footer-button");
      if (footerEl) {
        const rect = footerEl.getBoundingClientRect();
        const absoluteTop = rect.top + window.scrollY;
        newTargets.push({
          x: rect.right + 60,
          y: absoluteTop + rect.height / 2,
          scrollY: absoluteTop - window.innerHeight / 1.5,
          isBounce: false,
          isArrow: 1,
        });
      }

      newTargets.sort((a, b) => a.scrollY - b.scrollY);
      setTargets(newTargets);

      updatePosition(window.scrollY, window.scrollY, newTargets);
      setIsInitialized(true);
    };

    calculateTargets();
    window.addEventListener("resize", calculateTargets);
    setTimeout(calculateTargets, 1000);

    return () => window.removeEventListener("resize", calculateTargets);
  }, []);

  useEffect(() => {
    // Listen to smoothScroll for the progress, but get instantaneous raw scroll for Y offset
    return smoothScroll.on("change", (latestSmooth) => {
      const rawScroll = scrollY.get();
      updatePosition(latestSmooth, rawScroll, targets);
    });
  }, [smoothScroll, scrollY, targets]);

  const arrowOpacity = useTransform(isArrow, [0, 0.8, 1], [0, 0, 1]);
  const width = useTransform(isArrow, [0, 1], [12, 64]);
  const height = useTransform(isArrow, [0, 1], [12, 64]);
  const borderRadius = useTransform(isArrow, [0, 1], ["50%", "50%"]);
  const bg = useTransform(
    isArrow,
    [0, 1],
    ["rgba(255, 255, 255, 0.5)", "rgba(255, 255, 255, 1)"],
  );

  if (!isInitialized) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999]">
      <motion.div
        style={{
          x: x,
          y: y,
          translateX: "-50%",
          translateY: "-50%",
          width,
          height,
          borderRadius,
          backgroundColor: bg,
        }}
        className="absolute flex items-center justify-center transition-shadow duration-300"
      >
        <motion.div
          style={{ opacity: arrowOpacity }}
          className="flex items-center justify-center"
        >
          <FaArrowRight className="text-black text-2xl" />
        </motion.div>
      </motion.div>
    </div>
  );
};
