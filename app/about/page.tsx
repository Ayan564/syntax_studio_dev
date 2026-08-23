"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Code, Camera, Globe } from "lucide-react";

export default function AboutPage() {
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
          About Synthetix Studio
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
        <motion.div
          variants={fadeUp}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
              The Engineering Mind
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
              Based in Kolkata, India, Synthetix Studio was founded on a
              commitment to rigorous, scalable software architecture. Rooted in
              advanced academic computer science, competitive hackathon
              prototyping, and mastering complex data structures.
            </p>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
              Great software isn't just about backend algorithms. A lifelong
              passion for photography brings a sharp, creative eye to every
              project we touch. This unique blend of analytical problem-solving
              and visual framing ensures our front-end interfaces are just as
              compelling as the systems powering them.
            </p>
          </div>

          <div className="aspect-square rounded-3xl p-3 border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/20 shadow-sm">
            <div className="w-full h-full rounded-2xl relative overflow-hidden group bg-zinc-200 dark:bg-zinc-800 cursor-default">
              <Image
                src="/myimage.png"
                alt="Founder of Synthetix Studio"
                fill
                priority
                className="object-cover origin-[60%_75%] scale-[2.5] group-hover:scale-[2.6] transition-transform duration-700 ease-in-out"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent pt-16 pb-6 px-6 flex flex-col items-center justify-end text-center z-10 pointer-events-none">
                <h4 className="text-white font-bold text-xl tracking-tight mb-2">
                  Founder & Software Engineer
                </h4>
                <div className="w-10 h-0.5 bg-blue-500 mx-auto mb-2 rounded-full"></div>
                {/* Space added below in Synthetix Studio */}
                <p className="text-zinc-300 text-[10px] uppercase tracking-widest font-medium">
                  Synthetix Studio
                </p>
              </div>
            </div>
          </div>
        </motion.div>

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
                Operating out of Kolkata, India but building for the world. We
                utilize modern stacks like Next.js and Python to deliver
                absolute world-class performance.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
