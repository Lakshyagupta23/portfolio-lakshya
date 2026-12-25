import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    num: "01",
    id: "sentinel",
    title: "SentinelFlow",
    subtitle: "Real-Time DDoS Detection & Mitigation Platform",
    category: "Cybersecurity & Machine Learning",
    description: "A full-stack security platform for monitoring, identifying, and mitigating distributed denial-of-service threats. Combines a FastAPI ML service running scikit-learn's Isolation Forest algorithm with a React dashboard for traffic telemetry, custom alert rules, and automated incident playbooks.",
    bullets: [
      "Isolation Forest anomaly engine classifies volumetric, protocol, and application-layer traffic anomalies",
      "Real-time dashboard with request rate charts, protocol distributions, and IP entropy tracking",
      "Self-hosted auth (scrypt + JWT + optional Google/GitHub OAuth), authenticated WebSockets, tRPC API, plus PagerDuty, Jira, and ServiceNow integration modules",
    ],
    tech: ["React 19", "Tailwind CSS", "FastAPI", "scikit-learn", "Express", "tRPC 11", "MySQL / TiDB", "Drizzle ORM"],
    github: "https://github.com/Lakshyagupta23/Sentinelflow-DDOS",
    githubLabel: "View Repository",
    live: "https://sentinelflow-web-server.onrender.com/",
  },
  {
    num: "02",
    id: "securemailscope",
    title: "SecureMailScope",
    subtitle: "Passive Email Cryptography & PCAP Forensics Console",
    category: "Cybersecurity · SIH 2026 (PS 26159)",
    description: "A full-stack forensic analysis console built for Smart India Hackathon 2026 (Problem Statement 26159) to inspect SMTP, IMAP, and POP3 captures and TLS handshakes with explicit error honesty and fail-closed API authentication.",
    bullets: [
      "PyShark/TShark stream reconstruction with X.509 certificate, cipher suite, PFS, and STARTTLS auditing",
      "Downloadable forensic exports in JSON, HTML, PDF, Suricata IDS rules, and STIX bundle formats",
      "Fail-closed Bearer token auth, SQLite WAL persistence, and opt-in SHA-256-pinned Isolation Forest ML",
    ],
    tech: ["React 19", "TypeScript", "FastAPI", "PyShark", "SQLite", "Tailwind CSS"],
    github: "https://github.com/Lakshyagupta23/SMScope",
    githubLabel: "View Repository",
    live: null,
  },
  {
    num: "03",
    id: "roguedex",
    title: "RogueDex",
    subtitle: "Pokémon Randomizer & Team Builder",
    category: "Web Application",
    description: "A type-safe web application for Pokémon enthusiasts featuring a randomizer engine, competitive team builder, and comprehensive Pokédex. Built with Next.js and TypeScript with data sourced live from PokeAPI, wrapped in a holographic design system.",
    bullets: [
      "Advanced filter panel across Generations 1-9, all types, legendary/mythical/paradox statuses",
      "Team builder randomizer with rule constraints for Nuzlocke-style challenges",
      "Next.js App Router with dynamic API routes for fast, type-safe PokeAPI integration",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PokeAPI", "Framer Motion"],
    github: "https://github.com/Lakshyagupta23/RogueDex",
    githubLabel: "View Repository",
    live: "https://rogue-dex.vercel.app/",
  },
  {
    num: "04",
    id: "markface",
    title: "Mark My Face",
    subtitle: "Face Recognition Attendance System",
    category: "Computer Vision · SIH 2025",
    description: "A Python-based face recognition attendance system engineered for SIH 2025. Uses Dlib's 68-point landmark predictor and a deep-metric ResNet model to log attendance in under 200ms per face, with full-session reporting stored in SQLite.",
    bullets: [
      "Dlib 68-point landmark predictor selected over MediaPipe for superior classroom lighting tolerance",
      "128-dimensional facial embeddings matched against registered employee/student database in SQLite",
      "Sub-200ms attendance verification per face with automated session logging",
    ],
    tech: ["Python", "OpenCV", "Dlib", "SQLite", "NumPy"],
    github: "https://github.com/Lakshyagupta23",
    githubLabel: "GitHub Profile",
    live: null,
  },
  {
    num: "05",
    id: "eventure",
    title: "Eventure",
    subtitle: "Verified College Events Sponsorship Platform",
    category: "Full-Stack · Hackathon Winner",
    description: "A dual-key verified sponsorship marketplace connecting student event organisers with corporate sponsors. Won 1st place at JECRC Bid2Code Hackathon (Sep 2025). Implements a signed contract verification system to eliminate false sponsorship agreements common on informal channels.",
    bullets: [
      "Dual-key verification flow: both parties must sign off for a sponsorship contract to activate",
      "Corporate and event-host profile dashboards with deal tracking and status management",
      "Node.js + Express REST API with SQL relational schema for verified agreement records",
    ],
    tech: ["Node.js", "Express", "SQL", "HTML/CSS", "JavaScript"],
    github: "https://github.com/Lakshyagupta23",
    githubLabel: "GitHub Profile",
    live: null,
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" },
  transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
});

