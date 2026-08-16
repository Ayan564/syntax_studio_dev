"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle2, Loader2 } from "lucide-react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate secure form dispatch
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  return (
    <main className="min-h-screen px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto overflow-hidden">
      {/* Page Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-16 mt-6"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-xs font-medium text-blue-600 dark:text-blue-400 mb-4">
          <span>Get in Touch</span>
        </div>
        <h1 className="text-5xl font-bold tracking-tight mb-6 text-zinc-900 dark:text-white">
          Let's Talk
        </h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
          Ready to build something extraordinary? Reach out and let's discuss
          how we can engineer the perfect solution for your needs.
        </p>
      </motion.div>

      {/* Two-Column Grid */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start"
      >
        {/* Left Column: Contact Info */}
        <motion.div
          variants={fadeUp}
          className="space-y-8 bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm"
        >
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
            Direct Channels
          </h3>

          <div className="flex items-start gap-4">
            <div className="w-14 h-14 shrink-0 bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-500 flex items-center justify-center rounded-2xl border border-blue-200 dark:border-blue-900/50">
              <Mail size={24} strokeWidth={2} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
                Email
              </h4>
              <p className="text-zinc-600 dark:text-zinc-400 font-medium">
                syntaxstudiodev@gmail.com
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-14 h-14 shrink-0 bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-500 flex items-center justify-center rounded-2xl border border-purple-200 dark:border-purple-900/50">
              <MapPin size={24} strokeWidth={2} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
                Location
              </h4>
              <p className="text-zinc-600 dark:text-zinc-400 font-medium">
                India
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            We typically respond to all client inquiries and project briefs
            within 24 business hours.
          </div>
        </motion.div>

        {/* Right Column: Contact Form with Success Feedback */}
        <motion.div
          variants={fadeUp}
          className="bg-zinc-50/50 dark:bg-zinc-900/20 p-8 md:p-10 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm"
        >
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 flex items-center justify-center rounded-full mx-auto">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                Message Sent Successfully!
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-md mx-auto text-sm leading-relaxed">
                Thank you for reaching out to Syntax Studio. We have received
                your message and will get back to you within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-3 text-sm font-semibold rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
                Send a Message
              </h3>

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-zinc-900 dark:text-zinc-300 mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow text-sm"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-zinc-900 dark:text-zinc-300 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow text-sm"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-zinc-900 dark:text-zinc-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  className="w-full bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow resize-none text-sm"
                  placeholder="Tell us about your project or inquiry..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 rounded-xl transition-colors shadow-sm disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    Send Message <Send size={18} strokeWidth={2} />
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </motion.div>
    </main>
  );
}
