import { Link } from "react-router-dom";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  [Github, "GitHub", "https://github.com/Lakshyagupta23"],
  [Linkedin, "LinkedIn", "https://linkedin.com/in/lakshya-gupta-822770301"],
  [Mail, "Email", "mailto:lakshyagupta23.lg@gmail.com"]
];

export function Socials() {
  return <div className="socials">{links.map(([Icon, name, url]) =>
    <a href={url} key={name} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}><Icon /></a>)}</div>;
}

const india = new Intl.DateTimeFormat("en-GB", {timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit"});
export function LocalTime() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return <span className="local-time"><MapPin size={15} /> Delhi, India <span>/</span> {india.format(now)} IST</span>;
}

export function Reveal({ children, className, delay = 0 }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return <motion.div className={className} initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .07 }}
    transition={{ duration: .65, delay, ease: [.22,1,.36,1] }}>{children}</motion.div>;
}

export function Footer({ contact = true }) {
  return <footer className="frame site-end">
    {contact && <Link className="end-link" to="/contact">Let’s <em>connect.</em> <ArrowUpRight /></Link>}
    <div className="end-meta"><span>© {new Date().getFullYear()} Lakshya Gupta</span><Socials /></div>
  </footer>;
}

export function Title({ label, children }) {
  return <div className="page-intro">
    <span className="eyebrow">{label}</span>
    <h1>{children}</h1>
  </div>;
}
