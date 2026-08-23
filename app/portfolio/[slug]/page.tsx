"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileSpreadsheet,
  Briefcase,
  BookLock,
  ArrowLeft,
  Rocket,
  Layers,
  BarChart3,
  MessageCircle,
} from "lucide-react";

const caseStudiesData: Record<string, any> = {
  "payroll-engine": {
    title: "Automated Payroll & Attendance Engine",
    category: "Internal Enterprise Tool",
    clientType: "Corporate Operations",
    timeline: "6 Weeks",
    icon: FileSpreadsheet,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    overview:
      "A bespoke full-stack internal application designed to completely eliminate manual spreadsheet entry for daily organizational tracking and payroll processing.",
    challenge:
      "The client was losing hours every week manually compiling attendance data, tracking hours, and scrubbing internal timestamps before calculating payroll. They needed a centralized, secure dashboard that automated this entire workflow without human error.",
    architecture:
      "Built with a modern web framework, the application features a secure role-based dashboard. The core innovation is the custom Excel generation script that intercepts the raw database query, automatically calculates payroll based on logged hours, strips internal metadata, and formats the output into pristine spreadsheets.",
    impact:
      "This tool eliminated manual data scrubbing, saving the operations team hours per week. Payroll accuracy hit 100%, and external reporting became an instant, one-click process.",
    techStack: [
      "Next.js & React",
      "Tailwind CSS",
      "Node.js",
      "ExcelJS Automation",
      "Secure Authentication",
    ],
  },
  "subhamaity-associates": {
    title: "Subhamaity Associates Web Platform",
    category: "Corporate Platform",
    clientType: "Financial & Tax Consulting",
    timeline: "4 Weeks",
    icon: Briefcase,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    overview:
      "A premium, high-performance digital presence designed for a renowned financial and tax consulting firm based in West Bengal, India.",
    challenge:
      "Subhamaity Associates needed a digital platform to attract high-value clients for GST registration, IT filing, and company registration. The site needed to act not just as a brochure, but as an interactive utility that built instant trust.",
    architecture:
      "Engineered using Next.js and Tailwind CSS for a blazing-fast, responsive experience. The site leverages a global configuration system for easy content updates. Key features include an interactive location map, comprehensive service detail pages with targeted FAQs, and a custom-built GST calculator to provide immediate value to visitors.",
    impact:
      "The platform elevated the firm's digital authority. The persistent WhatsApp contact integration combined with the utility of the GST calculator significantly increased inbound client lead generation and improved onboarding times.",
    techStack: [
      "Next.js",
      "Tailwind CSS",
      "Interactive Map Integration",
      "Custom Logic Calculators",
    ],
  },
  sanctuary: {
    title: "Sanctuary: Private Diary App",
    category: "Privacy App",
    clientType: "Personal Software Tool",
    timeline: "3 Weeks",
    icon: BookLock,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    overview:
      "A distraction-free, highly secure personal diary application focused entirely on intimate thought-processing, data privacy, and a pristine user interface.",
    challenge:
      "Modern note-taking apps are cluttered with features and lack true offline privacy guarantees. There was a need for a 'sanctuary'—a digital space solely dedicated to private thoughts, free from cloud-sync anxieties and UI distractions.",
    architecture:
      "Designed with a strict 'content-first' philosophy. The UI strips away heavy navigation in favor of a clean, typography-focused writing environment. Data is handled with absolute privacy, ensuring entries remain secure and strictly personal.",
    impact:
      "Resulted in a profoundly serene writing experience. The architecture ensures that personal data remains entirely under the user's control, establishing a trusted daily habit for journaling and deep reflection.",
    techStack: [
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Secure Local Storage DB",
    ],
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function CaseStudyPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const study = caseStudiesData[resolvedParams.slug];

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  if (!study) {
    return (
      <main className="min-h-screen px-6 py-24 max-w-7xl mx-auto text-center space-y-6">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-white">
          Case Study Not Found
        </h1>
        <p className="text-zinc-500">This project could not be loaded.</p>
        <Link
          href="/portfolio"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl font-medium"
        >
          Back to Portfolio
        </Link>
      </main>
    );
  }

  const IconComponent = study.icon;

  return (
    <main className="min-h-screen px-6 md:px-12 pt-6 md:pt-10 pb-16 md:pb-24 max-w-7xl mx-auto overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft size={16} /> Back to Portfolio
        </Link>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="space-y-6 max-w-4xl mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <span>{study.category}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div
            className={`w-16 h-16 ${study.bg} ${study.color} flex items-center justify-center rounded-2xl shrink-0`}
          >
            <IconComponent size={32} strokeWidth={2} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
            {study.title}
          </h1>
        </div>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed pt-2">
          {study.overview}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 border-y border-zinc-200 dark:border-zinc-800 py-8"
      >
        <div>
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">
            Industry / Client
          </p>
          <p className="font-medium text-zinc-900 dark:text-white">
            {study.clientType}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">
            Timeline
          </p>
          <p className="font-medium text-zinc-900 dark:text-white">
            {study.timeline}
          </p>
        </div>
        <div className="col-span-2 md:col-span-2">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
            Core Technologies
          </p>
          <div className="flex flex-wrap gap-2">
            {study.techStack.map((tech: string, i: number) => (
              <span
                key={i}
                className="text-xs font-medium px-2 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
        <div className="md:col-span-2 space-y-12">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 dark:bg-red-500/10 text-red-600 dark:text-red-500 flex items-center justify-center rounded-xl">
                <Rocket size={20} />
              </div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                The Challenge
              </h2>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
              {study.challenge}
            </p>
          </motion.section>
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-500 flex items-center justify-center rounded-xl">
                <Layers size={20} />
              </div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                The Architecture
              </h2>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
              {study.architecture}
            </p>
          </motion.section>
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 flex items-center justify-center rounded-xl">
                <BarChart3 size={20} />
              </div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                The Impact
              </h2>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
              {study.impact}
            </p>
          </motion.section>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-zinc-50/50 dark:bg-zinc-900/20 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-6 sticky top-28 shadow-sm"
        >
          <div>
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Similar Requirements?
            </span>
            <h4 className="text-xl font-bold text-zinc-900 dark:text-white mt-1">
              Let's Build It
            </h4>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            If your organization is facing similar bottlenecks, reach out
            directly. We can architect a custom solution tailored to your exact
            workflow.
          </p>
          <a
            href="https://wa.me/917501420460?text=Hi%20SynthetixStudio,%20I%20saw%20your%20case%20studies%20and%20would%20like%20to%20discuss%20a%20similar%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-4 rounded-xl transition-colors shadow-sm text-sm"
          >
            <MessageCircle size={18} /> Chat on WhatsApp
          </a>
        </motion.div>
      </div>
    </main>
  );
}
