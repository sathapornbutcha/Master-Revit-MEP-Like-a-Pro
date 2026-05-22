"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import {
  Building2, Zap, Bot, Lightbulb, Rocket, Wrench,
  ArrowRight, ExternalLink,
} from "lucide-react";
import { GradientMesh } from "@/components/GradientMesh";
import { CategoryCard } from "@/components/CategoryCard";
import { SearchBar } from "@/components/SearchBar";
import { MagneticButton } from "@/components/MagneticButton";
import { getCategory, guideCount, TOTAL_GUIDES, HOME_CATEGORIES } from "@/lib/content";

// 3D is client-only (WebGL can't SSR; required for output:"export") and
// code-split so its ~500KB doesn't bloat the initial bundle.
const Abstract3D = dynamic(
  () => import("@/components/Abstract3DDecoration").then((m) => m.Abstract3DDecoration),
  { ssr: false },
);

/** Truthful guide count per category, derived from the content model. */
function countLabel(href: string): string {
  const cat = getCategory(href.replace("/", ""));
  return cat ? `${guideCount(cat)} guides` : "";
}

const CATEGORIES = [
  {
    title: "Getting Started",
    titleTh: "เริ่มต้นใช้งาน",
    description: "UI overview, project setup, essential keyboard shortcuts, and Worksets for team collaboration.",
    icon: Rocket,
    href: "/getting-started",
    color: "#F59E0B",
    count: "5 guides",
  },
  {
    title: "Core Commands",
    titleTh: "คำสั่งหลัก",
    description: "Architectural, Structural, Modify, Annotate, and View & Visibility management commands.",
    icon: Building2,
    href: "/core",
    color: "#3B82F6",
    count: "5 guides",
  },
  {
    title: "MEP & Systems",
    titleTh: "ระบบ MEP",
    description: "Mechanical HVAC, Electrical, Plumbing, Conduits, Cable Tray, and System Browser.",
    icon: Zap,
    href: "/mep",
    color: "#FF6B35",
    count: "6 guides",
  },
  {
    title: "Automation",
    titleTh: "ออโตเมชัน",
    description: "Dynamo visual programming, Python scripting, pyRevit add-in, and Revit API fundamentals.",
    icon: Bot,
    href: "/automation",
    color: "#8B5CF6",
    count: "5 guides",
  },
  {
    title: "Tips & Tricks",
    titleTh: "เคล็ดลับ",
    description: "Productivity hacks, model health & performance optimization, and Family best practices.",
    icon: Lightbulb,
    href: "/tips",
    color: "#10B981",
    count: "3 guides",
  },
  {
    title: "Troubleshooting",
    titleTh: "แก้ปัญหา",
    description: "Common issues, Warnings & Errors, file recovery from corruption, and Sync problems.",
    icon: Wrench,
    href: "/troubleshooting",
    color: "#EF4444",
    count: "4 guides",
  },
];

const STATS = [
  { value: String(HOME_CATEGORIES.length), label: "Categories" },
  { value: String(TOTAL_GUIDES), label: "Guides" },
  { value: "200+", label: "Commands" },
  { value: "Free", label: "Hosting" },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <GradientMesh />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-28">

        {/* Abstract 3D accent — Dynamo-style node network (client-only, lazy) */}
        <Abstract3D className="pointer-events-none absolute right-0 top-6 hidden h-[360px] w-[360px] opacity-60 lg:block xl:right-4" />

        {/* ─── HERO ─────────────────────────────────────────────── */}
        <div className="relative mb-20 flex flex-col items-center text-center">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-500/10 px-4 py-1.5 text-xs font-medium text-orange-300 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
            Revit &amp; BIM Knowledge Base · v2.0
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 90, damping: 16, mass: 0.8 }}
            className="mb-5 text-4xl font-bold leading-[1.12] tracking-tight text-fg sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Master{" "}
            <span className="text-gradient-orange">Revit MEP</span>
            <br />
            Like a Pro
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 max-w-xl text-base leading-relaxed text-fg/70 sm:text-lg"
          >
            คลังความรู้ Revit สำหรับทีม BIM — คำสั่ง คีย์ลัด Dynamo และ Automation
            ตั้งแต่เริ่มต้นถึงขั้นสูง ค้นหาได้ในที่เดียว
          </motion.p>

          {/* Search */}
          <SearchBar />

          {/* CTA buttons — magnetic */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <MagneticButton
              href="/getting-started"
              className="flex items-center gap-2 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_24px_rgba(255,107,53,0.4)] transition-shadow duration-300 hover:shadow-[0_6px_36px_rgba(255,107,53,0.65)]"
            >
              เริ่มต้นใช้งาน
              <ArrowRight size={15} />
            </MagneticButton>
            <MagneticButton
              href="/getting-started/shortcuts"
              strength={0.25}
              className="flex items-center gap-2 rounded-xl border border-fg/10 bg-fg/[0.05] px-5 py-2.5 text-sm font-medium text-fg/70 backdrop-blur-sm transition-colors duration-300 hover:border-fg/20 hover:text-fg"
            >
              Keyboard Shortcuts
              <ExternalLink size={13} className="opacity-50" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* ─── CATEGORY GRID ───────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-4 flex items-center gap-3"
        >
          <span className="text-[11px] font-semibold uppercase tracking-widest text-fg/55">หมวดความรู้</span>
          <div className="h-px flex-1 bg-fg/[0.06]" />
        </motion.div>

        <div className="mb-20 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat, i) => (
            <CategoryCard key={cat.title} {...cat} count={countLabel(cat.href)} delay={0.45 + i * 0.08} />
          ))}
        </div>

        {/* ─── STATS BAR ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="glass rounded-2xl p-6"
        >
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {STATS.map((s, i) => (
              <div key={s.label} className="flex flex-col items-center gap-1 text-center">
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.1 + i * 0.08, type: "spring", stiffness: 200 }}
                  className="text-2xl font-bold text-fg"
                >
                  {s.value}
                </motion.span>
                <span className="text-xs text-fg/60">{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
