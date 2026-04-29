"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export function BentoCard({
  children,
  className,
  glowColor = "rgba(255,255,255,0.07)",
}: BentoCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className={cn(
        "relative rounded-xl overflow-hidden",
        "bg-[#080808] border border-[#1c1c1c]",
        hovered && "border-beam-active",
        className
      )}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.008 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      style={{
        boxShadow: hovered
          ? `0 0 0 1px rgba(255,255,255,0.06), 0 20px 60px ${glowColor}, 0 0 80px ${glowColor}`
          : "0 0 0 1px transparent",
        transition: "box-shadow 0.4s ease",
      }}
    >
      <div className="beam-track" />
      <div
        className="absolute inset-0 pointer-events-none rounded-xl"
        style={{
          background: hovered
            ? "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(255,255,255,0.04) 0%, transparent 70%)"
            : "none",
          transition: "background 0.4s ease",
        }}
      />
      {children}
    </motion.div>
  );
}
