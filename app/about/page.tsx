"use client";

import { motion } from "framer-motion";
import { Code, Camera, Globe } from "lucide-react";

export default function AboutPage() {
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
          <span>Our Story & Philosophy</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 text-zinc-900 dark:text-white">
          About Syntax Studio
        </h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
          Bridging the gap between complex algorithmic logic and elegant,
          user-centric design.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="space-y-20"
      >
        {/* The Story Section */}
        <motion.div
          variants={fadeUp}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
              The Engineering Mind
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
              Based in India, Syntax Studio was founded on a commitment to
              rigorous, scalable software architecture. Rooted in advanced
              academic computer science, competitive hackathon prototyping, and
              mastering complex data structures.
            </p>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
              Great software isn't just about backend algorithms. A lifelong
              passion for photography brings a sharp, creative eye to every
              project we touch. This unique blend of analytical problem-solving
              and visual framing ensures our front-end interfaces are just as
              compelling as the systems powering them.
            </p>
          </div>

          {/* Abstract Image Placeholder */}
          <div className="aspect-square rounded-3xl bg-gradient-to-tr from-blue-500/15 via-indigo-500/10 to-purple-500/15 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center p-8 shadow-sm">
            <div className="w-full h-full border border-blue-500/20 dark:border-blue-500/30 rounded-2xl flex items-center justify-center relative overflow-hidden bg-white/40 dark:bg-zinc-950/40">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
              <Camera
                className="text-blue-500 dark:text-blue-400 w-20 h-20 z-10"
                strokeWidth={1.5}
              />
            </div>
          </div>
        </motion.div>

        {/* Core Pillars Grid */}
        <motion.div variants={fadeUp} className="space-y-8">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-8">
            Our Core Pillars
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 shadow-sm hover:border-blue-500/50 transition-colors">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center rounded-2xl mb-6">
                <Code size={24} strokeWidth={2} />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">
                Technical Rigor
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                Writing clean, efficient, and maintainable code. We don't just
                build features; we engineer robust systems designed to scale
                from day one.
              </p>
            </div>

            <div className="p-8 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 shadow-sm hover:border-pink-500/50 transition-colors">
              <div className="w-12 h-12 bg-pink-100 dark:bg-pink-500/10 text-pink-600 dark:text-pink-400 flex items-center justify-center rounded-2xl mb-6">
                <Camera size={24} strokeWidth={2} />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">
                Creative Vision
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                Applying principles of photography and visual composition to
                UI/UX design, ensuring every digital product feels intuitive and
                looks premium.
              </p>
            </div>

            <div className="p-8 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 shadow-sm hover:border-purple-500/50 transition-colors">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center rounded-2xl mb-6">
                <Globe size={24} strokeWidth={2} />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">
                Global Standards
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                Operating out of India but building for the world. We utilize
                modern stacks like Next.js and Python to deliver absolute
                world-class performance.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