const heroFade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Projects() {
  return (
    <div className="relative min-h-screen w-full px-6 pt-28 pb-28 md:px-12 lg:px-20">
      <div className="mx-auto max-w-5xl">

        {/* Page header */}
        <div className="relative mb-16">
          <span className="page-num" aria-hidden="true">02</span>
          <motion.div {...heroFade(0)} className="space-y-3">
            <span className="label-tag">Selected Work</span>
            <h1 className="text-5xl sm:text-6xl font-extrabold font-display tracking-tight text-[#f0ece3] leading-none">
              Projects &<br />Engineering
            </h1>
          </motion.div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16,1,0.3,1] }}
            className="mt-8 h-px bg-[rgba(201,168,76,0.2)] origin-left"
          />
        </div>

        {/* Project cards */}
        <div className="space-y-6">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              {...fadeUp(idx * 0.1)}
              className="card-surface rounded-[3px] p-8 md:p-10 group relative overflow-hidden"
            >
              {/* Large project number watermark */}
              <span
                className="absolute top-6 right-8 font-bold font-display text-[rgba(201,168,76,0.05)] pointer-events-none select-none"
                style={{ fontSize: "clamp(60px, 8vw, 110px)", lineHeight: 1 }}
                aria-hidden="true"
              >
                {proj.num}
              </span>

              <div className="relative z-10 space-y-6">
                {/* Header */}
                <div className="space-y-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-[10px] text-[rgba(201,168,76,0.7)] font-mono uppercase tracking-widest">
                      {proj.category}
                    </span>
                  </div>
                  <h2 className="text-3xl font-bold font-display text-[#f0ece3]">
                    {proj.title}
                  </h2>
                  <p
                    className="text-sm font-sans text-[rgba(240,236,227,0.66)] font-medium"
                  >
                    {proj.subtitle}
                  </p>
                </div>

                <div className="h-px bg-[rgba(240,236,227,0.05)]" />

                {/* Two columns */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  {/* Description */}
                  <div className="md:col-span-7 space-y-5">
                    <p
                      className="text-sm font-sans text-[rgba(240,236,227,0.72)] leading-relaxed"
                    >
                      {proj.description}
                    </p>

                    <ul className="space-y-2">
                      {proj.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3 text-xs font-sans text-[rgba(240,236,227,0.64)]">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-[rgba(201,168,76,0.7)] shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech + Links */}
                  <div className="md:col-span-5 space-y-6">
                    <div>
                      <p
                        className="text-[10px] font-mono uppercase tracking-widest text-[rgba(240,236,227,0.58)] mb-2"
                      >
                        Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {proj.tech.map((t) => (
                          <span key={t} className="tech-pill">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold text-xs"
                        style={{ justifyContent: "center" }}
                      >
                        <Github className="w-4 h-4" /> {proj.githubLabel}
                      </a>
                      {proj.live && (
                        <a
                          href={proj.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 text-xs font-sans text-[rgba(240,236,227,0.68)] hover:text-[#f0ece3] transition-colors py-2"
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> View Live Site
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom gold border on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[rgba(201,168,76,0.5)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
