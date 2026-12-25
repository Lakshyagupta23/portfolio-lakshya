import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowDown, Sparkles, X, Trophy, Award, BriefcaseBusiness } from "lucide-react";
import AITwin from "../components/AITwin";
import Sky from "../components/Sky";
import { Socials, LocalTime, Reveal, Footer } from "../components/Common";
import { WorkCard } from "../components/WorkCard";
import { projects } from "../projects";

const words = ["AI & ML Student", "Hackathon Winner", "Event Lead at Think AI"];

export default function Home() {
  const [wordIdx, setWordIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const modalRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion || paused || chatOpen) return;
    const interval = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % words.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [shouldReduceMotion, paused, chatOpen]);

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

  return (
    <>
      <section className="hero">
        <div className="frame hero-shell">
          <Sky suspended={chatOpen} paused={paused} setPaused={setPaused}/>
          <div className="hero-text">
            <span className="availability"><i/> Open to opportunities</span>
            <h1 aria-label="Lakshya Gupta"><span>Lakshya</span><em>Gupta.</em></h1>
            <div className="role-line">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={wordIdx}
                  initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-9}}
                  transition={{duration:.28}}>{words[wordIdx]}</motion.span>
              </AnimatePresence>
            </div>
            <p>I study computer science at IPEC, Ghaziabad. I learn by turning ideas into working prototypes, using AI tools to explore new approaches along the way.</p>
            <div className="hero-actions">
              <Link className="gold-action" to="/projects">View projects <ArrowUpRight /></Link>
              <button type="button" className="twin-trigger" id="open-ai-twin-btn" onClick={() => setChatOpen(true)}>
                <Sparkles /> Ask my AI Twin
              </button>
            </div>
          </div>
          <div className="hero-base"><Socials/><LocalTime/></div>
          <a href="#featured" aria-label="Scroll to featured work" className="explore"><ArrowDown /></a>
        </div>
      </section>
      <section id="featured" className="frame featured">
        <Reveal className="milestones">
          <div><Trophy/><span><b>1st place</b>JECRC Bid2Code</span></div>
          <div><BriefcaseBusiness/><span><b>AI Intern</b>KVGAI Tech</span></div>
          <div><Award/><span><b>Top 5</b>Hackstreet · Meerut</span></div>
        </Reveal>
        <Reveal className="work-title"><h2>Featured <em>work</em></h2><Link to="/projects">All five projects <ArrowUpRight/></Link></Reveal>
        <div className="work-grid">{[projects[0], projects[1]].map(project =>
          <WorkCard key={project.id} project={project} featured />)}</div>
      </section>
      <Footer />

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
    </>
  );
}
