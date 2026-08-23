"use client";

import { use } from "react";
import Link from "next/link";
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
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { WhatsAppIcon } from "../../../components/whatsapp-icon";

const servicesData: Record<string, any> = {
  "web-development": {
    title: "Full-Stack Web Engineering",
    icon: Code2,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    borderColor: "border-blue-200 dark:border-blue-900",
    description:
      "Custom, lightning-fast web applications built on Next.js, React, and TypeScript. Optimized for superior SEO, speed, and seamless cross-device experiences.",
    features: [
      "Custom Next.js & React Architecture",
      "Secure API Development & Integration",
      "Database Design (SQL & NoSQL)",
      "State Management & Complex Routing",
      "Pixel-Perfect Responsive Design",
      "Advanced SEO & Performance Optimization",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
    ],
  },
  "mobile-apps": {
    title: "Mobile App Development",
    icon: Smartphone,
    color: "text-indigo-500",
    bg: "bg-indigo-500/10",
    borderColor: "border-indigo-200 dark:border-indigo-900",
    description:
      "Cross-platform mobile applications engineered for iOS and Android with native fluidity and exceptional user experiences.",
    features: [
      "Cross-Platform Codebases",
      "Native-Like Performance",
      "Push Notifications & Deep Linking",
      "Offline Mode Capabilities",
      "App Store & Play Store Deployment",
      "Secure Backend Integration",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Firebase", "Node.js"],
  },
  "landing-pages": {
    title: "Landing Page Creation",
    icon: LayoutTemplate,
    color: "text-rose-500",
    bg: "bg-rose-500/10",
    borderColor: "border-rose-200 dark:border-rose-900",
    description:
      "High-converting, visually stunning single-page websites designed specifically to launch your product, capture leads, or drive marketing campaigns.",
    features: [
      "High-Conversion Layouts",
      "Engaging Micro-Interactions",
      "Lead Generation Forms",
      "CRM & Email Marketing Integration",
      "Sub-Second Load Times",
      "A/B Testing Ready Structures",
    ],
    tech: ["Next.js", "Framer Motion", "Tailwind CSS", "Vercel", "SendGrid"],
  },
  "static-websites": {
    title: "Static Website Creation",
    icon: FileCode,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    borderColor: "border-cyan-200 dark:border-cyan-900",
    description:
      "Blazing fast, highly secure static sites ideal for portfolios, corporate blogs, and technical documentation.",
    features: [
      "Unmatched Loading Speeds",
      "Zero Database Vulnerabilities",
      "Global CDN Distribution",
      "Markdown & CMS Integration",
      "Perfect Core Web Vitals",
      "Cost-Effective Hosting",
    ],
    tech: [
      "Next.js (Static Export)",
      "MDX",
      "Tailwind CSS",
      "GitHub Pages / Vercel",
    ],
  },
  "ui-ux-design": {
    title: "UI/UX & Brand Design",
    icon: Palette,
    color: "text-pink-500",
    bg: "bg-pink-500/10",
    borderColor: "border-pink-200 dark:border-pink-900",
    description:
      "Translating complex workflows into intuitive, high-converting visual interfaces. We design systems that users love to interact with.",
    features: [
      "User Journey Mapping",
      "High-Fidelity Wireframing",
      "Interactive Prototypes",
      "Design System Creation",
      "Brand Identity & Typography",
      "Developer-Ready Figma Handoff",
    ],
    tech: ["Figma", "Adobe Creative Suite", "Framer", "Miro"],
  },
  "machine-learning": {
    title: "Data & Machine Learning",
    icon: Network,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    borderColor: "border-emerald-200 dark:border-emerald-900",
    description:
      "Transforming raw, complex data into actionable intelligence. We handle large compressed datasets, pipeline cleaning, and neural network optimization.",
    features: [
      "Massive Dataset Preprocessing",
      "Neural Network Architecture",
      "Predictive Modeling",
      "Natural Language Processing (NLP)",
      "Model Training & Validation",
      "API Deployment for Models",
    ],
    tech: [
      "Python",
      "TensorFlow",
      "Pandas",
      "NumPy",
      "Scikit-Learn",
      "Google Colab",
    ],
  },
  "cloud-devops": {
    title: "Cloud & DevOps",
    icon: Cloud,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    borderColor: "border-amber-200 dark:border-amber-900",
    description:
      "Secure cloud deployments, containerization, and automated CI/CD pipelines to ensure your applications scale effortlessly.",
    features: [
      "AWS & GCP Infrastructure",
      "Docker Containerization",
      "CI/CD Pipeline Automation",
      "Load Balancing & Auto-Scaling",
      "Database Backup Protocols",
      "Uptime Monitoring & Alerts",
    ],
    tech: ["AWS", "Docker", "GitHub Actions", "Nginx", "Linux", "Vercel"],
  },
  "internal-tools": {
    title: "Corporate Internal Tools",
    icon: LayoutDashboard,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    borderColor: "border-purple-200 dark:border-purple-900",
    description:
      "Replace chaotic spreadsheet workflows with secure, centralized internal apps. We build bespoke attendance trackers, admin panels, and automated report exporters.",
    features: [
      "Role-Based Access Control (RBAC)",
      "Secure Admin Dashboards",
      "Automated Excel/PDF Generation",
      "Custom Workflow Logic",
      "Data Visualization & Charts",
      "Legacy System API Bridges",
    ],
    tech: ["Next.js", "Node.js", "ExcelJS", "Recharts", "PostgreSQL"],
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ServiceSlugPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const service = servicesData[resolvedParams.slug];

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  if (!service) {
    return (
      <main className="min-h-screen px-6 py-24 max-w-7xl mx-auto text-center space-y-6">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-white">
          Service Not Found
        </h1>
        <p className="text-zinc-500">
          The service you are looking for does not exist.
        </p>
        <Link
          href="/services"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl font-medium"
        >
          View All Services
        </Link>
      </main>
    );
  }

  const IconComponent = service.icon;

  return (
    <main className="min-h-screen px-6 md:px-12 pt-6 md:pt-10 pb-16 md:pb-24 max-w-7xl mx-auto overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft size={16} /> Back to Services
        </Link>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="space-y-6 max-w-4xl mb-16"
      >
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${service.bg} border ${service.borderColor} text-xs font-medium ${service.color}`}
        >
          <span>SynthetixStudio Expertise</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div
            className={`w-16 h-16 ${service.bg} ${service.color} flex items-center justify-center rounded-2xl shrink-0 border ${service.borderColor}`}
          >
            <IconComponent size={32} strokeWidth={2} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
            {service.title}
          </h1>
        </div>

        <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed pt-2">
          {service.description}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start mb-24">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="md:col-span-2 space-y-8"
        >
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-4">
            What We Deliver
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {service.features.map((feature: string, idx: number) => (
              <motion.div
                variants={fadeUp}
                key={idx}
                className="flex items-start gap-3"
              >
                <CheckCircle2
                  size={20}
                  className={`${service.color} shrink-0 mt-0.5`}
                />
                <span className="text-zinc-700 dark:text-zinc-300 font-medium">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-zinc-50/50 dark:bg-zinc-900/20 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm"
        >
          <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6">
            Core Technologies
          </h3>
          <div className="flex flex-wrap gap-2">
            {service.tech.map((tech: string, i: number) => (
              <span
                key={i}
                className="px-3 py-1.5 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-sm font-medium rounded-lg shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-zinc-900 to-black dark:from-zinc-100 dark:to-white rounded-3xl p-8 md:p-12 text-white dark:text-black flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl"
      >
        <div className="space-y-3 text-center md:text-left">
          <h3 className="text-3xl font-bold">Ready to build this?</h3>
          <p className="text-zinc-400 dark:text-zinc-600 max-w-xl text-sm md:text-base">
            Let's discuss your requirements for {service.title} and map out a
            custom project roadmap.
          </p>
        </div>
        <a
          href={`https://wa.me/917501420460?text=Hi%20SynthetixStudio,%20I'm%20interested%20in%20your%20${encodeURIComponent(service.title)}%20services.`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-8 py-4 rounded-2xl transition-colors shadow-lg shrink-0"
        >
          <WhatsAppIcon size={18} /> Chat on WhatsApp
        </a>
      </motion.div>
    </main>
  );
}
