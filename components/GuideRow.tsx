"use client";

import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

interface GuideRowProps {
  href: string;
  index: number;
  title: string;
  color: string;
  delay?: number;
}

export function GuideRow({ href, index, title, color, delay = 0 }: GuideRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const glare = useMotionTemplate`radial-gradient(300px circle at ${px}px ${py}px, ${color}20, transparent 55%)`;

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    px.set(e.clientX - r.left);
    py.set(e.clientY - r.top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: "spring", stiffness: 140, damping: 18 }}
      className="group"
    >
      <Link href={href}>
        <div
          ref={ref}
          onMouseMove={onMouseMove}
          className="glass-card relative flex items-center gap-4 overflow-hidden rounded-2xl px-5 py-4"
        >
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: glare }}
          />
          <div
            className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold"
            style={{ background: `${color}18`, color }}
          >
            {index}
          </div>
          <div className="relative flex-1 text-[15px] font-semibold text-fg/85">{title}</div>
          <ArrowRight
            size={16}
            className="relative -translate-x-1.5 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
            style={{ color }}
          />
        </div>
      </Link>
    </motion.div>
  );
}
