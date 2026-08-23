"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Palette,
  Network,
  Cloud,
  LayoutDashboard,
  LayoutTemplate,
  FileCode,
} from "lucide-react";
import { WhatsAppIcon } from "../../components/whatsapp-icon";

export default function ServicesPage() {
  const router = useRouter();

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  return (
    <main className="min-h-screen px-6 md:px-12 pt-6 md:pt-10 pb-16 md:pb-24 max-w-7xl mx-auto overflow-hidden">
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

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Full Stack */}
        <motion.div
          variants={fadeUp}
          onClick={() => router.push("/services/web-development")}
          className="md:col-span-2 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-blue-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm cursor-pointer"
        >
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
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 group-hover:underline">
              View full details &rarr;
            </span>
            <a
              href="https://wa.me/917501420460?text=Hi%20SynthetixStudio,%20I'm%20interested%20in%20Full-Stack%20Web%20Development."
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-5 py-2.5 rounded-xl transition-colors text-xs shadow-sm"
            >
              <WhatsAppIcon size={16} /> WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Mobile Apps */}
        <motion.div
          variants={fadeUp}
          onClick={() => router.push("/services/mobile-apps")}
          className="border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-indigo-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm cursor-pointer"
        >
          <div className="space-y-6 z-10">
            <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-500 flex items-center justify-center rounded-2xl">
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
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 group-hover:underline">
              Details &rarr;
            </span>
            <a
              href="https://wa.me/917501420460?text=Hi%20SynthetixStudio,%20I'm%20interested%20in%20Mobile%20App%20Development."
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-4 py-2 rounded-xl transition-colors text-xs shadow-sm"
            >
              <WhatsAppIcon size={14} /> WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Landing Pages */}
        <motion.div
          variants={fadeUp}
          onClick={() => router.push("/services/landing-pages")}
          className="border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-rose-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm cursor-pointer"
        >
          <div className="space-y-6 z-10">
            <div className="w-14 h-14 bg-rose-100 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center rounded-2xl">
              <LayoutTemplate size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
                Landing Pages
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
                High-converting, visually stunning single-page websites to
                launch your product or campaign.
              </p>
            </div>
          </div>
          <div className="pt-6 z-10 border-t border-zinc-200 dark:border-zinc-800/80 mt-6 flex items-center justify-between">
            <span className="text-xs font-semibold text-rose-600 dark:text-rose-400 group-hover:underline">
              Details &rarr;
            </span>
            <a
              href="https://wa.me/917501420460?text=Hi%20SynthetixStudio,%20I'm%20interested%20in%20Landing%20Page%20Creation."
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-4 py-2 rounded-xl transition-colors text-xs shadow-sm"
            >
              <WhatsAppIcon size={14} /> WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Machine Learning */}
        <motion.div
          variants={fadeUp}
          onClick={() => router.push("/services/machine-learning")}
          className="md:col-span-2 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-emerald-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm cursor-pointer"
        >
          <div className="space-y-6 z-10">
            <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center rounded-2xl">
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
            <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 group-hover:underline">
              View full details &rarr;
            </span>
            <a
              href="https://wa.me/917501420460?text=Hi%20SynthetixStudio,%20I'm%20interested%20in%20Machine%20Learning."
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-5 py-2.5 rounded-xl transition-colors text-xs shadow-sm"
            >
              <WhatsAppIcon size={16} /> WhatsApp
            </a>
          </div>
        </motion.div>

        {/* UI/UX Design */}
        <motion.div
          variants={fadeUp}
          onClick={() => router.push("/services/ui-ux-design")}
          className="border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-pink-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm cursor-pointer"
        >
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
            <span className="text-xs font-semibold text-pink-600 dark:text-pink-400 group-hover:underline">
              Details &rarr;
            </span>
            <a
              href="https://wa.me/917501420460?text=Hi%20SynthetixStudio,%20I'm%20interested%20in%20UI/UX%20Design."
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-4 py-2 rounded-xl transition-colors text-xs shadow-sm"
            >
              <WhatsAppIcon size={14} /> WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Internal Tools */}
        <motion.div
          variants={fadeUp}
          onClick={() => router.push("/services/internal-tools")}
          className="md:col-span-2 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-purple-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm cursor-pointer"
        >
          <div className="space-y-6 z-10">
            <div className="w-14 h-14 bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center rounded-2xl">
              <LayoutDashboard size={28} />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-3">
                Corporate Internal Tools
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                Replace chaotic spreadsheet workflows with secure, centralized
                internal apps. We build bespoke attendance trackers and
                automated report exporters.
              </p>
            </div>
          </div>
          <div className="pt-8 z-10 flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800/80 mt-8">
            <span className="text-sm font-semibold text-purple-600 dark:text-purple-400 group-hover:underline">
              View full details &rarr;
            </span>
            <a
              href="https://wa.me/917501420460?text=Hi%20SynthetixStudio,%20I'm%20interested%20in%20Internal%20Tools."
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-5 py-2.5 rounded-xl transition-colors text-xs shadow-sm"
            >
              <WhatsAppIcon size={16} /> WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Static Websites */}
        <motion.div
          variants={fadeUp}
          onClick={() => router.push("/services/static-websites")}
          className="border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-cyan-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm cursor-pointer"
        >
          <div className="space-y-6 z-10">
            <div className="w-14 h-14 bg-cyan-100 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center rounded-2xl">
              <FileCode size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
                Static Websites
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
                Blazing fast, highly secure static sites ideal for portfolios,
                blogs, and documentation.
              </p>
            </div>
          </div>
          <div className="pt-6 z-10 border-t border-zinc-200 dark:border-zinc-800/80 mt-6 flex items-center justify-between">
            <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 group-hover:underline">
              Details &rarr;
            </span>
            <a
              href="https://wa.me/917501420460?text=Hi%20SynthetixStudio,%20I'm%20interested%20in%20Static%20Website%20Creation."
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-4 py-2 rounded-xl transition-colors text-xs shadow-sm"
            >
              <WhatsAppIcon size={14} /> WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Cloud & DevOps */}
        <motion.div
          variants={fadeUp}
          onClick={() => router.push("/services/cloud-devops")}
          className="border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 hover:border-amber-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm cursor-pointer"
        >
          <div className="space-y-6 z-10">
            <div className="w-14 h-14 bg-amber-100 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center rounded-2xl">
              <Cloud size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
                Cloud & DevOps
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
                Secure cloud deployments, Docker containerization, and automated
                CI/CD pipelines.
              </p>
            </div>
          </div>
          <div className="pt-6 z-10 border-t border-zinc-200 dark:border-zinc-800/80 mt-6 flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 group-hover:underline">
              Details &rarr;
            </span>
            <a
              href="https://wa.me/917501420460?text=Hi%20SynthetixStudio,%20I'm%20interested%20in%20Cloud."
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-4 py-2 rounded-xl transition-colors text-xs shadow-sm"
            >
              <WhatsAppIcon size={14} /> WhatsApp
            </a>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
