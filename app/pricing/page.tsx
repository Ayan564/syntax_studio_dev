"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  MessageCircle,
  Calculator,
  Receipt,
  Plus,
  Check,
  Handshake,
} from "lucide-react";
import { WhatsAppIcon } from "../../components/whatsapp-icon";

const calculatorCategories = [
  {
    id: "platform",
    title: "1. Core Platform Architecture",
    description: "What foundational platforms are we building?",
    options: [
      { id: "landing", label: "Landing Page / Promo Site", price: 25000 },
      { id: "webapp", label: "Full-Stack Web Application", price: 85000 },
      { id: "mobile", label: "Mobile App (iOS & Android)", price: 120000 },
      { id: "internal", label: "Internal Enterprise Tool", price: 90000 },
    ],
  },
  {
    id: "design",
    title: "2. UI/UX & Brand Design",
    description: "How customized should the visual experience be?",
    options: [
      { id: "template", label: "Clean Standard Theme", price: 15000 },
      { id: "custom_ui", label: "Premium Custom UI/UX (Figma)", price: 45000 },
      { id: "branding", label: "Full Brand Identity & Logos", price: 25000 },
    ],
  },
  {
    id: "features",
    title: "3. Core Features & Integrations",
    description: "What functional capabilities does the system need?",
    options: [
      { id: "auth", label: "User Authentication & Profiles", price: 20000 },
      { id: "admin", label: "Secure Admin Dashboard", price: 35000 },
      { id: "payments", label: "Payment Gateway Integration", price: 25000 },
      { id: "api", label: "Third-Party API Integrations", price: 20000 },
      { id: "reports", label: "Automated Excel/PDF Reporting", price: 30000 },
    ],
  },
  {
    id: "intelligence",
    title: "4. Data Intelligence & Machine Learning",
    description: "Does the system require algorithmic processing?",
    options: [
      { id: "data_prep", label: "Large Dataset Preprocessing", price: 40000 },
      { id: "ml_model", label: "Custom ML Neural Network", price: 85000 },
    ],
  },
  {
    id: "devops",
    title: "5. Cloud Infrastructure & DevOps",
    description: "Where and how will this live on the internet?",
    options: [
      { id: "basic_host", label: "Standard Cloud Deployment", price: 15000 },
      {
        id: "aws_docker",
        label: "AWS + Docker + CI/CD Pipeline",
        price: 40000,
      },
    ],
  },
];

const pricingTiers = [
  {
    name: "MVP / Starter",
    price: "Starting at ₹49,999",
    features: [
      "Landing Page or Basic Web App",
      "Modern UI/UX Design",
      "Mobile Responsive & Fast",
      "Basic SEO Setup",
      "2-3 Weeks Delivery",
    ],
    color: "text-blue-500",
    buttonColor:
      "bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-black",
    whatsappText:
      "Hi%20SynthetixStudio,%20I'm%20interested%20in%20the%20MVP/Starter%20Package.",
  },
  {
    name: "Growth / Full-Stack",
    price: "Starting at ₹1,25,000",
    features: [
      "Full-Stack Next.js Architecture",
      "Custom Database (SQL/NoSQL)",
      "User Authentication",
      "API Integrations",
      "4-6 Weeks Delivery",
    ],
    color: "text-emerald-500",
    buttonColor: "bg-emerald-500 hover:bg-emerald-600 text-white",
    whatsappText:
      "Hi%20SynthetixStudio,%20I'm%20interested%20in%20the%20Growth/Full-Stack%20Package.",
    highlight: true,
  },
  {
    name: "Enterprise & ML",
    price: "Custom Quote",
    features: [
      "Machine Learning Pipelines",
      "Large Dataset Preprocessing",
      "Complex Internal Dashboards",
      "AWS Cloud DevOps / Docker",
      "Agile Sprint Delivery",
    ],
    color: "text-purple-500",
    buttonColor:
      "bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-black",
    whatsappText:
      "Hi%20SynthetixStudio,%20I'm%20interested%20in%20an%20Enterprise/ML%20custom%20solution.",
  },
];

