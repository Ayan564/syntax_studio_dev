"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Database,
  Sparkles,
  Layers,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { WhatsAppIcon } from "../components/whatsapp-icon";

export default function Home() {
  const router = useRouter();

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const technologies = [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Python",
    "Node.js",
    "Machine Learning",
    "PostgreSQL",
    "Docker",
  ];

  return (
    <main className="min-h-screen pt-12 pb-16 md:pb-24 overflow-hidden">
      {/* Epic Centered Hero Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col items-center text-center space-y-8 mb-20"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-xs font-medium text-blue-600 dark:text-blue-400"
          >
            <Sparkles size={14} className="text-blue-500" />
            <span>Syntax Studio — Engineering Digital Excellence</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] text-zinc-900 dark:text-white max-w-5xl"
          >
            Architecting scalable software & <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
              intelligent systems.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl"
          >
            We design and build high-performance full-stack web applications,
            custom machine learning pipelines, and streamlined internal
            enterprise tools.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black px-8 py-4 rounded-xl font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-sm"
            >
              Start a Project <ArrowRight size={18} />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 border border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-white px-8 py-4 rounded-xl font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
            >
              Explore Work
            </Link>
          </motion.div>
        </motion.section>
      </div>

      {/* Infinite Tech Marquee */}
      <div className="w-full border-y border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/10 py-8 mb-20 overflow-hidden relative">
        <div className="absolute left-0 inset-y-0 w-24 bg-gradient-to-r from-white dark:from-zinc-950 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 inset-y-0 w-24 bg-gradient-to-l from-white dark:from-zinc-950 to-transparent z-10 pointer-events-none"></div>
        <div className="flex overflow-hidden">
          <motion.div
            className="flex gap-12 shrink-0 items-center pl-12"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          >
            {[...technologies, ...technologies].map((tech, index) => (
              <div
                key={index}
                className="flex items-center gap-12 text-zinc-400 dark:text-zinc-500 font-semibold text-lg tracking-wider uppercase"
              >
                <span>{tech}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700"></span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Relocated: Live System Status Terminal */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 mb-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="w-full"
        >
          <div className="bg-zinc-900 dark:bg-zinc-950 border border-zinc-800 rounded-3xl p-6 md:p-8 font-mono text-sm md:text-base text-zinc-300 shadow-2xl space-y-4">
            <div className="flex items-center gap-2 pb-4 border-b border-zinc-800">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-zinc-500 ml-2 font-sans text-xs">
                syntax-studio ~ live-status
              </span>
            </div>
            <div className="space-y-3 text-emerald-400">
              <p className="text-zinc-500">$ syntax-studio --status</p>
              <p className="text-white">
                &gt; Studio State:{" "}
                <span className="text-emerald-400 font-semibold">
                  Active & Accepting Projects
                </span>
              </p>
              <p className="text-blue-400">
                &gt; Core Stack: Next.js 15, TypeScript, Python, AWS
              </p>
              <p className="text-purple-400">
                &gt; Response Time: &lt; 24 Business Hours
              </p>
              <p className="text-zinc-400 pt-4 border-t border-zinc-800/80 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Ready for custom enterprise & startup builds.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* The Syntax Methodology */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-24">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-900 text-xs font-medium text-indigo-600 dark:text-indigo-400">
            <span>How We Work</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white">
            The Engineering Methodology
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 shadow-sm relative overflow-hidden">
            <Layers className="text-zinc-200 dark:text-zinc-800 w-32 h-32 absolute -right-4 -bottom-4 opacity-50" />
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 relative z-10">
              01. Architecture
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed relative z-10">
              We blueprint your entire system first. Database schemas, API
              routes, and UI flows are mapped out to prevent costly rewrites.
            </p>
          </div>
          <div className="p-8 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 shadow-sm relative overflow-hidden">
            <Zap className="text-zinc-200 dark:text-zinc-800 w-32 h-32 absolute -right-4 -bottom-4 opacity-50" />
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 relative z-10">
              02. Rapid Execution
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed relative z-10">
              Leveraging our hackathon DNA, we rapidly build your product in
              weekly sprints, giving you staging links to test early and often.
            </p>
          </div>
          <div className="p-8 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 shadow-sm relative overflow-hidden">
            <ShieldCheck className="text-zinc-200 dark:text-zinc-800 w-32 h-32 absolute -right-4 -bottom-4 opacity-50" />
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 relative z-10">
              03. Production Scale
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed relative z-10">
              We deploy to enterprise-grade cloud providers with automated CI/CD
              pipelines, ensuring your app stays fast and secure at scale.
            </p>
          </div>
        </div>
      </div>

      {/* Bento Grid Section (Services Highlights) */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-24">
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <motion.div
            variants={fadeUp}
            onClick={() => router.push("/services/web-development")}
            className="md:col-span-2 border border-zinc-200 dark:border-zinc-800 p-8 md:p-10 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 hover:border-blue-500/50 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm cursor-pointer"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 dark:opacity-5 group-hover:scale-110 transition-transform pointer-events-none">
              <Code2 size={160} />
            </div>
            <div className="space-y-4 z-10">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-500 flex items-center justify-center rounded-2xl">
                <Code2 size={24} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white">
                Full-Stack Web Engineering
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
                Building lightning-fast web applications using Next.js, React,
                and TypeScript. Optimized for maximum performance, SEO, and
                flawless responsive design.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            onClick={() => router.push("/services/machine-learning")}
            className="border border-zinc-200 dark:border-zinc-800 p-8 md:p-10 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 hover:border-emerald-500/50 transition-all flex flex-col justify-between shadow-sm cursor-pointer"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 flex items-center justify-center rounded-2xl">
                <Database size={24} />
              </div>
              <h3 className="text-4xl font-bold text-zinc-900 dark:text-white">
                84k+
              </h3>
              <h4 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200">
                Data Points Preprocessed
              </h4>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                Expertise in compressed datasets, neural networks, and Python ML
                models.
              </p>
            </div>
          </motion.div>
        </motion.section>
      </div>

      {/* Bottom CTA Banner */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-3 text-center md:text-left">
            <h3 className="text-3xl font-bold">
              Ready to build your next product?
            </h3>
            <p className="text-blue-100 max-w-xl text-sm md:text-base">
              Let's discuss your engineering requirements directly on WhatsApp
              and map out your custom project roadmap.
            </p>
          </div>
          <a
            href="https://wa.me/917501420460?text=Hi%20Syntax%20Studio,%20I'd%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-8 py-4 rounded-2xl transition-colors shadow-lg shrink-0 text-sm"
          >
            <WhatsAppIcon size={18} /> Chat on WhatsApp Now
          </a>
        </div>
      </div>
    </main>
  );
}
