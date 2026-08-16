"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch by waiting for client load
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="w-16 h-8 bg-zinc-200 dark:bg-zinc-800 rounded-full animate-pulse"></div>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative flex items-center w-16 h-8 p-1 rounded-full bg-zinc-200 dark:bg-zinc-800 transition-colors focus:outline-none"
      aria-label="Toggle Dark Mode"
    >
      {/* Background Icons */}
      <div className="flex justify-between w-full px-1.5 text-zinc-400 dark:text-zinc-500 z-0">
        <Sun size={14} strokeWidth={2.5} />
        <Moon size={14} strokeWidth={2.5} />
      </div>

      {/* The Sliding Thumb with Spring Animation */}
      <motion.div
        className="absolute left-1 w-6 h-6 bg-white dark:bg-zinc-950 rounded-full shadow-md z-10"
        animate={{ x: isDark ? 32 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </button>
  );
}
