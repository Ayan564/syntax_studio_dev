"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Palette,
  Network,
  Cloud,
  LayoutDashboard,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

export default function ServicesPage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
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
          <span>Comprehensive Studio Capabilities</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 text-zinc-900 dark:text-white">
          Our Services & Expertise
        </h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
          From concept to production deployment, we architect high-performance
          digital solutions tailored precisely to your business objectives.
        </p>
      </motion.div>

      {/* Services Bento Grid */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Card 1: Full-Stack Web Development */}
        <motion.div
          variants={fadeUp}
          className="md:col-span-2 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-blue-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/20 transition-colors"></div>

          <div className="space-y-6 z-10">
            <div className="w-14 h-14 bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-500 flex items-center justify-center rounded-2xl">
              <Code2 size={28} />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-3">
                Full-Stack Web Development
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                Custom, lightning-fast web applications built on Next.js, React,
                and TypeScript. Optimized for superior SEO, speed, and seamless
                cross-device experiences.
              </p>
            </div>
          </div>

          <div className="pt-8 z-10 flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800/80 mt-8">
            <Link
              href="/services/web-development"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              View full details <ArrowRight size={16} />
            </Link>
            <a
              href="https://wa.me/917501420460?text=Hi%20Syntax%20Studio,%20I'm%20interested%20in%20Full-Stack%20Web%20Development."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-5 py-2.5 rounded-xl transition-colors text-xs shadow-sm"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Card 2: Mobile Apps */}
        <motion.div
          variants={fadeUp}
          className="border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-indigo-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-500/20 transition-colors"></div>

          <div className="space-y-6 z-10">
            <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center rounded-2xl">
              <Smartphone size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
                Mobile Apps
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
                Cross-platform mobile applications engineered for iOS and
                Android with native fluidity.
              </p>
            </div>
          </div>

          <div className="pt-6 z-10 border-t border-zinc-200 dark:border-zinc-800/80 mt-6 flex items-center justify-between">
            <Link
              href="/services/mobile-apps"
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Details &rarr;
            </Link>
            <a
              href="https://wa.me/917501420460?text=Hi%20Syntax%20Studio,%20I'm%20interested%20in%20Mobile%20App%20Development."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-4 py-2 rounded-xl transition-colors text-xs shadow-sm"
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Card 3: UI/UX Design */}
        <motion.div
          variants={fadeUp}
          className="border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-pink-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-pink-500/20 transition-colors"></div>

          <div className="space-y-6 z-10">
            <div className="w-14 h-14 bg-pink-100 dark:bg-pink-500/10 text-pink-600 dark:text-pink-400 flex items-center justify-center rounded-2xl">
              <Palette size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
                UI/UX Design
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
                Translating complex workflows into intuitive, high-converting
                visual interfaces.
              </p>
            </div>
          </div>

          <div className="pt-6 z-10 border-t border-zinc-200 dark:border-zinc-800/80 mt-6 flex items-center justify-between">
            <Link
              href="/services/ui-ux-design"
              className="text-xs font-semibold text-pink-600 dark:text-pink-400 hover:underline"
            >
              Details &rarr;
            </Link>
            <a
              href="https://wa.me/917501420460?text=Hi%20Syntax%20Studio,%20I'm%20interested%20in%20UI/UX%20Design."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-4 py-2 rounded-xl transition-colors text-xs shadow-sm"
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Card 4: Data Preprocessing & ML */}
        <motion.div
          variants={fadeUp}
          className="md:col-span-2 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-emerald-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/20 transition-colors"></div>

          <div className="space-y-6 z-10">
            <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 flex items-center justify-center rounded-2xl">
              <Network size={28} />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-3">
                Data Preprocessing & Machine Learning
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                Transforming raw, complex data into actionable intelligence. We
                handle large compressed datasets, pipeline cleaning, and neural
                network optimization.
              </p>
            </div>
          </div>

          <div className="pt-8 z-10 flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800/80 mt-8">
            <Link
              href="/services/machine-learning"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              View full details <ArrowRight size={16} />
            </Link>
            <a
              href="https://wa.me/917501420460?text=Hi%20Syntax%20Studio,%20I'm%20interested%20in%20Machine%20Learning%20Services."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-5 py-2.5 rounded-xl transition-colors text-xs shadow-sm"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Card 5: Cloud & DevOps */}
        <motion.div
          variants={fadeUp}
          className="border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-amber-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-amber-500/20 transition-colors"></div>

          <div className="space-y-6 z-10">
            <div className="w-14 h-14 bg-amber-100 dark:bg-amber-500/10 text-amber-600 dark:text-amber-500 flex items-center justify-center rounded-2xl">
              <Cloud size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
                Cloud & DevOps
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
                Secure cloud deployments, containerization, and automated CI/CD
                pipelines.
              </p>
            </div>
          </div>

          <div className="pt-6 z-10 border-t border-zinc-200 dark:border-zinc-800/80 mt-6 flex items-center justify-between">
            <Link
              href="/services/cloud-devops"
              className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
            >
              Details &rarr;
            </Link>
            <a
              href="https://wa.me/917501420460?text=Hi%20Syntax%20Studio,%20I'm%20interested%20in%20Cloud%20and%20DevOps%20Services."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-4 py-2 rounded-xl transition-colors text-xs shadow-sm"
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Card 6: Corporate Internal Tools */}
        <motion.div
          variants={fadeUp}
          className="md:col-span-2 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-purple-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-500/20 transition-colors"></div>

          <div className="space-y-6 z-10">
            <div className="w-14 h-14 bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-500 flex items-center justify-center rounded-2xl">
              <LayoutDashboard size={28} />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-3">
                Corporate Internal Enterprise Tools
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                Replace chaotic spreadsheet workflows with secure, centralized
                internal apps. We build bespoke attendance trackers, automated
                report exporters, and client data sheets.
              </p>
            </div>
          </div>

          <div className="pt-8 z-10 flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800/80 mt-8">
            <Link
              href="/services/internal-tools"
              className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:underline"
            >
              View full details <ArrowRight size={16} />
            </Link>
            <a
              href="https://wa.me/917501420460?text=Hi%20Syntax%20Studio,%20I'm%20interested%20in%20Internal%20Enterprise%20Tools."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-5 py-2.5 rounded-xl transition-colors text-xs shadow-sm"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
