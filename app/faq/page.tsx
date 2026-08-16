"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { WhatsAppIcon } from "../../components/whatsapp-icon";

export default function FAQPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0); // Keeps the first one open by default

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const faqs = [
    {
      question: "What is your typical project turnaround time?",
      answer:
        "Turnaround times vary significantly by scope. Landing pages and MVPs typically take 1 to 2 weeks. Full-stack web platforms, mobile apps, and custom machine learning pipelines usually range from 3 to 6 weeks. We will provide an exact timeline during our initial consultation.",
    },
    {
      question: "Do you provide post-launch maintenance and support?",
      answer:
        "Absolutely. Every project includes post-launch monitoring, security hardening, and a dedicated support period to ensure smooth operation. We also offer ongoing retainer contracts for continuous updates and feature additions.",
    },
    {
      question: "How do we handle intellectual property (IP) and NDAs?",
      answer:
        "You retain 100% ownership of all source code, design assets, and intellectual property upon the final project payment. We respect your confidentiality and are fully open to signing custom Non-Disclosure Agreements (NDAs) before we even hear your idea.",
    },
    {
      question: "What is your development and communication process?",
      answer:
        "We believe in complete transparency. We maintain direct, continuous communication via WhatsApp and scheduled syncs. You will receive regular staging links, allowing you to click through and test features in real-time as they are developed.",
    },
    {
      question: "Do you only work with clients in India?",
      answer:
        "No, we operate globally! While we are proudly based in India, we work seamlessly with startups, founders, and enterprises across the US, UK, Europe, and Australia, adapting to your timezone for important meetings.",
    },
    {
      question: "What technologies do you specialize in?",
      answer:
        "Our core stack includes Next.js, React, and TypeScript for front-end experiences; Python and Node.js for backend logic; PostgreSQL and MongoDB for databases; and AWS/Docker for scalable cloud deployment.",
    },
  ];

  return (
    <main className="min-h-screen px-6 md:px-12 pt-6 md:pt-10 pb-16 md:pb-24 max-w-4xl mx-auto overflow-hidden">
      {/* Page Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-12 text-center"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/50 border border-purple-200 dark:border-purple-900 text-xs font-medium text-purple-600 dark:text-purple-400 mb-4">
          <span>Client Questions</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-white">
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl mx-auto">
          Everything you need to know about how we work, how we code, and how we
          bring your software ideas to life.
        </p>
      </motion.div>

      {/* FAQ Accordion */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="space-y-4 mb-20"
      >
        {faqs.map((faq, index) => (
          <motion.div
            variants={fadeUp}
            key={index}
            className="border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/20 overflow-hidden shadow-sm"
          >
            <button
              onClick={() => setOpenFaq(openFaq === index ? null : index)}
              className="w-full flex items-center justify-between p-6 text-left font-semibold text-zinc-900 dark:text-white hover:text-blue-500 transition-colors"
            >
              <span className="text-lg">{faq.question}</span>
              <ChevronDown
                size={20}
                className={`transition-transform duration-200 shrink-0 ml-4 ${openFaq === index ? "rotate-180 text-blue-500" : "text-zinc-400"}`}
              />
            </button>
            {openFaq === index && (
              <div className="px-6 pb-6 text-zinc-600 dark:text-zinc-400 text-base leading-relaxed border-t border-zinc-200/50 dark:border-zinc-800/50 pt-5">
                {faq.answer}
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Still have questions CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl"
      >
        <div className="space-y-3 text-center md:text-left">
          <h3 className="text-2xl font-bold">Still have a question?</h3>
          <p className="text-blue-100 text-sm md:text-base max-w-md">
            Don't hesitate to reach out. We're happy to answer any specific
            technical or process-related questions you might have.
          </p>
        </div>
        <a
          href="https://wa.me/917501420460?text=Hi%20Syntax%20Studio,%20I%20have%20a%20question%20about%20your%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-6 py-3.5 rounded-xl transition-colors shadow-sm shrink-0"
        >
          <WhatsAppIcon size={18} /> Ask on WhatsApp
        </a>
      </motion.div>
    </main>
  );
}
