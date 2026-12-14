"use client";

import { useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import {
  getLoaderServerSnapshot,
  getLoaderSnapshot,
  subscribeLoaderState,
} from "@/components/loader/loader-state";

interface RevealProps {
  children: ReactNode;
  variant?: "mask" | "fade";
  trigger?: "viewport" | "mount" | "ready";
  delay?: number;
  duration?: number;
  offsetY?: number;
  className?: string;
}

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

interface ResolvedRevealProps {
  children: ReactNode;
  variant: "mask" | "fade";
  delay: number;
  duration: number;
  offsetY: number;
  className: string;
  prefersReducedMotion: boolean;
}

function ReadyReveal({
  children,
  variant,
  delay,
  duration,
  offsetY,
  className,
  prefersReducedMotion,
}: ResolvedRevealProps) {
  const { isActive, isReady } = useSyncExternalStore(
    subscribeLoaderState,
    getLoaderSnapshot,
    getLoaderServerSnapshot
  );
  const [focusRevealed, setFocusRevealed] = useState(false);

  const shouldShow = prefersReducedMotion || isReady || focusRevealed;
  const instant = prefersReducedMotion || focusRevealed;
  const transition = {
    duration: instant ? 0 : duration,
    delay: instant || !isActive ? 0 : delay,
    ease: EXPO_OUT,
  };

  const handleFocusCapture = () => {
    if (!shouldShow) {
      setFocusRevealed(true);
    }
  };

  if (variant === "fade") {
    return (
      <motion.div
        onFocusCapture={handleFocusCapture}
        variants={{
          hidden: { opacity: 0, y: offsetY },
          visible: { opacity: 1, y: 0, transition },
        }}
        initial={isActive && !shouldShow ? "hidden" : false}
        animate={shouldShow ? "visible" : "hidden"}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      onFocusCapture={handleFocusCapture}
      initial={isActive && !shouldShow ? "hidden" : false}
      animate={shouldShow ? "visible" : "hidden"}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        variants={{
          hidden: { y: "100%", opacity: 0 },
          visible: { y: "0%", opacity: 1, transition },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Reveal({
  children,
  variant = "mask",
  trigger = "viewport",
  delay = 0,
  duration = 0.75,
  offsetY = 12,
  className = "",
}: RevealProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [focusRevealed, setFocusRevealed] = useState(false);

  if (trigger === "ready") {
    return (
      <ReadyReveal
        variant={variant}
        delay={delay}
        duration={duration}
        offsetY={offsetY}
        className={className}
        prefersReducedMotion={prefersReducedMotion}
      >
        {children}
      </ReadyReveal>
    );
  }

  const instant = prefersReducedMotion || focusRevealed;
  const transition = {
    duration: instant ? 0 : duration,
    delay: instant ? 0 : delay,
    ease: EXPO_OUT,
  };

  const handleFocusCapture = () => {
    if (!focusRevealed) {
      setFocusRevealed(true);
    }
  };

  if (variant === "fade") {
    const fadeVariants = {
      hidden: { opacity: 0, y: offsetY },
      visible: { opacity: 1, y: 0, transition },
    };

    if (trigger === "mount" || instant) {
      return (
        <motion.div
          onFocusCapture={handleFocusCapture}
          variants={fadeVariants}
          initial={false}
          animate="visible"
          className={className}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <motion.div
        onFocusCapture={handleFocusCapture}
        variants={fadeVariants}
        initial={false}
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  const maskChildVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: { y: "0%", opacity: 1, transition },
  };

  if (trigger === "mount" || instant) {
    return (
      <motion.div
        onFocusCapture={handleFocusCapture}
        initial={false}
        animate="visible"
        className={`overflow-hidden ${className}`}
      >
        <motion.div variants={maskChildVariants}>{children}</motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      onFocusCapture={handleFocusCapture}
      initial={false}
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div variants={maskChildVariants}>{children}</motion.div>
    </motion.div>
  );
}