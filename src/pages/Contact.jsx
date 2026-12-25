import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle, AlertTriangle } from "lucide-react";

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() ?? "";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ type: null, message: "" });
  const [invalidFields, setInvalidFields] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    if (invalidFields[id]) {
      setInvalidFields((prev) => ({ ...prev, [id]: false }));
    }
  };

  const copyDirectEmail = async () => {
    try {
      await navigator.clipboard.writeText("lakshyagupta23.lg@gmail.com");
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      // ignore restricted clipboard
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    const nextInvalid = {
      name: !name,
      email: !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
      message: !message,
    };
    setInvalidFields(nextInvalid);

    if (!name || !email || !message) {
      setStatus({ type: "error", message: "Please fill in your name, email, and message." });
      return;
    }

    if (nextInvalid.email) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }

    setSubmitting(true);
    setStatus({ type: null, message: "" });

    if (CONTACT_ENDPOINT) {
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, subject, message }),
          signal: AbortSignal.timeout(15_000),
        });
        if (!res.ok) throw new Error("Failed to send");
        setStatus({ type: "success", message: "Message delivered. I will reply soon." });
        setForm({ name: "", email: "", subject: "", message: "" });
      } catch {
        setStatus({
          type: "error",
          message: "Could not deliver right now. Please email lakshyagupta23.lg@gmail.com directly.",
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Honest mailto fallback when no form backend endpoint is configured.
    const mailSubject = encodeURIComponent(subject || `Portfolio inquiry from ${name}`);
    const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const mailtoUrl = `mailto:lakshyagupta23.lg@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    setSubmitting(false);
    if (mailtoUrl.length > 1800) {
      setStatus({
        type: "info",
        message: "This message is too long for a mailto link. Please copy the email address below and send it directly.",
      });
      return;
    }
    window.location.href = mailtoUrl;
    setStatus({
      type: "info",
      message: "Attempting to open your mail app with a pre-filled draft. If nothing opened, copy lakshyagupta23.lg@gmail.com below.",
    });
  };

  const inputCls =
    "w-full rounded-[2px] border border-[rgba(240,236,227,0.14)] bg-[rgba(240,236,227,0.03)] px-4 py-3 text-sm font-sans text-[#f0ece3] placeholder:text-[rgba(240,236,227,0.5)] focus:outline-none focus:border-[rgba(201,168,76,0.55)] transition-colors duration-200";

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  });

  return (
    <div className="relative min-h-screen w-full px-6 pt-28 pb-28 md:px-12 lg:px-20 flex items-center">
      <div className="mx-auto w-full max-w-5xl">
        <div className="relative mb-16">
          <span className="page-num" aria-hidden="true">03</span>
          <motion.div {...fadeUp(0)} className="space-y-3">
            <span className="label-tag">Get In Touch</span>
            <h1 className="text-5xl sm:text-6xl font-extrabold font-display tracking-tight text-[#f0ece3] leading-none">
              Let's<br />Connect
            </h1>
          </motion.div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 h-px bg-[rgba(201,168,76,0.24)] origin-left"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <motion.div {...fadeUp(0.1)} className="lg:col-span-4 space-y-8">
            <p className="text-sm font-sans text-[rgba(240,236,227,0.7)] leading-relaxed">
              Whether you have a job opportunity, a project idea, or just want to discuss AI/ML and computer vision, drop me a line. I read and reply to everything.
            </p>

            <div className="space-y-4">
              <a href="mailto:lakshyagupta23.lg@gmail.com" className="flex items-center gap-3 group">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[rgba(201,168,76,0.28)] text-[#c9a84c] group-hover:border-[#c9a84c] transition-colors duration-200">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[rgba(240,236,227,0.56)] mb-0.5">Email</p>
                  <span className="text-xs font-sans text-[rgba(240,236,227,0.78)] group-hover:text-[#f0ece3] transition-colors">
                    lakshyagupta23.lg@gmail.com
                  </span>
                </div>
              </a>

                  <a href="tel:+918796883903" className="flex items-center gap-3 group">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[rgba(201,168,76,0.28)] text-[#c9a84c] group-hover:border-[#c9a84c] transition-colors duration-200">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[rgba(240,236,227,0.56)] mb-0.5">Phone</p>
                  <span className="text-xs font-sans text-[rgba(240,236,227,0.78)] group-hover:text-[#f0ece3] transition-colors">
                    +91 8796883903
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[rgba(201,168,76,0.28)] text-[#c9a84c]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[rgba(240,236,227,0.56)] mb-0.5">Location</p>
                  <span className="text-xs font-sans text-[rgba(240,236,227,0.78)]">Delhi, India</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="https://github.com/Lakshyagupta23" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-sans text-[rgba(240,236,227,0.62)] hover:text-[#f0ece3] transition-colors">
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a href="https://linkedin.com/in/lakshya-gupta-822770301" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-sans text-[rgba(240,236,227,0.62)] hover:text-[#f0ece3] transition-colors">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.2)} className="lg:col-span-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-[10px] font-mono uppercase tracking-widest text-[rgba(240,236,227,0.6)]">
                    Name <span className="text-[#c9a84c]">*</span>
                  </label>
                  <input type="text" id="name" value={form.name} onChange={handleChange} aria-invalid={!!invalidFields.name} placeholder="Your name" className={inputCls} required />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-[10px] font-mono uppercase tracking-widest text-[rgba(240,236,227,0.6)]">
                    Email <span className="text-[#c9a84c]">*</span>
                  </label>
                  <input type="email" id="email" value={form.email} onChange={handleChange} aria-invalid={!!invalidFields.email} placeholder="your@email.com" className={inputCls} required />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-[10px] font-mono uppercase tracking-widest text-[rgba(240,236,227,0.6)]">
                  Subject
                </label>
                <input type="text" id="subject" value={form.subject} onChange={handleChange} placeholder="What is this about?" className={inputCls} />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-[10px] font-mono uppercase tracking-widest text-[rgba(240,236,227,0.6)]">
                  Message <span className="text-[#c9a84c]">*</span>
                </label>
                <textarea id="message" rows="6" value={form.message} onChange={handleChange} aria-invalid={!!invalidFields.message} placeholder="Write your message here..." className={`${inputCls} resize-none leading-relaxed`} required />
              </div>

              <AnimatePresence mode="wait">
                {status.message && (
                  <motion.div
                    key={status.type}
                    role={status.type === "error" ? "alert" : "status"}
                    aria-live="polite"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className={`flex items-center justify-between gap-3 rounded-[2px] p-3.5 text-xs font-sans ${
                      status.type === "success"
                        ? "border border-emerald-700/50 bg-emerald-900/25 text-emerald-300"
                        : status.type === "info"
                          ? "border border-[rgba(201,168,76,0.35)] bg-[rgba(201,168,76,0.08)] text-[#e8d5a3]"
                          : "border border-red-700/50 bg-red-900/25 text-red-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {status.type === "success" ? (
                        <CheckCircle className="w-4 h-4 shrink-0" />
                      ) : status.type === "info" ? (
                        <Mail className="w-4 h-4 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                      )}
                      <span>{status.message}</span>
                    </div>
                    {status.type === "info" && (
                      <button
                        type="button"
                        onClick={copyDirectEmail}
                        className="shrink-0 px-2 py-1 text-[10px] font-mono uppercase tracking-wider border border-[rgba(201,168,76,0.4)] hover:bg-[rgba(201,168,76,0.12)] rounded-[2px] cursor-pointer"
                      >
                        {emailCopied ? "Copied" : "Copy Email"}
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <button type="submit" disabled={submitting} className="btn-gold-solid">
                <Send className="w-4 h-4" />
                <span>{submitting ? "Sending..." : CONTACT_ENDPOINT ? "Send Message" : "Open Email Draft"}</span>
              </button>
            </form>
          </motion.div>
        </div>

        <p className="mt-20 text-center text-[10px] font-mono text-[rgba(240,236,227,0.52)] tracking-widest uppercase">
          © {new Date().getFullYear()} Lakshya Gupta · All rights reserved
        </p>
      </div>
    </div>
  );
}
