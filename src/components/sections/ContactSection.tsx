"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Mail,
  ArrowUpRight,
  Sparkles,
  Loader2,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { PROFILE } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import MagneticButton from "@/components/ui/MagneticButton";

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current || status === "sending") return;

    setStatus("sending");
    try {
      await emailjs.sendForm(
        PROFILE.emailjs.serviceId,
        PROFILE.emailjs.templateId,
        formRef.current,
        PROFILE.emailjs.publicKey
      );
      setStatus("sent");
      formRef.current.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-28 scroll-mt-16 px-5 sm:px-8 lg:px-12"
    >
      {/* Warm Coral-Amber Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full bg-gradient-to-r from-rose-500/20 via-amber-500/15 to-violet-500/20 blur-[135px]"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          index="05"
          eyebrow="Direct Transmission"
          title="Let&apos;s Build"
          highlight="Intelligent Systems"
          theme="coral"
          subtitle="I'd love to hear from you—reach out for AI engineering roles, collaborations, or questions!"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Panel: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <SpotlightCard
              spotlightColor="rgba(251, 113, 133, 0.22)"
              className="p-6 sm:p-8 flex-1 flex flex-col justify-between relative"
            >
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-rose-400 via-amber-400 to-violet-500 opacity-85" />

              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 mb-5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                    Open to Opportunities
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Connect With Me
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
                  Whether you are hiring for an AI Engineer, Data Scientist,
                  Data Analyst, or MLOps Engineer—or want to collaborate on
                  production LLM &amp; Computer Vision projects—my inbox is
                  always open.
                </p>

                {/* Direct Email Card */}
                <div className="mt-6 p-4 rounded-2xl bg-obsidian-950/80 border border-rose-400/20 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-400/25 flex items-center justify-center text-rose-300 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Direct Email
                      </p>
                      <a
                        href={PROFILE.socials.email}
                        className="text-sm font-medium text-slate-200 hover:text-amber-300 transition truncate block"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white transition shrink-0"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Social Links Grid */}
              <div className="mt-8 pt-6 border-t border-white/[0.08] grid grid-cols-3 gap-3">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-white/[0.03] hover:bg-amber-500/15 border border-white/[0.08] hover:border-amber-400/40 transition"
                >
                  <FaGithub
                    size={22}
                    className="text-slate-300 group-hover:text-amber-300 transition"
                  />
                  <span className="font-mono text-xs text-slate-400 group-hover:text-slate-200 flex items-center gap-0.5">
                    GitHub <ArrowUpRight className="w-3 h-3" />
                  </span>
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-white/[0.03] hover:bg-sky-500/15 border border-white/[0.08] hover:border-sky-400/40 transition"
                >
                  <FaLinkedin
                    size={22}
                    className="text-slate-300 group-hover:text-sky-300 transition"
                  />
                  <span className="font-mono text-xs text-slate-400 group-hover:text-slate-200 flex items-center gap-0.5">
                    LinkedIn <ArrowUpRight className="w-3 h-3" />
                  </span>
                </a>
                <a
                  href={PROFILE.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-white/[0.03] hover:bg-rose-500/15 border border-white/[0.08] hover:border-rose-400/40 transition"
                >
                  <FaXTwitter
                    size={20}
                    className="text-slate-300 group-hover:text-rose-300 transition"
                  />
                  <span className="font-mono text-xs text-slate-400 group-hover:text-slate-200 flex items-center gap-0.5">
                    X / Twitter <ArrowUpRight className="w-3 h-3" />
                  </span>
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Panel: Interactive EmailJS Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <SpotlightCard
              spotlightColor="rgba(251, 146, 60, 0.2)"
              className="p-6 sm:p-8 h-full relative"
            >
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-amber-400 via-rose-500 to-fuchsia-500 opacity-85" />

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    Send a Message
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-slate-500">
                  EMAILJS // ENCRYPTED RELAY
                </span>
              </div>

              <form ref={formRef} onSubmit={sendEmail} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="user_name"
                      className="block font-mono text-xs uppercase tracking-wider text-slate-400 mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="user_name"
                      type="text"
                      name="user_name"
                      placeholder="Alex Rivera"
                      required
                      className="w-full px-4 py-3.5 rounded-xl bg-obsidian-950/90 text-white placeholder:text-slate-600 border border-white/10 focus:outline-none focus:border-amber-400/70 focus:ring-2 focus:ring-amber-500/20 transition"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="user_email"
                      className="block font-mono text-xs uppercase tracking-wider text-slate-400 mb-2"
                    >
                      Your Email
                    </label>
                    <input
                      id="user_email"
                      type="email"
                      name="user_email"
                      placeholder="alex@company.ai"
                      required
                      className="w-full px-4 py-3.5 rounded-xl bg-obsidian-950/90 text-white placeholder:text-slate-600 border border-white/10 focus:outline-none focus:border-rose-400/70 focus:ring-2 focus:ring-rose-500/20 transition"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-400 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    placeholder="AI Engineer Role / Project Collaboration"
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-obsidian-950/90 text-white placeholder:text-slate-600 border border-white/10 focus:outline-none focus:border-amber-400/70 focus:ring-2 focus:ring-amber-500/20 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-400 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about the opportunity, project scope, or idea..."
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-obsidian-950/90 text-white placeholder:text-slate-600 border border-white/10 focus:outline-none focus:border-rose-400/70 focus:ring-2 focus:ring-rose-500/20 transition resize-none"
                  />
                </div>

                {/* Animated Status Banner */}
                <AnimatePresence mode="wait">
                  {status === "sent" && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-sm text-emerald-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        Message sent successfully! I&apos;ll get back to you
                        soon.
                      </span>
                    </motion.div>
                  )}
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="flex items-center gap-2.5 p-3.5 rounded-xl bg-rose-500/15 border border-rose-400/35 text-sm text-rose-200"
                    >
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>
                        Failed to send message. Please try again or email{" "}
                        {PROFILE.email} directly.
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-2">
                  <MagneticButton
                    type="submit"
                    disabled={status === "sending"}
                    strength={0.14}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 text-sm sm:text-base font-semibold text-white shadow-[0_0_32px_rgba(244,63,94,0.38)] hover:shadow-[0_0_48px_rgba(245,158,11,0.45)] disabled:opacity-60 transition flex items-center justify-center gap-2.5"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </MagneticButton>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
