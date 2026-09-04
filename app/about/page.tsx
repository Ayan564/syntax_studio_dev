"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Code2,
  Paintbrush,
  CheckSquare,
  Star,
  Quote,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const TEAM_CAPACITY = [
  {
    role: "Lead Full-Stack Engineer",
    type: "Developer",
    icon: Code2,
    description:
      "Architects scalable backends, high-performance frontends, and core business logic.",
  },
  {
    role: "UI/UX Director",
    type: "Designer",
    icon: Paintbrush,
    description:
      "Crafts intuitive, conversion-optimized user experiences and complete design systems.",
  },
  {
    role: "Cloud & Backend Architect",
    type: "Developer",
    icon: Code2,
    description:
      "Manages serverless infrastructure, database optimization, and secure API gateways.",
  },
  {
    role: "Product Designer",
    type: "Designer",
    icon: Paintbrush,
    description:
      "Translates complex user requirements into beautiful, wireframed interfaces.",
  },
  {
    role: "Mobile & Frontend Dev",
    type: "Developer",
    icon: Code2,
    description:
      "Builds responsive, pixel-perfect web and cross-platform mobile applications.",
  },
  {
    role: "QA Automation Engineer",
    type: "Tester",
    icon: CheckSquare,
    description:
      "Ensures zero-bug deployments through rigorous manual and automated testing.",
  },
];

const TESTIMONIALS = [
  {
    name: "Rajesh Verma",
    company: "Founder, RetailTech Solutions",
    review:
      "SynthetixStudio completely transformed our legacy management software. Their team didn't just write code; they understood our business logic and built a custom ERP that scaled flawlessly across our 12 branches.",
    rating: 5,
  },
  {
    name: "Ananya Sharma",
    company: "Operations Director, Lumina Health",
    review:
      "The UI/UX design and mobile app development they delivered were world-class. Communication was seamless, and their QA tester ensured the app was incredibly stable before launch. Highly recommended agency.",
    rating: 5,
  },
  {
    name: "Kunal Desai",
    company: "CEO, Apex Logistics Group",
    review:
      "We needed a complex data pipeline and dashboard to track our fleet. SynthetixStudio delivered it ahead of schedule. The fact that they are a legally registered MSME gave our board the confidence to partner with them.",
    rating: 5,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function AboutPage() {
  return (
    /* FIXED GAP: Reduced padding to pt-10 md:pt-12 to pull everything closer to the navbar */
    <main className="min-h-screen px-6 md:px-12 pt-10 md:pt-12 pb-24 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="max-w-3xl mb-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Trust Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-semibold mb-6 border border-blue-500/20">
            <ShieldCheck className="w-4 h-4" />
            MSME Registered Enterprise
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6">
            Engineered for scale. <br />
            <span className="text-emerald-500">Designed for impact.</span>
          </h1>

          <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
            <strong className="text-zinc-900 dark:text-zinc-200">
              SynthetixStudio
            </strong>{" "}
            is a premium software engineering brand wholly owned and operated by{" "}
            <strong className="text-zinc-900 dark:text-zinc-200">
              Runtime Technologies
            </strong>
            . We are a legally compliant, MSME-authorized agency operating out
            of India, specializing in custom web applications, enterprise
            software, and world-class UI/UX design.
          </p>

          {/* NEW: Official MSME Logo Display */}
          <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-4">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              Government Authorized
            </p>
            <div className="h-6 w-[1px] bg-zinc-200 dark:bg-zinc-800"></div>
            <Image
              src="/msme.png"
              alt="Government of India MSME Registration Logo"
              width={120}
              height={40}
              className="h-10 w-auto object-contain dark:opacity-90"
              unoptimized
            />
          </div>
        </motion.div>
      </div>

      {/* Team Capacity Section */}
      <div className="mb-24">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
            Our Engineering Capacity
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl text-lg">
            A dedicated in-house team structure featuring 3 developers, 2
            designers, and 1 QA tester ensuring every project is beautifully
            designed, robustly coded, and rigorously tested.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {TEAM_CAPACITY.map((role, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/50 transition-colors group"
            >
              <div className="w-12 h-12 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center justify-center text-emerald-500 mb-5 group-hover:scale-110 transition-transform">
                <role.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">
                {role.role}
              </h3>

              {/* Availability Badge */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold mb-4 border border-emerald-500/20">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
                Available for Allocation
              </div>

              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                {role.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Testimonials Section */}
      <div className="mb-20">
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
            Client Success Stories
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl text-lg md:mx-0 mx-auto">
            Don't just take our word for it. Here is what business leaders say
            about partnering with SynthetixStudio.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 relative shadow-sm"
            >
              <Quote className="absolute top-8 right-8 w-8 h-8 text-zinc-200 dark:text-zinc-800" />
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-emerald-500 text-emerald-500"
                  />
                ))}
              </div>
              <p className="text-zinc-700 dark:text-zinc-300 mb-8 leading-relaxed italic">
                "{testimonial.review}"
              </p>
              <div>
                <h4 className="font-bold text-zinc-900 dark:text-white">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  {testimonial.company}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-zinc-900 dark:bg-zinc-950 rounded-3xl p-10 md:p-16 text-center border border-zinc-800"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready to scale your business?
        </h2>
        <p className="text-zinc-400 max-w-2xl mx-auto mb-10 text-lg">
          Partner with a legally backed, full-stack agency that treats your
          product like its own. Let's discuss your requirements and build
          something extraordinary.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium flex items-center justify-center gap-2 transition-colors"
          >
            Start a Project
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/pricing"
            className="w-full sm:w-auto px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl font-medium transition-colors"
          >
            View Pricing
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
