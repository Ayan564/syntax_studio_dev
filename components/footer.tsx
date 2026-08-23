import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "./whatsapp-icon";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 pt-16 pb-8 md:pt-24 md:pb-12 mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6 lg:col-span-1">
            {/* BRAND LOGO & TEXT IN FOOTER */}
            <Link
              href="/"
              className="text-2xl font-bold tracking-tighter flex items-center gap-3 group"
            >
              <div className="relative w-8 h-8 group-hover:scale-110 transition-transform duration-300">
                <Image
                  src="/logo.svg"
                  alt="SynthetixStudio Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex items-center gap-1">
                <span>Synthetix</span>
                <span className="bg-black dark:bg-white text-white dark:text-black px-2 py-1 rounded-md text-lg transition-colors">
                  Studio
                </span>
              </div>
            </Link>

            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed pr-4">
              Architecting scalable software, custom machine learning pipelines,
              and intelligent enterprise systems for forward-thinking
              organizations.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/"
                  className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Selected Work
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Contact & Enquiries
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              Capabilities
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/services/web-development"
                  className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Web Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/services/machine-learning"
                  className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Data & ML Pipelines
                </Link>
              </li>
              <li>
                <Link
                  href="/services/mobile-apps"
                  className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Mobile Applications
                </Link>
              </li>
              <li>
                <Link
                  href="/services/cloud-devops"
                  className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Cloud & DevOps
                </Link>
              </li>
              <li>
                <Link
                  href="/services/internal-tools"
                  className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Enterprise Tools
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-zinc-400 mt-0.5 shrink-0" />
                <span className="text-sm text-zinc-600 dark:text-zinc-400">
                  synthetixstudiodev@gmail.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-zinc-400 mt-0.5 shrink-0" />
                <span className="text-sm text-zinc-600 dark:text-zinc-400">
                  Kolkata, India (Delivering Globally)
                </span>
              </li>
              <li className="pt-2">
                <a
                  href="https://wa.me/917501420460?text=Hi%20SynthetixStudio,%20I'd%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  <WhatsAppIcon size={16} /> Chat on WhatsApp{" "}
                  <ArrowRight size={14} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500 dark:text-zinc-500">
            © {currentYear} SynthetixStudio. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-zinc-500 dark:text-zinc-500">
            <span className="hover:text-zinc-900 dark:hover:text-white cursor-pointer transition-colors">
              Privacy Policy
            </span>
            <span className="hover:text-zinc-900 dark:hover:text-white cursor-pointer transition-colors">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
