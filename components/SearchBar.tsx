"use client";

import { motion } from "framer-motion";
import { Search, Command } from "lucide-react";
import { useState } from "react";

export function SearchBar() {
  const [focused, setFocused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 110, damping: 17, mass: 0.7 }}
      className="mx-auto w-full max-w-md"
    >
      <motion.div
        animate={{ scale: focused ? 1.02 : 1 }}
        transition={{ type: "spring", stiffness: 350, damping: 22 }}
        className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 backdrop-blur-xl transition-[box-shadow,background,border-color] duration-300 ${
          focused
            ? "border-fg/20 bg-fg/[0.08] shadow-[0_0_0_1px_rgba(255,107,53,0.35),0_10px_50px_-8px_rgba(255,107,53,0.25)]"
            : "border-fg/[0.07] bg-fg/[0.04]"
        }`}
      >
        <motion.span
          animate={{ scale: focused ? 1.15 : 1, rotate: focused ? -6 : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 14 }}
          className="shrink-0"
        >
          <Search size={16} className={focused ? "text-orange-300/90" : "text-fg/55"} />
        </motion.span>
        <input
          type="text"
          placeholder="ค้นหาคำสั่ง, คีย์ลัด, เทคนิค..."
          className="flex-1 bg-transparent text-sm text-fg/90 placeholder-fg/45 outline-none"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        <div className="flex shrink-0 items-center gap-1 rounded-lg border border-fg/[0.1] bg-fg/[0.04] px-2 py-1">
          <Command size={10} className="text-fg/50" />
          <span className="text-[11px] text-fg/50">K</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
