"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { useState, useRef } from "react";
import {
  Code2,
  Smartphone,
  Palette,
  Network,
  Cloud,
  LayoutDashboard,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  };

  return (
    <nav className="w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tighter flex items-center gap-2"
        >
          <span>Syntax</span>
          <span className="bg-black dark:bg-white text-white dark:text-black px-2 py-1 rounded-md text-lg transition-colors">
            Studio
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link
            href="/"
            className={`transition-colors ${
              pathname === "/"
                ? "text-blue-600 dark:text-blue-400 font-semibold"
                : "text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`transition-colors ${
              pathname === "/about"
                ? "text-blue-600 dark:text-blue-400 font-semibold"
                : "text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            About
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative py-2"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Link
              href="/services"
              className={`transition-colors block ${
                pathname.startsWith("/services")
                  ? "text-blue-600 dark:text-blue-400 font-semibold"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white"
              }`}
            >
              Services
            </Link>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50"
                >
                  <div className="w-[540px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl p-4 grid grid-cols-2 gap-3">
                    <Link
                      href="/services/web-development"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-start gap-3 p-3 rounded-2xl hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors"
                    >
                      <div className="p-2.5 bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-xl shrink-0">
                        <Code2 size={18} />
                      </div>
                      <div>
                        <div className="font-semibold text-zinc-900 dark:text-white text-xs">
                          Full-Stack Development
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug mt-0.5">
                          High-performance apps & Next.js
                        </div>
                      </div>
                    </Link>
                    <Link
                      href="/services/mobile-apps"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-start gap-3 p-3 rounded-2xl hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors"
                    >
                      <div className="p-2.5 bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl shrink-0">
                        <Smartphone size={18} />
                      </div>
                      <div>
                        <div className="font-semibold text-zinc-900 dark:text-white text-xs">
                          Mobile App Development
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug mt-0.5">
                          Cross-platform iOS & Android
                        </div>
                      </div>
                    </Link>
                    <Link
                      href="/services/ui-ux-design"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-start gap-3 p-3 rounded-2xl hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors"
                    >
                      <div className="p-2.5 bg-pink-100 dark:bg-pink-500/10 text-pink-600 dark:text-pink-400 rounded-xl shrink-0">
                        <Palette size={18} />
                      </div>
                      <div>
                        <div className="font-semibold text-zinc-900 dark:text-white text-xs">
                          UI/UX & Brand Design
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug mt-0.5">
                          Wireframes, systems & clarity
                        </div>
                      </div>
                    </Link>
                    <Link
                      href="/services/machine-learning"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-start gap-3 p-3 rounded-2xl hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors"
                    >
                      <div className="p-2.5 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl shrink-0">
                        <Network size={18} />
                      </div>
                      <div>
                        <div className="font-semibold text-zinc-900 dark:text-white text-xs">
                          Data & ML Pipelines
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug mt-0.5">
                          Preprocessing & neural networks
                        </div>
                      </div>
                    </Link>
                    <Link
                      href="/services/cloud-devops"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-start gap-3 p-3 rounded-2xl hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors"
                    >
                      <div className="p-2.5 bg-amber-100 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl shrink-0">
                        <Cloud size={18} />
                      </div>
                      <div>
                        <div className="font-semibold text-zinc-900 dark:text-white text-xs">
                          Cloud & DevOps
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug mt-0.5">
                          Secure deployments & AWS scaling
                        </div>
                      </div>
                    </Link>
                    <Link
                      href="/services/internal-tools"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-start gap-3 p-3 rounded-2xl hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors"
                    >
                      <div className="p-2.5 bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-xl shrink-0">
                        <LayoutDashboard size={18} />
                      </div>
                      <div>
                        <div className="font-semibold text-zinc-900 dark:text-white text-xs">
                          Internal Enterprise Tools
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug mt-0.5">
                          Dashboards, trackers & reporting
                        </div>
                      </div>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/portfolio"
            className={`transition-colors ${
              pathname.startsWith("/portfolio")
                ? "text-blue-600 dark:text-blue-400 font-semibold"
                : "text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            Portfolio
          </Link>

          <Link
            href="/pricing"
            className={`transition-colors ${
              pathname === "/pricing"
                ? "text-blue-600 dark:text-blue-400 font-semibold"
                : "text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            Pricing
          </Link>

          <Link
            href="/faq"
            className={`transition-colors ${
              pathname === "/faq"
                ? "text-blue-600 dark:text-blue-400 font-semibold"
                : "text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            }`}
          >
            FAQ
          </Link>

          <Link
            href="/contact"
            className={`px-4 py-2 rounded-full transition-colors ${
              pathname === "/contact"
                ? "bg-blue-600 text-white font-semibold"
                : "text-white dark:text-black bg-black dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-200"
            }`}
          >
            Let's Talk
          </Link>

          <ThemeToggle />
        </div>

        <button className="md:hidden text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </nav>
  );
}
