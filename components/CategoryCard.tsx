"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { LucideIcon, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

interface CategoryCardProps {
  title: string;
  titleTh: string;
  description: string;
  icon: LucideIcon;
  href: string;
  color: string;
  count: string;
  delay?: number;
}

// Buttery, slightly-trailing follow — the weighted feel Linear/Stripe cards have.
const TILT_SPRING = { stiffness: 170, damping: 17, mass: 0.45 };
// Snappy but settled — drives lift, scale, icon, and arrow off one value.
const LIFT_SPRING = { stiffness: 320, damping: 26, mass: 0.5 };

export function CategoryCard({
  title, titleTh, description, icon: Icon, href, color, count, delay = 0,
}: CategoryCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Normalized cursor (-0.5..0.5) for the 3D tilt.
  const nx = useMotionValue(0);
  const ny = useMotionValue(0);
  const sx = useSpring(nx, TILT_SPRING);
  const sy = useSpring(ny, TILT_SPRING);
  const rotateX = useTransform(sy, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(sx, [-0.5, 0.5], ["-7deg", "7deg"]);

  // Raw px cursor for the specular highlight position.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${px}px ${py}px, ${color}24, transparent 55%)`;

  // One spring drives every hover micro-interaction for perfectly synced motion.
  const lift = useSpring(0, LIFT_SPRING);
  const scale = useTransform(lift, [0, 1], [1, 1.025]);
  const iconScale = useTransform(lift, [0, 1], [1, 1.12]);
  const iconRotate = useTransform(lift, [0, 1], [0, -7]);
  const arrowOpacity = useTransform(lift, [0, 1], [0, 1]);
  const arrowX = useTransform(lift, [0, 1], [-6, 0]);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    nx.set((e.clientX - r.left - r.width / 2) / r.width);
    ny.set((e.clientY - r.top - r.height / 2) / r.height);
    px.set(e.clientX - r.left);
    py.set(e.clientY - r.top);
  }

  function onMouseEnter() {
    lift.set(1);
  }

  function onMouseLeave() {
    nx.set(0);
    ny.set(0);
    lift.set(0);
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 120, damping: 18, mass: 0.6 }}
      onMouseMove={onMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ perspective: 1000 }}
      className="group"
    >
      <motion.div style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d" }}>
        <Link href={href} className="block h-full">
          <div className="glass-card relative h-full overflow-hidden rounded-2xl p-6">

            {/* Pointer-following specular highlight */}
            <motion.div
              className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: glare }}
            />

            {/* Top-right corner bloom */}
            <div
              className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-50"
              style={{ background: color }}
            />

            {/* Icon — spring scale + tilt off the shared lift value */}
            <motion.div
              className="relative mb-5 inline-flex items-center justify-center rounded-xl p-3"
              style={{
                scale: iconScale,
                rotate: iconRotate,
                background: `${color}18`,
                boxShadow: `inset 0 0 0 1px ${color}30`,
              }}
            >
              <Icon size={22} style={{ color }} strokeWidth={1.8} />
            </motion.div>

            {/* Content */}
            <div className="relative">
              <div className="mb-0.5 text-[11px] font-medium uppercase tracking-widest" style={{ color: `${color}aa` }}>
                {titleTh}
              </div>
              <h3 className="mb-2 text-[17px] font-semibold leading-snug text-fg">{title}</h3>
              <p className="text-[13px] leading-relaxed text-fg/65">{description}</p>
            </div>

            {/* Footer */}
            <div className="relative mt-5 flex items-center justify-between">
              <span className="rounded-full border border-fg/15 px-2.5 py-1 text-[11px] text-fg/55">
                {count}
              </span>
              <motion.span
                className="flex items-center gap-1 text-[12px] font-medium"
                style={{ color, opacity: arrowOpacity, x: arrowX }}
              >
                Explore <ArrowRight size={12} />
              </motion.span>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}
