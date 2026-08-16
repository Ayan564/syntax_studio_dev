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
  CheckCircle2,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";

// Database of all service details
const servicesData: Record<
  string,
  {
    title: string;
    category: string;
    icon: any;
    color: string;
    bg: string;
    description: string;
    features: string[];
    whatsappText: string;
  }
> = {
  "web-development": {
    title: "Full-Stack Web Development",
    category: "Web Engineering",
    icon: Code2,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    description:
      "Custom, high-performance web applications built on modern frameworks like Next.js, React, and TypeScript. We focus on server-side rendering for superior SEO, lightning-fast load times, and dynamic user interfaces.",
    features: [
      "Next.js & React Architecture",
      "Server-Side Rendering (SSR) & Static Generation",
      "High-Performance Tailwind CSS Styling",
      "Secure REST & GraphQL API Integration",
      "Optimized Core Web Vitals & SEO",
    ],
    whatsappText:
      "Hi%20Syntax%20Studio,%20I'm%20interested%20in%20Full-Stack%20Web%20Development.",
  },
  "mobile-apps": {
    title: "Mobile App Development",
    category: "Mobile Engineering",
    icon: Smartphone,
    color: "text-indigo-500",
    bg: "bg-indigo-500/10",
    description:
      "Cross-platform mobile applications engineered for iOS and Android. Delivering native-like fluidity, offline capabilities, and robust performance from a single codebase.",
    features: [
      "Cross-Platform Architecture",
      "Native UI/UX Polish & Fluid Animations",
      "Robust State Management & API Syncing",
      "Offline Storage & Local Caching",
      "App Store & Google Play Deployment Support",
    ],
    whatsappText:
      "Hi%20Syntax%20Studio,%20I'm%20interested%20in%20Mobile%20App%20Development.",
  },
  "ui-ux-design": {
    title: "UI/UX & Brand Design",
    category: "Design & Product",
    icon: Palette,
    color: "text-pink-500",
    bg: "bg-pink-500/10",
    description:
      "Translating complex workflows into intuitive, beautiful digital interfaces. We combine rigorous visual clarity and composition principles to deliver memorable brand identities.",
    features: [
      "Wireframing & Interactive Prototyping",
      "Custom Design Systems & Component Libraries",
      "User Journey Mapping & Usability Optimization",
      "Brand Identity, Logos & Visual Aesthetics",
      "Developer-Ready Figma Assets",
    ],
    whatsappText:
      "Hi%20Syntax%20Studio,%20I'm%20interested%20in%20UI/UX%20Design.",
  },
  "machine-learning": {
    title: "Data Preprocessing & Machine Learning",
    category: "Data Intelligence",
    icon: Network,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    description:
      "Transforming raw, complex data into actionable intelligence. We specialize in structuring massive compressed datasets, pipeline cleaning, and optimizing neural networks.",
    features: [
      "Large Dataset Cleaning & Preprocessing",
      "Neural Network Architecture & Training",
      "Python & Google Colab Pipeline Optimization",
      "Predictive Modeling & Statistical Analysis",
      "Model Evaluation & Deployment Readiness",
    ],
    whatsappText:
      "Hi%20Syntax%20Studio,%20I'm%20interested%20in%20Machine%20Learning%20Services.",
  },
  "cloud-devops": {
    title: "Cloud Infrastructure & DevOps",
    category: "Infrastructure",
    icon: Cloud,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    description:
      "Reliable, secure, and scalable cloud architectures. We set up automated CI/CD pipelines, containerized environments, and serverless hosting solutions to ensure 99.9% uptime.",
    features: [
      "AWS & Cloud Server Deployment",
      "Docker Containerization & Orchestration",
      "Automated CI/CD Pipelines",
      "Database Backup & Security Hardening",
      "Performance Monitoring & Scaling",
    ],
    whatsappText:
      "Hi%20Syntax%20Studio,%20I'm%20interested%20in%20Cloud%20and%20DevOps%20Services.",
  },
  "internal-tools": {
    title: "Corporate Internal Enterprise Tools",
    category: "Enterprise Solutions",
    icon: LayoutDashboard,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    description:
      "Replace chaotic spreadsheet workflows with secure, centralized internal apps. We build bespoke attendance trackers, automated report exporters, and client data sheets.",
    features: [
      "Automated Excel Data Exporting",
      "Custom Attendance & Time Tracking Systems",
      "Secure Role-Based Admin Dashboards",
      "Internal Workflow Automation",
      "Seamless Integration with Existing Databases",
    ],
    whatsappText:
      "Hi%20Syntax%20Studio,%20I'm%20interested%20in%20Internal%20Enterprise%20Tools.",
  },
};

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function ServiceDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const service = servicesData[resolvedParams.slug];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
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
          Back to Services
        </Link>
      </main>
    );
  }

  const IconComponent = service.icon;

  return (
    <main className="min-h-screen px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto overflow-hidden">
      {/* Back Link */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft size={16} /> Back to All Services
        </Link>
      </motion.div>

      {/* Service Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="space-y-6 max-w-4xl mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-xs font-medium text-blue-600 dark:text-blue-400">
          <span>{service.category}</span>
        </div>

        <div className="flex items-center gap-6">
          <div
            className={`w-16 h-16 ${service.bg} ${service.color} flex items-center justify-center rounded-2xl shrink-0`}
          >
            <IconComponent size={32} strokeWidth={2} />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white">
            {service.title}
          </h1>
        </div>

        <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed pt-4">
          {service.description}
        </p>
      </motion.div>

      {/* Two-Column Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
        {/* Left: Key Features & Deliverables */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-2 bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-12 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-6 shadow-sm"
        >
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Core Deliverables & Features
          </h3>
          <div className="grid grid-cols-1 gap-4 pt-2">
            {service.features.map((feature, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800/80 shadow-sm"
              >
                <CheckCircle2
                  size={20}
                  className="text-emerald-500 shrink-0 mt-0.5"
                />
                <span className="text-zinc-800 dark:text-zinc-200 font-medium text-sm md:text-base">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: WhatsApp CTA Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-zinc-50/50 dark:bg-zinc-900/20 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-6 sticky top-28 shadow-sm"
        >
          <div>
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Ready to start?
            </span>
            <h4 className="text-xl font-bold text-zinc-900 dark:text-white mt-1">
              Discuss This Project
            </h4>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Connect directly with us on WhatsApp to discuss your exact project
            scope, timeline, and requirements.
          </p>
          <a
            href={`https://wa.me/917501420460?text=${service.whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-4 rounded-xl transition-colors shadow-sm text-sm"
          >
            <MessageCircle size={18} /> Chat on WhatsApp
          </a>
          <Link
            href="/contact"
            className="w-full flex items-center justify-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black font-medium py-3 rounded-xl hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors text-sm shadow-sm"
          >
            Send Formal Enquiry
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
