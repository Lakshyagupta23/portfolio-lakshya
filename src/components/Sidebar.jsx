import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Sparkles, ArrowUpRight } from "lucide-react";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/projects", label: "Projects" },
  { path: "/ai-twin", label: "AI Twin" },
  { path: "/contact", label: "Contact" },
];

export default function TopNav() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 30 : false
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const menuBtnRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";

    const getFocusable = () => {
      if (!menuRef.current) return [];
      return Array.from(
        menuRef.current.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
    };

    const focusTimer = setTimeout(() => {
      const items = getFocusable();
      items[0]?.focus();
    }, 0);

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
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
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      } else {
        menuBtnRef.current?.focus();
      }
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-3 focus:py-2 focus:bg-[#c9a84c] focus:text-[#0e0c0a] focus:text-xs focus:font-mono focus:rounded-[2px]"
      >
        Skip to content
      </a>
      <header className={"mast " + (scrolled || menuOpen ? "mast-solid" : "")}>
        <div className="frame mast-inner">
          <Link to="/" className="brand" aria-label="Lakshya Gupta home">
            <svg viewBox="0 0 64 46" aria-hidden="true">
              <path fill="currentColor" d="M6 3h6v34h15l5 6H6z"/>
              <path d="M49 13a16 16 0 1 0 1.5 22V25H38" fill="none" stroke="currentColor" strokeWidth="5.5" />
              <path fill="currentColor" d="M56 0q.8 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9"/>
            </svg>
          </Link>
          <nav className="main-links" aria-label="Main navigation">
            {navItems.map(item => <Link to={item.path} key={item.path}
              aria-current={location.pathname === item.path ? "page" : undefined}>
              {item.path === "/ai-twin" && <Sparkles size={15}/>}
              {item.label}
              {location.pathname === item.path && <motion.span layoutId="active-nav" className="active-nav" transition={{type: "spring", damping: 26, stiffness: 310}}/>}
            </Link>)}
          </nav>
          <div className="nav-tools">
            <a href="/resumes/Lakshya_Resume.pdf" target="_blank" rel="noopener noreferrer" className="resume-link">Résumé <ArrowUpRight size={16}/></a>
          <button
            ref={menuBtnRef}
            id="mobile-menu-btn"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex md:hidden flex-col gap-[5px] p-2 cursor-pointer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <motion.span
              className="block w-5 h-[1.5px] bg-[rgba(240,236,227,0.85)]"
              animate={menuOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
            />
            <motion.span
              className="block w-5 h-[1.5px] bg-[rgba(240,236,227,0.85)]"
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.18 }}
            />
            <motion.span
              className="block w-5 h-[1.5px] bg-[rgba(240,236,227,0.85)]"
              animate={menuOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
            />
          </button>
        </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            key="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mobile-panel fixed inset-0 z-40 flex flex-col px-10"
          >
            <motion.nav
              className="flex flex-col gap-6"
              aria-label="Mobile links"
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
                closed: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
              }}
            >
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <motion.div
                    key={item.path}
                    variants={{
                      open: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
                      closed: { opacity: 0, x: -24, transition: { duration: 0.2 } },
                    }}
                  >
                    <Link
                      to={item.path}
                      aria-current={isActive ? "page" : undefined}
                      className={`font-display tracking-tight transition-colors duration-200 ${
                        isActive ? "text-gold" : "text-[rgba(240,236,227,0.72)] hover:text-[#f0ece3]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </motion.nav>
            <div className="flex gap-6 mt-10 border-t border-[rgba(240,236,227,0.1)] pt-8">
              <a
                href="https://github.com/Lakshyagupta23"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-[rgba(240,236,227,0.62)] hover:text-[#f0ece3] transition-colors duration-200"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/lakshya-gupta-822770301"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[rgba(240,236,227,0.62)] hover:text-[#f0ece3] transition-colors duration-200"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