export default function PricingPage() {
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, boolean>
  >({});

  const toggleOption = (id: string) => {
    setSelectedOptions((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  const formatINR = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };
  const getSelectedItems = () => {
    return calculatorCategories
      .flatMap((c) => c.options)
      .filter((opt) => selectedOptions[opt.id]);
  };

  const selectedItems = getSelectedItems();
  const totalPrice = selectedItems.reduce((acc, item) => acc + item.price, 0);

  const generateWhatsAppLink = () => {
    if (selectedItems.length === 0)
      return "https://wa.me/917501420460?text=Hi%20SynthetixStudio,%20I'd%20like%20to%20discuss%20a%20project.";
    const itemsText = selectedItems.map((i) => i.label).join(", ");
    const text = `Hi SynthetixStudio, I used your Budget Calculator.\n\n*Required Scope:*\n${itemsText}\n\n*Estimated Budget:* ${formatINR(totalPrice)}\n\nCan we discuss the technical details?`;
    return `https://wa.me/917501420460?text=${encodeURIComponent(text)}`;
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  return (
    <main className="min-h-screen px-6 md:px-12 pt-6 md:pt-10 pb-16 md:pb-24 max-w-7xl mx-auto overflow-hidden">
      {/* Page Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-12 text-center max-w-3xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 text-xs font-medium text-emerald-600 dark:text-emerald-400 mb-4">
          <Calculator size={14} />
          <span>Interactive Budget Estimator</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-white">
          Build Your Project Scope
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Select the specific components your project requires below to
          instantly generate a transparent, itemized budget estimate.
        </p>
      </motion.div>

      {/* Empathy & Negotiation Highlight Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-5xl mx-auto mb-16 p-[1px] rounded-3xl bg-gradient-to-r from-blue-500/40 via-emerald-500/40 to-purple-500/40 shadow-xl"
      >
        <div className="bg-white dark:bg-zinc-950 rounded-[23px] p-8 md:p-10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-emerald-500/10 blur-[50px] pointer-events-none"></div>

          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-5 border border-emerald-100 dark:border-emerald-900/50">
            <Handshake size={28} strokeWidth={2} />
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-3">
            A Partnership, Not Just a Transaction.
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
            We understand that every business is at a unique stage of growth.
            While the calculator below provides a transparent baseline,{" "}
            <span className="font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/40 px-2 py-0.5 rounded-md mx-1 border border-emerald-200/50 dark:border-emerald-800/50">
              all of our pricing is flexible and highly negotiable.
            </span>{" "}
            We are deeply committed to gracefully tailoring our solutions to
            align with both your engineering needs and your specific budgetary
            realities. Let's talk.
          </p>
        </div>
      </motion.div>

      {/* Interactive Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-12 mb-20 items-start relative">
        <div className="w-full lg:w-2/3 space-y-12">
          {calculatorCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                  {category.title}
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  {category.description}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.options.map((opt) => {
                  const isSelected = selectedOptions[opt.id];
                  return (
                    <div
                      key={opt.id}
                      onClick={() => toggleOption(opt.id)}
                      className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between h-full ${isSelected ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 shadow-[0_0_20px_-10px_rgba(16,185,129,0.3)]" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-blue-400/50 shadow-sm"}`}
                    >
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <span
                          className={`font-semibold text-sm leading-snug ${isSelected ? "text-emerald-700 dark:text-emerald-300" : "text-zinc-800 dark:text-zinc-200"}`}
                        >
                          {opt.label}
                        </span>
                        <div
                          className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${isSelected ? "bg-emerald-500 border-emerald-500 text-white" : "border-zinc-300 dark:border-zinc-700 text-transparent"}`}
                        >
                          {isSelected ? (
                            <Check size={14} strokeWidth={3} />
                          ) : (
                            <Plus size={14} className="text-zinc-400" />
                          )}
                        </div>
                      </div>
                      <div
                        className={`text-sm font-medium ${isSelected ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-500"}`}
                      >
                        + {formatINR(opt.price)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sticky Sidebar Receipt */}
        <div className="w-full lg:w-1/3 sticky top-28">
          <div className="bg-zinc-50/50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-zinc-200 dark:border-zinc-800">
              <div className="w-10 h-10 bg-zinc-200 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-900 dark:text-white">
                <Receipt size={20} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                  Estimated Scope
                </h3>
                <p className="text-xs text-zinc-500">Live Cost Calculation</p>
              </div>
            </div>
            <div className="space-y-4 mb-8 min-h-[150px]">
              {selectedItems.length === 0 ? (
                <div className="h-full flex items-center justify-center text-sm text-zinc-400 dark:text-zinc-500 italic text-center py-8">
                  Select components on the left to build your custom project
                  estimate.
                </div>
              ) : (
                selectedItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4 text-sm"
                  >
                    <span className="text-zinc-700 dark:text-zinc-300 pr-4">
                      {item.label}
                    </span>
                    <span className="font-medium text-zinc-900 dark:text-white shrink-0">
                      {formatINR(item.price)}
                    </span>
                  </div>
                ))
              )}
            </div>
            <div className="pt-6 border-t border-dashed border-zinc-300 dark:border-zinc-700 mb-8">
              <div className="flex items-end justify-between">
                <span className="text-zinc-600 dark:text-zinc-400 font-medium">
                  Total Estimate
                </span>
                <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                  {formatINR(totalPrice)}
                </span>
              </div>
            </div>
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full flex items-center justify-center gap-2 font-medium py-4 rounded-xl transition-colors shadow-sm text-sm ${totalPrice > 0 ? "bg-emerald-500 hover:bg-emerald-600 text-white" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed pointer-events-none"}`}
            >
              <WhatsAppIcon size={18} />{" "}
              {totalPrice > 0
                ? "Lock in Scope via WhatsApp"
                : "Select Features to Continue"}
            </a>
          </div>
        </div>
      </div>

      {/* Standard Packages Section */}
      <div className="max-w-7xl mx-auto border-t border-zinc-200 dark:border-zinc-800 pt-20">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
            Prefer a standard package?
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base">
            We also offer pre-scoped tiers for rapid development.
          </p>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center"
        >
          {pricingTiers.map((tier, idx) => (
            <motion.div
              variants={fadeUp}
              key={idx}
              className={`relative p-8 rounded-3xl flex flex-col h-full shadow-sm ${tier.highlight ? "border-2 border-emerald-500 lg:scale-105 shadow-[0_0_30px_-15px_rgba(16,185,129,0.3)] z-10 bg-white dark:bg-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/20"}`}
            >
              <div className="mb-6">
                <h3 className={`text-lg font-bold ${tier.color} mb-1`}>
                  {tier.name}
                </h3>
                <div className="text-2xl font-bold text-zinc-900 dark:text-white">
                  {tier.price}
                </div>
              </div>
              <div className="flex-grow space-y-3 mb-8">
                {tier.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2
                      size={16}
                      className={`${tier.color} shrink-0 mt-0.5`}
                    />
                    <span className="text-zinc-700 dark:text-zinc-300 text-xs font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
              <a
                href={`https://wa.me/917501420460?text=${tier.whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full flex items-center justify-center gap-2 font-medium py-3 rounded-xl transition-colors text-xs ${tier.buttonColor}`}
              >
                <MessageCircle size={14} /> Quick Start
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
