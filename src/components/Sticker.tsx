"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface StickerProps {
  children: React.ReactNode;
  rotate?: number;
  className?: string;
}

/** Peel it, drag it, drop it anywhere. */
export default function Sticker({ children, rotate = 0, className = "" }: StickerProps) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      drag
      dragMomentum={!reduced}
      dragTransition={{ power: 0.12, timeConstant: 120 }}
      initial={{ rotate }}
      whileHover={{ scale: 1.06, rotate: rotate * 0.4 }}
      whileDrag={{ scale: 1.12, rotate: 0, zIndex: 40 }}
      transition={{ type: "spring", stiffness: 420, damping: 18 }}
      data-cursor="DRAG"
      className={`absolute z-20 select-none cursor-grab active:cursor-grabbing [touch-action:none] ${className}`}
    >
      {children}
    </motion.div>
  );
}
