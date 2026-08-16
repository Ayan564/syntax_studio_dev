"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Database,
  FileSpreadsheet,
  BrainCircuit,
  ArrowLeft,
  Rocket,
  Layers,
  BarChart3,
  MessageCircle,
} from "lucide-react";

const caseStudiesData: Record<string, any> = {
  "ml-optimization": {
    title: "Neural Network & Large Dataset Optimization",
    category: "Machine Learning",
    clientType: "Research & Data Intelligence",
    timeline: "4 Weeks",
    icon: Database,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    overview:
      "A comprehensive data engineering project focused on handling massive compressed datasets and training highly accurate neural networks.",
    challenge:
      "Processing over 84,000 raw data entries required significant memory management and data cleaning. The compressed nature of the dataset meant that traditional loading methods crashed the environment, requiring a highly optimized Google Colab pipeline.",
    architecture:
      "We utilized Python and Pandas for memory-efficient chunk reading. Once the data was cleaned and normalized, we designed a multi-layer Neural Network using TensorFlow/Keras, implementing dropout layers and early stopping to prevent overfitting.",
    impact:
      "The optimized pipeline successfully reduced data loading and preprocessing times by over 60%, allowing for rapid iteration on the Neural Network model which ultimately achieved a high degree of predictive accuracy.",
    techStack: [
      "Python",
      "TensorFlow / Keras",
      "Pandas & NumPy",
      "Google Colab",
      "Data Visualization",
    ],
  },
  "attendance-system": {
    title: "Automated Attendance & Reporting System",
    category: "Internal Enterprise Tool",
    clientType: "Corporate Operations",
    timeline: "6 Weeks",
    icon: FileSpreadsheet,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    overview:
      "A bespoke full-stack internal application designed to completely eliminate manual spreadsheet entry for daily organizational tracking.",
    challenge:
      "The client was losing hours every week manually compiling attendance data and scrubbing internal timestamps before sending reports to external stakeholders. They needed a centralized, secure dashboard that automated this entire workflow.",
    architecture:
      "Built with a modern web framework, the application features a secure role-based dashboard. The core innovation is the custom Excel generation script that intercepts the raw database query, automatically strips internal metadata, and formats the output into a pristine, client-facing spreadsheet.",
    impact:
      "This tool eliminated 100% of manual data scrubbing, saving the operations team approximately 15 hours per week. Data accuracy improved significantly, and external reporting became an instant, one-click process.",
    techStack: [
      "Next.js & React",
      "Tailwind CSS",
      "Node.js",
      "ExcelJS Automation",
      "Secure Authentication",
    ],
  },
  "algorithmic-rigor": {
    title: "Algorithmic Rigor & Hackathon Prototyping",
    category: "Core Engineering",
    clientType: "Competitive Engineering",
    timeline: "Ongoing / 24hr Sprints",
    icon: BrainCircuit,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    overview:
      "A demonstration of deep computer science fundamentals, algorithm optimization, and the ability to ship software under extreme pressure.",
    challenge:
      "Modern software requires writing code that is not just functional, but highly optimized for time and space complexity. Furthermore, translating these theoretical concepts into working applications during 24-hour hackathons tests true engineering endurance.",
    architecture:
      "By systematically solving over 225 rigorous data structure problems (Arrays, Trees, Dynamic Programming, Graphs), we built a mental library of optimal design patterns. During hackathons, this allows us to skip the 'figuring it out' phase and jump straight into rapid Next.js/Python prototyping.",
    impact:
      "The direct result is a studio capable of writing incredibly clean, scalable backend logic. Applications built by Syntax Studio don't suffer from memory leaks or N^2 loop bottlenecks because the foundation is rooted in hardcore computer science principles.",
    techStack: [
      "Advanced Data Structures",
      "Dynamic Programming",
      "Rapid Full-Stack Prototyping",
      "System Design",
      "Git Workflow",
    ],
  },
};

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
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
    <main className="min-h-screen px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto overflow-hidden">
      {/* Back Link */}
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

      {/* Hero Header */}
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

      {/* Quick Stats Bar */}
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

      {/* Deep Dive Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
        {/* Left Column: Narrative */}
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

        {/* Right Column: CTA */}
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
            href="https://wa.me/917501420460?text=Hi%20Syntax%20Studio,%20I%20saw%20your%20case%20studies%20and%20would%20like%20to%20discuss%20a%20similar%20project."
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
