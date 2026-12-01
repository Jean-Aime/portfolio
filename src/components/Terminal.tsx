"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const FULL_TEXT = [
  "> Initializing secure connection...",
  "> Accessing BARIHUJE_CORE_V6.sys",
  "> Identity: Chief Digital Assets & Innovation Officer",
  "> Specialization: Enterprise Architecture & AI",
  "> Status: Leading Digital Transformation",
  "> Location: Kigali, Rwanda",
  "> [SUCCESS] System fully operational."
];

const Terminal = () => {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setLines(FULL_TEXT);
      return;
    }

    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < FULL_TEXT.length) {
        setLines(prev => [...prev, FULL_TEXT[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-[#04070f] font-mono text-[11px] shadow-2xl sm:text-xs">
      <div className="flex items-center gap-2 border-b border-border/70 bg-white/[0.03] px-4 py-2.5">
        <div className="size-2.5 rounded-full bg-red-500/50" aria-hidden="true"></div>
        <div className="size-2.5 rounded-full bg-yellow-500/50" aria-hidden="true"></div>
        <div className="size-2.5 rounded-full bg-green-500/50" aria-hidden="true"></div>
        <span className="ml-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          bash — 80x24
        </span>
      </div>

      <div className="min-h-[200px] space-y-1.5 p-5">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className={
              line && line.includes('[SUCCESS]')
                ? 'text-emerald-400'
                : 'text-primary/80'
            }
          >
            {line}
          </motion.div>
        ))}
        <motion.div
          animate={{ opacity: [0, 1] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="ml-1 inline-block h-4 w-2 bg-primary/50 align-middle"
        />
      </div>
    </div>
  );
};

export default Terminal;
