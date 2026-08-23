"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FileSpreadsheet, BookLock, Briefcase, ArrowRight } from "lucide-react";

export default function PortfolioPage() {
  const router = useRouter();

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  return (
    <main className="min-h-screen px-6 md:px-12 pt-6 md:pt-10 pb-16 md:pb-24 max-w-7xl mx-auto overflow-hidden">
      {/* Page Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-10"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-xs font-medium text-blue-600 dark:text-blue-400 mb-4">
          <span>Proven Track Record</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 text-zinc-900 dark:text-white">
          Selected Work
        </h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
          Deep dives into how we engineer intelligent systems, build secure
          applications, and architect modern digital platforms for businesses.
        </p>
      </motion.div>

      {/* Portfolio Grid */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {/* Project 1: Payroll Engine */}
        <motion.div
          variants={fadeUp}
          onClick={() => router.push("/portfolio/payroll-engine")}
          className="group border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-emerald-500/50 transition-all flex flex-col justify-between relative overflow-hidden shadow-sm cursor-pointer md:col-span-2"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/20 transition-colors"></div>

          <div className="z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center rounded-2xl">
                <FileSpreadsheet size={28} strokeWidth={2} />
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900">
                Enterprise Tool
              </span>
            </div>

            <h3 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-white group-hover:text-emerald-500 transition-colors flex items-center gap-2">
              Automated Payroll & Attendance Engine
            </h3>

            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 max-w-3xl">
              Developed an internal tracking application designed to centralize
              organizational workflows with a custom report generation module
              for secure, automated payroll and clean Excel exports.
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-zinc-200 dark:border-zinc-800/80 z-10">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-medium rounded-md border border-emerald-200 dark:border-emerald-900/50">
                Full-Stack
              </span>
              <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-medium rounded-md border border-emerald-200 dark:border-emerald-900/50">
                Excel Pipelines
              </span>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 group-hover:underline">
              Read Case Study <ArrowRight size={16} />
            </span>
          </div>
        </motion.div>

        {/* Project 2: Subhamaity Associates */}
        <motion.div
          variants={fadeUp}
          onClick={() => router.push("/portfolio/subhamaity-associates")}
          className="group border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-blue-500/50 transition-all flex flex-col justify-between relative overflow-hidden shadow-sm cursor-pointer"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/20 transition-colors"></div>

          <div className="z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center rounded-2xl">
                <Briefcase size={28} strokeWidth={2} />
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900">
                Corporate Platform
              </span>
            </div>

            <h3 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-white group-hover:text-blue-500 transition-colors flex items-center gap-2">
              Subhamaity Associates Web Platform
            </h3>

            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
              A premium digital presence for a financial consulting firm,
              featuring a custom GST calculator, interactive map integration,
              and highly structured service pages.
            </p>
          </div>

          <div className="space-y-6 pt-4 border-t border-zinc-200 dark:border-zinc-800/80 z-10">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-xs font-medium rounded-md border border-blue-200 dark:border-blue-900/50">
                Next.js
              </span>
              <span className="px-3 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-xs font-medium rounded-md border border-blue-200 dark:border-blue-900/50">
                Tailwind CSS
              </span>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 group-hover:underline">
              Read Case Study <ArrowRight size={16} />
            </span>
          </div>
        </motion.div>

        {/* Project 3: Sanctuary */}
        <motion.div
          variants={fadeUp}
          onClick={() => router.push("/portfolio/sanctuary")}
          className="group border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-purple-500/50 transition-all flex flex-col justify-between relative overflow-hidden shadow-sm cursor-pointer"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-500/20 transition-colors"></div>

          <div className="z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="w-14 h-14 bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center rounded-2xl">
                <BookLock size={28} strokeWidth={2} />
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-900">
                Privacy App
              </span>
            </div>

            <h3 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-white group-hover:text-purple-500 transition-colors flex items-center gap-2">
              Sanctuary: Private Diary App
            </h3>

            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
              A distraction-free, highly secure personal diary application
              designed for intimate thought-processing, data privacy, and a
              pristine user interface.
            </p>
          </div>

          <div className="space-y-6 pt-4 border-t border-zinc-200 dark:border-zinc-800/80 z-10">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 text-xs font-medium rounded-md border border-purple-200 dark:border-purple-900/50">
                React
              </span>
              <span className="px-3 py-1 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 text-xs font-medium rounded-md border border-purple-200 dark:border-purple-900/50">
                Local Storage DB
              </span>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400 group-hover:underline">
              Read Case Study <ArrowRight size={16} />
            </span>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
