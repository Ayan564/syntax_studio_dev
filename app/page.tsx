"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Database,
  Trophy,
  Cpu,
  Sparkles,
  ChevronDown,
  MessageCircle,
  Star,
} from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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

  const faqs = [
    {
      question: "What is your typical project turnaround time?",
      answer:
        "Turnaround times vary by scope. Landing pages and MVPs typically take 1 to 2 weeks, while full-stack web platforms and custom ML pipelines range from 3 to 6 weeks.",
    },
    {
      question: "Do you provide post-launch maintenance and support?",
      answer:
        "Yes! Every project includes post-launch monitoring, security hardening, and dedicated support to ensure smooth long-term operation.",
    },
    {
      question: "How do we handle intellectual property and NDAs?",
      answer:
        "You retain 100% ownership of all source code, design assets, and intellectual property upon project completion. We are fully open to signing custom NDAs.",
    },
    {
      question: "What is your development and communication process?",
      answer:
        "We maintain direct communication via WhatsApp and scheduled syncs, providing regular staging updates so you can test features throughout development.",
    },
  ];

  const testimonials = [
    {
      quote:
        "Syntax Studio delivered our Next.js platform ahead of schedule with flawless responsive design. Their technical depth is truly exceptional.",
      author: "Aarav Sharma",
      role: "Startup Founder",
    },
    {
      quote:
        "The internal report automation tool they built saved our team over 15 hours of manual spreadsheet work every single week.",
      author: "Priya Patel",
      role: "Operations Lead",
    },
    {
      quote:
        "From large dataset preprocessing to clean UI integration, their end-to-end execution exceeded all our expectations.",
      author: "Vikram Malhotra",
      role: "Product Director",
    },
  ];

  return (
    <main className="min-h-screen pt-8 md:pt-12 pb-16 md:pb-24 overflow-hidden">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="space-y-8 mb-20"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-xs font-medium text-blue-600 dark:text-blue-400"
          >
            <Sparkles size={14} className="text-blue-500" />
            <span>Syntax Studio — Engineering Digital Excellence</span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <motion.h1
                variants={fadeUp}
                className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] text-zinc-900 dark:text-white"
              >
                Architecting scalable software &{" "}
                <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
                  intelligent systems.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed"
              >
                We design and build high-performance full-stack web
                applications, custom machine learning pipelines, and streamlined
                internal enterprise tools.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-4 pt-2"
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
            </div>

            {/* Interactive Terminal Widget */}
            <motion.div variants={fadeUp} className="w-full">
              <div className="bg-zinc-900 dark:bg-zinc-950 border border-zinc-800 rounded-3xl p-6 font-mono text-xs text-zinc-300 shadow-2xl space-y-3">
                <div className="flex items-center gap-2 pb-3 border-b border-zinc-800">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-zinc-500 ml-2 font-sans text-xs">
                    syntax-studio ~ live-status
                  </span>
                </div>
                <div className="space-y-2 text-emerald-400">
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
                  <p className="text-zinc-400 pt-2 border-t border-zinc-800/80 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    Ready for custom enterprise & startup builds.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </div>

      {/* Infinite Tech Marquee */}
      <div className="w-full border-y border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/10 py-8 my-16 overflow-hidden relative">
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

      {/* Bento Grid Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20">
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Bento Card 1 */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-2 border border-zinc-200 dark:border-zinc-800 p-8 md:p-10 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm"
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
                flawless responsive design across all devices.
              </p>
            </div>
            <div className="pt-8 z-10">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                Learn more about web services <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>

          {/* Bento Card 2 */}
          <motion.div
            variants={fadeUp}
            className="border border-zinc-200 dark:border-zinc-800 p-8 md:p-10 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all flex flex-col justify-between shadow-sm"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-500 flex items-center justify-center rounded-2xl">
                <Cpu size={24} />
              </div>
              <h3 className="text-4xl font-bold text-zinc-900 dark:text-white">
                225+
              </h3>
              <h4 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200">
                Algorithmic Problems Solved
              </h4>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                Rigorous data structures and algorithms practice ensuring highly
                optimized, clean backend logic.
              </p>
            </div>
          </motion.div>

          {/* Bento Card 3 */}
          <motion.div
            variants={fadeUp}
            className="border border-zinc-200 dark:border-zinc-800 p-8 md:p-10 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all flex flex-col justify-between shadow-sm"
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
                Expertise in handling large compressed datasets, training neural
                networks, and deploying Python ML models.
              </p>
            </div>
          </motion.div>

          {/* Bento Card 4 */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-2 border border-zinc-200 dark:border-zinc-800 p-8 md:p-10 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 dark:opacity-5 group-hover:scale-110 transition-transform pointer-events-none">
              <Trophy size={160} />
            </div>
            <div className="space-y-4 z-10">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-500/10 text-amber-600 dark:text-amber-500 flex items-center justify-center rounded-2xl">
                <Trophy size={24} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white">
                Hackathon Winning DNA
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
                Proven ability to rapidly prototype, collaborate, and ship
                robust production-ready software under tight competitive
                deadlines.
              </p>
            </div>
            <div className="pt-8 z-10">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400 hover:underline"
              >
                View our case studies <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </motion.section>
      </div>

      {/* Client Testimonials Section (Social Proof) */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <span>Client Social Proof</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white">
            Trusted by Founders & Teams
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="p-8 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20 flex flex-col justify-between shadow-sm space-y-6"
            >
              <div className="space-y-4">
                <div className="flex gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>
              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800/80">
                <div className="font-bold text-zinc-900 dark:text-white text-sm">
                  {t.author}
                </div>
                <div className="text-xs text-zinc-500">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Client FAQ Section */}
      <div className="max-w-4xl mx-auto px-6 mb-20">
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/50 border border-purple-200 dark:border-purple-900 text-xs font-medium text-purple-600 dark:text-purple-400">
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/20 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left font-semibold text-zinc-900 dark:text-white hover:text-blue-500 transition-colors"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-200 ${openFaq === index ? "rotate-180" : ""}`}
                />
              </button>
              {openFaq === index && (
                <div className="px-6 pb-6 text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed border-t border-zinc-200/50 dark:border-zinc-800/50 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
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
            <MessageCircle size={18} /> Chat on WhatsApp Now
          </a>
        </div>
      </div>
    </main>
  );
}
