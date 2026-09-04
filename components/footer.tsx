import Link from "next/link";
import Image from "next/image";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-6 md:px-12 py-12 md:py-16 mt-auto">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand Info */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <Image
                src="/logo.svg"
                alt="SynthetixStudio Logo"
                width={32}
                height={32}
                className="w-8 h-8"
                unoptimized
              />
              <span className="font-bold text-xl tracking-tight text-zinc-900 dark:text-white">
                SynthetixStudio
              </span>
            </Link>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed max-w-sm mb-6">
              Engineered for Scale. Designed for Impact. A premium software
              engineering and UI/UX design agency delivering high-performance
              digital infrastructure globally.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-semibold text-zinc-900 dark:text-white mb-5">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm text-zinc-500 dark:text-zinc-400">
              <li>
                <Link
                  href="/"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Pricing & Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect Links */}
          <div>
            <h4 className="font-semibold text-zinc-900 dark:text-white mb-5">
              Connect
            </h4>
            <ul className="space-y-3 text-sm text-zinc-500 dark:text-zinc-400">
              <li>
                <a
                  href="https://www.linkedin.com/company/synthetix-studio-dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-500 transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/917501420460"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-500 transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@synthetixstudiodev.com"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Email Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section - Legal & MSME Branding */}
        <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            <p>&copy; {currentYear} SynthetixStudio. All rights reserved.</p>
            <p className="mt-1.5">
              SynthetixStudio is a brand of{" "}
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                Runtime Technologies
              </span>{" "}
              (An MSME Registered Enterprise).
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 text-sm font-medium text-zinc-500 dark:text-zinc-400">
            <a
              href="mailto:info@synthetixstudiodev.com"
              className="hover:text-emerald-500 transition-colors"
            >
              info@synthetixstudiodev.com
            </a>
            <span className="hidden md:inline text-zinc-300 dark:text-zinc-700">
              |
            </span>
            <Link
              href="/privacy"
              className="hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="hidden md:inline text-zinc-300 dark:text-zinc-700">
              |
            </span>
            <Link
              href="/terms"
              className="hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
