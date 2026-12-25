import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, ExternalLink, X } from "lucide-react";
import AITwin from "../components/AITwin";

function NeuralGraph() {
  const nodes = [
    { cx: 80, cy: 200, label: "ML" },
    { cx: 80, cy: 310, label: "CV" },
    { cx: 240, cy: 120, label: "API" },
    { cx: 240, cy: 255, label: "AI" },
    { cx: 240, cy: 380, label: "DB" },
    { cx: 390, cy: 200, label: "React" },
    { cx: 390, cy: 320, label: "Py" },
  ];
  const edges = [
    [0, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 5], [3, 6], [4, 6], [2, 3], [3, 4],
  ];
  return (
    <svg viewBox="0 0 480 480" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
        </radialGradient>
      </defs>
      {edges.map(([a, b]) => (
        <motion.line
          key={`${a}-${b}`}
          x1={nodes[a].cx} y1={nodes[a].cy}
          x2={nodes[b].cx} y2={nodes[b].cy}
          stroke="rgba(201,168,76,0.35)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.4, ease: "easeOut" }}
        />
      ))}
      {nodes.map((n) => (
        <motion.circle
          key={`halo-${n.label}`}
          cx={n.cx} cy={n.cy} r="33"
          fill="url(#nodeGrad)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.g
          key={`node-${n.label}`}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.7 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <circle cx={n.cx} cy={n.cy} r="23" fill="#161412" stroke="rgba(201,168,76,0.38)" strokeWidth="1" />
          <text x={n.cx} y={n.cy + 4} textAnchor="middle" fill="#e8d5a3" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            {n.label}
          </text>
        </motion.g>
      ))}
      <motion.circle
        cx={240} cy={255} r="27"
        fill="none"
        stroke="rgba(201,168,76,0.5)"
        strokeWidth="1"
        animate={{ r: [27, 41, 27], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

const words = ["AI & ML Student", "Hackathon Winner", "Event Lead at Think AI"];

export default function Home() {
  const [wordIdx, setWordIdx] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const modalRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % words.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!chatOpen) return;
    const prevOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";

    const getFocusable = () => {
      if (!modalRef.current) return [];
      return Array.from(
        modalRef.current.querySelectorAll('a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
    };

    const focusTimer = setTimeout(() => {
      const textarea = modalRef.current?.querySelector("#ai-twin-input");
      if (textarea instanceof HTMLElement) {
        textarea.focus();
      } else {
        getFocusable()[0]?.focus();
      }
    }, 0);

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setChatOpen(false);
        return;
      }
      if (e.key === "Tab") {
        const items = getFocusable();
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [chatOpen]);

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
  });

  const displayWord = words[wordIdx];

  return (
    <div className="relative min-h-screen w-full">
      {/* Hero */}
      <section className="relative flex min-h-screen items-center px-6 pt-24 pb-16 md:px-12 lg:px-20">
        <div className="mx-auto w-full max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <motion.div {...fadeUp(0.08)}>
                <span className="label-tag">Open to Opportunities</span>
              </motion.div>

              <div className="space-y-4">
                <motion.h1
                  className="font-display font-extrabold leading-none tracking-tighter text-[#f0ece3]"
                  style={{ fontSize: "clamp(64px, 8vw, 116px)" }}
                  {...fadeUp(0.15)}
                >
                  Lakshya<br /><em>Gupta.</em>
                </motion.h1>

                <motion.div {...fadeUp(0.24)} className="flex items-center gap-3 min-h-[28px]">
                  <div className="h-px w-8 bg-[#c9a84c] animate-line-grow" />
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={displayWord}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28 }}
                      className="text-[#c9a84c] text-base font-medium font-sans tracking-wide"
                    >
                      {displayWord}
                    </motion.span>
                  </AnimatePresence>
                </motion.div>
              </div>

              <motion.p
                {...fadeUp(0.32)}
                className="text-[rgba(240,236,227,0.7)] font-sans text-base leading-relaxed max-w-md"
              >
                I study computer science at IPEC, Ghaziabad. I learn by turning ideas into working prototypes, using AI tools to explore new approaches along the way.
              </motion.p>

              <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-3">
                <Link to="/projects" className="btn-gold">
                  View Projects <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  id="open-ai-twin-btn"
                  type="button"
                  onClick={() => setChatOpen(true)}
                  className="inline-flex items-center gap-2 font-sans text-sm font-medium text-[rgba(240,236,227,0.7)] hover:text-[#f0ece3] transition-colors duration-200 cursor-pointer px-2"
                >
                  Chat with my AI Twin <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>

              <motion.div {...fadeUp(0.48)} className="flex items-center gap-5 pt-2">
                <a href="https://github.com/Lakshyagupta23" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                  className="text-[rgba(240,236,227,0.6)] hover:text-[#f0ece3] transition-colors duration-200">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com/in/lakshya-gupta-822770301" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                  className="text-[rgba(240,236,227,0.6)] hover:text-[#f0ece3] transition-colors duration-200">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="mailto:lakshyagupta23.lg@gmail.com" aria-label="Email"
                  className="text-[rgba(240,236,227,0.6)] hover:text-[#f0ece3] transition-colors duration-200">
                  <Mail className="w-5 h-5" />
                </a>
                <a href="/resumes/Lakshya_Resume.pdf" target="_blank" rel="noopener noreferrer"
                  className="label-tag hover:border-[rgba(201,168,76,0.55)] transition-colors duration-200">
                  Résumé (PDF)
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-md mx-auto aspect-square"
            >
              <div className="absolute inset-0 rounded-full border border-[rgba(201,168,76,0.08)]" />
              <div className="absolute inset-8 rounded-full border border-[rgba(201,168,76,0.05)]" />
              <NeuralGraph />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1"
            aria-hidden="true"
          >
            <div className="w-[1px] h-10 bg-[rgba(240,236,227,0.14)] relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-4 bg-[rgba(201,168,76,0.7)] animate-scroll-dot" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-[rgba(240,236,227,0.08)] px-6 py-8 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-0 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(240,236,227,0.1)]"
          >
            {[
              { val: "5", label: "Key Projects" },
              { val: "1st", label: "JECRC Bid2Code" },
              { val: "AI Intern", label: "KVGAI Tech" },
              { val: "Top 5", label: "Hackstreet · Meerut" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center py-4 px-10 gap-1 text-center">
                <span className="text-xl font-bold font-display text-[#c9a84c]">{s.val}</span>
                <span className="text-xs font-sans text-[rgba(240,236,227,0.62)] tracking-wide uppercase">
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="px-6 pt-20 pb-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="h-px w-6 bg-[rgba(201,168,76,0.45)]" />
              <span className="label-tag">Featured Work</span>
            </div>
            <Link
              to="/projects"
              className="text-xs font-sans text-[rgba(240,236,227,0.65)] hover:text-[#f0ece3] transition-colors flex items-center gap-1"
            >
              All Projects <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                num: "01",
                title: "SentinelFlow",
                cat: "Cybersecurity · ML",
                desc: "Explore traffic spikes and review DDoS alerts in a dashboard that highlights unusual network activity.",
                live: "https://sentinelflow-web-server.onrender.com/",
                gh: "https://github.com/Lakshyagupta23/Sentinelflow-DDOS",
                tech: ["React", "FastAPI", "scikit-learn", "MySQL"],
              },
              {
                num: "02",
                title: "RogueDex",
                cat: "Web Application",
                desc: "Pick a generation, set your challenge rules and roll a team. The team builder uses live data from PokéAPI.",
                live: "https://rogue-dex.vercel.app/",
                gh: "https://github.com/Lakshyagupta23/RogueDex",
                tech: ["Next.js", "TypeScript", "PokeAPI"],
              },
            ].map((proj, i) => (
              <motion.div
                key={proj.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="card-surface rounded-[3px] p-8 group relative overflow-hidden"
              >
                <span
                  className="absolute top-4 right-6 text-7xl font-bold font-display text-[rgba(201,168,76,0.05)] pointer-events-none select-none"
                  aria-hidden="true"
                >
                  {proj.num}
                </span>

                <div className="relative z-10 space-y-4">
                  <div>
                    <p className="text-[10px] font-mono text-[rgba(232,213,163,0.85)] uppercase tracking-widest mb-1">
                      {proj.cat}
                    </p>
                    <h3 className="text-2xl font-bold font-display text-[#f0ece3]">
                      {proj.title}
                    </h3>
                  </div>

                  <p className="text-sm font-sans text-[rgba(240,236,227,0.68)] leading-relaxed">
                    {proj.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech.map((t) => (
                      <span key={t} className="tech-pill">{t}</span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-2 border-t border-[rgba(240,236,227,0.08)]">
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-sans text-[#e8d5a3] hover:text-[#f0ece3] transition-colors font-medium"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Live Site
                    </a>
                    <a
                      href={proj.gh}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-sans text-[rgba(240,236,227,0.62)] hover:text-[#f0ece3] transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" /> Repository
                    </a>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[rgba(201,168,76,0.55)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Twin Floating Button */}
      <motion.button
        id="ai-twin-float-btn"
        type="button"
        onClick={() => setChatOpen(true)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.06 }}
        className="fixed bottom-7 right-7 z-30 flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(201,168,76,0.45)] bg-[#161412] shadow-xl cursor-pointer"
        aria-label="Open AI Twin chat"
      >
        <span className="text-lg font-display font-extrabold text-[#c9a84c]" aria-hidden="true">AI</span>
        <div className="absolute inset-0 rounded-full border border-[rgba(201,168,76,0.2)] animate-live-glow pointer-events-none" />
      </motion.button>

      {/* AI Twin Modal */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            ref={modalRef}
            id="ai-twin-modal"
            role="dialog"
            aria-modal="true"
            aria-label="AI Twin chat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-3 sm:p-4 bg-[rgba(14,12,10,0.84)] backdrop-blur-sm"
            onClick={(e) => { if (e.target === e.currentTarget) setChatOpen(false); }}
          >
            <motion.div
              initial={{ scale: 0.96, y: 28, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 18, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl h-[calc(100dvh-2rem)] max-h-[700px] flex flex-col gap-2"
            >
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close AI Twin chat"
                className="self-end inline-flex items-center gap-1.5 text-xs font-sans text-[rgba(240,236,227,0.72)] hover:text-[#f0ece3] transition-colors cursor-pointer px-2 py-1"
              >
                <X className="w-4 h-4" /> Close
              </button>
              <div className="flex-1 min-h-0">
                <AITwin />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
