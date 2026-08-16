"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Database,
  FileSpreadsheet,
  BrainCircuit,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

export default function PortfolioPage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  return (
    <main className="min-h-screen px-6 md:px-12 pt-8 md:pt-12 pb-16 md:pb-24 max-w-7xl mx-auto overflow-hidden">
      {/* Page Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-xs font-medium text-blue-600 dark:text-blue-400 mb-4">
          <span>Proven Track Record</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 text-zinc-900 dark:text-white">
          Selected Work
        </h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
          Deep dives into how we engineer intelligent systems, optimize machine
          learning pipelines, and build robust full-stack enterprise tools.
        </p>
      </motion.div>

      {/* Portfolio Grid */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {/* Project 1: ML Dataset Optimization */}
        <motion.div
          variants={fadeUp}
          className="group border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-blue-500/50 transition-all flex flex-col justify-between relative overflow-hidden shadow-sm"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/20 transition-colors"></div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center rounded-2xl">
                <Database size={28} strokeWidth={2} />
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900">
                Machine Learning
              </span>
            </div>

            <h3 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-white group-hover:text-blue-500 transition-colors flex items-center gap-2">
              Neural Network & Large Dataset Optimization
            </h3>

            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
              Engineered a high-performance machine learning pipeline in Google
              Colab to preprocess and optimize a compressed dataset containing
              over 84,000 entries.
            </p>
          </div>

          <div className="space-y-6 pt-4 border-t border-zinc-200 dark:border-zinc-800/80 z-10">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-xs font-medium rounded-md border border-blue-200 dark:border-blue-900/50">
                Python
              </span>
              <span className="px-3 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-xs font-medium rounded-md border border-blue-200 dark:border-blue-900/50">
                Data Preprocessing
              </span>
            </div>
            <Link
              href="/portfolio/ml-optimization"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Read Case Study <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>

        {/* Project 2: Attendance Tracking & Reporting System */}
        <motion.div
          variants={fadeUp}
          className="group border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-emerald-500/50 transition-all flex flex-col justify-between relative overflow-hidden shadow-sm"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/20 transition-colors"></div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center rounded-2xl">
                <FileSpreadsheet size={28} strokeWidth={2} />
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900">
                Internal Tool
              </span>
            </div>

            <h3 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-white group-hover:text-emerald-500 transition-colors flex items-center gap-2">
              Automated Attendance & Reporting System
            </h3>

            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
              Developed an internal tracking application designed to centralize
              organizational workflows with a custom report generation module
              for clean Excel exports.
            </p>
          </div>

          <div className="space-y-6 pt-4 border-t border-zinc-200 dark:border-zinc-800/80 z-10">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-medium rounded-md border border-emerald-200 dark:border-emerald-900/50">
                Full-Stack
              </span>
              <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-medium rounded-md border border-emerald-200 dark:border-emerald-900/50">
                Excel Pipelines
              </span>
            </div>
            <Link
              href="/portfolio/attendance-system"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Read Case Study <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>

        {/* Project 3: Algorithmic Problem Solving */}
        <motion.div
          variants={fadeUp}
          className="group border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-purple-500/50 transition-all flex flex-col justify-between relative overflow-hidden md:col-span-2 shadow-sm"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-500/20 transition-colors"></div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="w-14 h-14 bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center rounded-2xl">
                <BrainCircuit size={28} strokeWidth={2} />
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-900">
                Core Engineering
              </span>
            </div>

            <h3 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-white group-hover:text-purple-500 transition-colors flex items-center gap-2">
              Algorithmic Rigor & Hackathon Prototyping
            </h3>

            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 max-w-3xl">
              Demonstrated deep backend optimization competency by solving over
              225 data structure challenges and rapidly shipping robust software
              prototypes under strict 24-hour hackathon deadlines.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-4 border-t border-zinc-200 dark:border-zinc-800/80 z-10">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 text-xs font-medium rounded-md border border-purple-200 dark:border-purple-900/50">
                Algorithms
              </span>
              <span className="px-3 py-1 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 text-xs font-medium rounded-md border border-purple-200 dark:border-purple-900/50">
                Rapid Prototyping
              </span>
            </div>
            <Link
              href="/portfolio/algorithmic-rigor"
              className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:underline shrink-0"
            >
              Read Case Study <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
