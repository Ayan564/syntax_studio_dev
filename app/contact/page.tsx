"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,

          // CRITICAL FIX: Setting a clean, uniform subject and verified sender
          // prevents Google's spam filters from flagging the payload.
          subject: `Website Inquiry: ${formData.name}`,
          from_name: "SynthetixStudio Contact System",

          // This keeps the user's email safe for you to reply to without triggering DMARC spam rules
          replyto: formData.email,

          // Structured data fields
          "Client Name": formData.name,
          "Client Email": formData.email,
          Message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
      } else {
        setError(result.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError(
        "Failed to send message. Please check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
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
    <main className="min-h-screen px-6 md:px-12 pt-2 md:pt-6 pb-16 md:pb-24 max-w-7xl mx-auto overflow-hidden">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-10"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-xs font-medium text-blue-600 dark:text-blue-400 mb-4">
          <span>Get in Touch</span>
        </div>
        <h1 className="text-5xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-white">
          Let's Talk
        </h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
          Ready to build something extraordinary? Reach out and let's discuss
          how we can engineer the perfect solution for your needs.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start"
      >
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
                synthetixstudiodev@gmail.com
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
                Kolkata, India (Delivering Globally)
              </p>
            </div>
          </div>
        </motion.div>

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
                Thank you for reaching out to SynthetixStudio. We have received
                your message and will get back to you within 24 hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: "", email: "", message: "" });
                }}
                className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline mt-4"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
                Send a Message
              </h3>

              {error && (
                <div className="p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-900/50 rounded-xl flex items-start gap-3 text-red-600 dark:text-red-400 text-sm">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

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
                  value={formData.name}
                  onChange={handleChange}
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
                  value={formData.email}
                  onChange={handleChange}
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
                  value={formData.message}
                  onChange={handleChange}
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
                    <Send size={18} strokeWidth={2} /> Send Message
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
