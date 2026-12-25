import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

const skills = [
  { cat: "Languages", items: ["Python", "C", "C++", "SQL", "JavaScript"] },
  { cat: "AI / ML & Data", items: ["Machine Learning", "Anomaly Detection (Isolation Forest)", "RAG Systems", "LLM Integration", "Computer Vision (OpenCV, Dlib)"] },
  { cat: "Frameworks & Web", items: ["React", "Next.js", "Node.js", "Express", "tRPC", "FastAPI", "Scikit-Learn"] },
  { cat: "Tools & Databases", items: ["Git", "Docker", "Postman", "MySQL", "SQLite", "TiDB", "Vercel"] },
  { cat: "Core Fundamentals", items: ["Data Structures & Algorithms", "OOP", "DBMS", "REST APIs"] },
];

const timeline = [
  {
    year: "Jan 2026 - Apr 2026",
    title: "AI Intern",
    place: "KVGAI Tech Limited (Remote)",
    detail: "Evaluated, debugged, and benchmarked LLM pipelines using Anthropic Claude and open-source models. Optimized prompt workflows, inference parameters, and response latency across production pipelines.",
  },
  {
    year: "2024 - Present",
    title: "Event Lead",
    place: "Think AI Society",
    detail: "Organized technical workshops, guest speaker sessions, and hackathon prep on AI/ML for 200+ students.",
  },
  {
    year: "2024 - Present",
    title: "Social Media Lead",
    place: "Hacksphere Society",
    detail: "Collaborated with core team members to drive technical outreach campaigns and create digital assets, boosting engagement.",
  },
  {
    year: "Sep 2025",
    title: "Bid2Code Hackathon Winner (1st Place)",
    place: "JECRC University (100+ Teams)",
    detail: "Led a 4-member team to 1st place among 100+ national teams, building an automated detection solution under 24-hour constraints.",
  },
  {
    year: "2025",
    title: "Top 5 Finalist · Hackstreet Hackathon & SIH 2025",
    place: "Meerut Institute of Technology / Smart India Hackathon",
    detail: "Ranked in the top 5 teams nationally out of 80+ participating colleges at Hackstreet for a real-time collaborative platform prototype, and built Mark My Face for SIH 2025.",
  },
  {
    year: "May 2027 (Expected)",
    title: "B.Tech · Computer Science & Engineering (AI & ML)",
    place: "Inderprastha Engineering College, Ghaziabad",
    detail: "Specializing in artificial intelligence, machine learning, anomaly detection, and full-stack web engineering.",
  },
  {
    year: "May 2023",
    title: "Senior Secondary (Class XII, CBSE)",
    place: "Greenfields Public School, New Delhi",
    detail: "Science Stream.",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" },
  transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
});

const heroFade = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function About() {
  return (
    <div className="relative min-h-screen w-full px-6 pt-28 pb-28 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">

        {/* Page header */}
        <div className="relative mb-16">
          <span className="page-num" aria-hidden="true">01</span>
          <motion.div {...heroFade(0)} className="space-y-3">
            <span className="label-tag">About Me</span>
            <h1 className="text-5xl sm:text-6xl font-extrabold font-display tracking-tight text-[#f0ece3] leading-none">
              The Person<br />Behind the Code
            </h1>
          </motion.div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16,1,0.3,1] }}
            className="mt-8 h-px bg-[rgba(201,168,76,0.2)] origin-left"
          />
        </div>

        {/* Two-column: 40/60 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* LEFT: Photo + Bio + Socials */}
          <motion.div {...fadeUp(0.1)} className="lg:col-span-4 space-y-8">
            {/* Photo */}
            <div className="relative w-full max-w-xs">
              <div className="aspect-[3/4] rounded-[3px] overflow-hidden border border-[rgba(201,168,76,0.16)]">
                <img
                  src="/lakshya.png"
                  alt="Lakshya Gupta"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Gold accent corner */}
              <div className="absolute -bottom-2 -right-2 w-16 h-16 border-r border-b border-[rgba(201,168,76,0.3)]" />
              <div className="absolute -top-2 -left-2 w-10 h-10 border-t border-l border-[rgba(201,168,76,0.3)]" />
            </div>

            {/* Bio */}
            <div className="space-y-3">
              <h2 className="text-lg font-semibold font-display text-[#f0ece3]">
                Lakshya Gupta
              </h2>
              <p className="text-sm font-sans text-[rgba(240,236,227,0.55)] leading-relaxed">
                B.Tech student specialising in AI and Machine Learning at Inderprastha Engineering College, Ghaziabad (Expected May 2027). I work at the intersection of computer vision, generative AI, and product engineering.
              </p>
              <p className="text-sm font-sans text-[rgba(240,236,227,0.55)] leading-relaxed">
                Beyond code, I participate in Nukkad Natak street theatre with Inaayat Dramatics Society, which has sharpened my communication and leadership instincts.
              </p>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-4">
              <a href="https://github.com/Lakshyagupta23" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-[rgba(240,236,227,0.62)] hover:text-[#f0ece3] transition-colors font-sans">
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a href="https://linkedin.com/in/lakshya-gupta-822770301" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-[rgba(240,236,227,0.62)] hover:text-[#f0ece3] transition-colors font-sans">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a href="mailto:lakshyagupta23.lg@gmail.com"
                className="flex items-center gap-2 text-xs text-[rgba(240,236,227,0.62)] hover:text-[#f0ece3] transition-colors font-sans">
                <Mail className="w-4 h-4" /> Email
              </a>
            </div>
          </motion.div>

          {/* RIGHT: Skills + Timeline */}
          <div className="lg:col-span-8 space-y-16">

            {/* Skills */}
            <motion.div {...fadeUp(0.2)} className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="h-px w-5 bg-[rgba(201,168,76,0.4)]" />
                <span className="label-tag">Skills</span>
              </div>

              <div className="space-y-5">
                {skills.map((s) => (
                  <div key={s.cat} className="grid grid-cols-12 gap-4 items-start">
                    <div className="col-span-12 sm:col-span-3">
                      <span
                        className="text-[10px] font-mono uppercase tracking-widest text-[rgba(240,236,227,0.58)]"
                      >
                        {s.cat}
                      </span>
                    </div>
                    <div className="col-span-12 sm:col-span-9 flex flex-wrap gap-2">
                      {s.items.map((item) => (
                        <span key={item} className="tech-pill">{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="section-divider" />

            {/* Timeline */}
            <motion.div {...fadeUp(0.3)} className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="h-px w-5 bg-[rgba(201,168,76,0.4)]" />
                <span className="label-tag">Experience & Education</span>
              </div>

              <div className="space-y-8">
                {timeline.map((item, i) => (
                  <motion.div
                    key={`${item.year}-${item.title}`}
                    className="timeline-item relative pl-10"
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    {/* Dot */}
                    <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border border-[rgba(201,168,76,0.5)] bg-[#0e0c0a]" />
                    {/* Line */}
                    <div className="timeline-line" />

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono text-[#c9a84c]">
                          {item.year}
                        </span>
                        <span className="text-[rgba(240,236,227,0.15)] text-xs">·</span>
                        <span
                          className="text-[10px] font-sans text-[rgba(240,236,227,0.58)] uppercase tracking-wider"
                        >
                          {item.place}
                        </span>
                      </div>
                      <h4
                        className="text-sm font-semibold font-display text-[#f0ece3]"
                      >
                        {item.title}
                      </h4>
                      <p
                        className="text-xs font-sans text-[rgba(240,236,227,0.68)] leading-relaxed"
                      >
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
