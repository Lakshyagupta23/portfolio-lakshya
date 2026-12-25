import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Copy, Check, RefreshCw } from "lucide-react";

const LAKSHYA_DB = {
  responses: {
    self: "I’m Lakshya Gupta, a B.Tech Computer Science & Engineering student focusing on AI and ML at Inderprastha Engineering College. I expect to graduate in May 2027. I was an AI Intern at KVGAI Tech, and I’m Event Lead at Think AI Society and Social Media Lead at Hacksphere Society.",
    intern: "At KVGAI Tech Limited (Remote, Jan 2026 - Apr 2026), I evaluated, debugged, and benchmarked LLM pipelines using Anthropic Claude and open-source models, optimizing prompt workflows, inference parameters, and response latency.",
    thinkai: "As Event Lead at Think AI Society (2024 - Present), I organize technical workshops, guest speaker sessions, and hackathon prep on AI/ML for 200+ students.",
    hacksphere: "As Social Media Lead at Hacksphere Society (2024 - Present), I collaborate with core team members to drive technical outreach campaigns and create digital assets, boosting engagement.",
    projects: "I use AI tools to help me build and explore ideas. My projects include **SentinelFlow**, **SecureMailScope** and **RogueDex**. I also worked on **Mark My Face** and **Eventure** with my teams. Ask about any project by name.",
    sentinelflow: "SentinelFlow (Sentinel AI) is a real-time DDoS Detection & Mitigation Platform (live at https://sentinelflow-web-server.onrender.com/). It combines Python, FastAPI, scikit-learn (Isolation Forest), React 19, Express/tRPC, and MySQL/TiDB, with ServiceNow, Jira, and PagerDuty integration modules (PagerDuty wired in the integration manager; Jira and ServiceNow as standalone client modules).",
    securemailscope: "SecureMailScope (SIH 2026, Problem Statement 26159) is a passive email cryptography and PCAP forensics console built with React, TypeScript, FastAPI, and TShark. Source: https://github.com/Lakshyagupta23/SMScope",
    roguedex: "RogueDex is a Pokemon randomizer and team builder (live at https://rogue-dex.vercel.app/). Built with Next.js, TypeScript, and Framer Motion, it features advanced filters across all 9 generations, a team builder with challenge rules, and holographic card design.",
    markface: "Mark My Face is a Python + OpenCV + Dlib real-time face recognition attendance system built for SIH 2025 with Team VISIONEERS. It matches 128D facial embeddings in SQLite in under 200ms per face.",
    eventure: "Eventure is a verified college sponsorship marketplace built on Node.js, Express, and SQL. We won 1st place at the JECRC Bid2Code Hackathon (Sep 2025) by solving false sponsorship agreements with a dual-key verification system.",
    hackathons: "I won 1st place (100+ teams) at the Bid2Code Hackathon at JECRC University, reached Top 5 Finalist (80+ colleges) at the Hackstreet Hackathon at Meerut Institute of Technology, participated in SIH 2025 (Mark My Face), and built SecureMailScope for SIH 2026 PS 26159.",
    hire: "I’ve evaluated and debugged language model pipelines at KVGAI Tech, led a hackathon team and organized AI workshops for 200+ students. I enjoy learning new tools and collaborating on unfamiliar problems.",
    approach: "I’m a computer science student focusing on AI and ML. I used AI tools to help develop my projects. The technologies listed describe what those projects use, and I’m still learning across different fields.",
    contact: "Email: lakshyagupta23.lg@gmail.com | Phone: +91 8796883903 | Location: Delhi, India | LinkedIn: https://linkedin.com/in/lakshya-gupta-822770301 | GitHub: https://github.com/Lakshyagupta23",
    skills: "Languages: Python, C, C++, SQL, JavaScript. Frameworks & Libraries: React, Next.js, Node.js, Express, tRPC, FastAPI, Scikit-Learn. AI/ML: Machine Learning, Anomaly Detection (Isolation Forest), RAG Systems, LLM Integration, Computer Vision (OpenCV, Dlib). Tools & Databases: Git, Docker, Postman, MySQL, SQLite, TiDB, Vercel. Core: DSA, OOP, DBMS, REST APIs.",
    education: "B.Tech in Computer Science & Engineering (AI & ML) at Inderprastha Engineering College, Ghaziabad (Expected May 2027). Senior Secondary (Class XII, CBSE, Science Stream) at Greenfields Public School, New Delhi (May 2023).",
  },
  keywords: [
    { match: [/\bfull[ -]?stack\b/i, /\bcomputer vision developer\b/i, /\bai[ -]assisted\b/i, /\b(?:use|used|using) ai\b/i, /\bhelp (?:of|from) ai\b/i], key: "approach" },
    { match: [/\bsentinelflow\b/, /\bsentinel\b/, /\bddos\b/], key: "sentinelflow" },
    { match: [/\bsecuremailscope\b/, /\bsmscope\b/, /\bpcap\b/, /\b26159\b/], key: "securemailscope" },
    { match: [/\broguedex\b/, /\brogue dex\b/, /\bpokemon\b/, /\bpokedex\b/], key: "roguedex" },
    { match: [/\bmark my face\b/, /\bface recognition\b/, /\battendance\b/], key: "markface" },
    { match: [/\beventure\b/, /\bsponsorship\b/, /\bbid2code\b/, /\bjecrc\b/], key: "eventure" },
    { match: [/\bintern\b/, /\binternship\b/, /\bkvgai\b/, /\banthropic\b/, /\bclaude\b/], key: "intern" },
    { match: [/\bthink ai\b/, /\bthinkai\b/], key: "thinkai" },
    { match: [/\bhacksphere\b/, /\bhack sphere\b/], key: "hacksphere" },
    { match: [/\beducation\b/, /\bcollege\b/, /\bschool\b/, /\bb\.tech\b/, /\bdegree\b/, /\bgreenfields\b/, /\bipec\b/], key: "education" },
    { match: [/\bprojects?\b/, /\bbuilt\b/, /\bportfolio\b/], key: "projects" },
    { match: [/\bhackathons?\b/, /\bwon\b/, /\bprize\b/, /\bmeerut\b/, /\bhackstreet\b/, /\bsih\b/], key: "hackathons" },
    { match: [/\bhire\b/, /\bwhy should\b/, /\brecruit\b/, /\bjob\b/, /\bopportunity\b/], key: "hire" },
    { match: [/\bcontact\b/, /\bemail\b/, /\bphone\b/, /\blinkedin\b/, /\bgithub\b/, /\breach\b/], key: "contact" },
    { match: [/\bskills?\b/, /\blanguages?\b/, /\bpython\b/, /\bc\+\+\b/, /\bsql\b/, /\bml\b/, /\bmachine learning\b/], key: "skills" },
    { match: [/\byourself\b/, /\babout you\b/, /\bwho are you\b/, /\bintroduce\b/], key: "self" },
  ],
  fallback: "I don’t have a saved answer for that yet. Try asking about my internship, a project by name, or how to get in touch.",
};

function renderFormattedText(text) {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s<>"')]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  const parts = String(text ?? "").split(tokenRegex);
  return parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-[#f0ece3]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code key={i} className="font-mono text-[11px] bg-[rgba(240,236,227,0.08)] px-1 py-0.5 rounded-[2px] text-[#e8d5a3]">
          {part.slice(1, -1)}
        </code>
      );
    }
    const mdLink = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (mdLink) {
      return (
        <a
          key={i}
          href={mdLink[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#e8d5a3] underline underline-offset-2 hover:text-[#f0ece3]"
        >
          {mdLink[1]}
        </a>
      );
    }
    if (/^https?:\/\//.test(part)) {
      const clean = part.replace(/[.,;!?]+$/, "");
      const trail = part.slice(clean.length);
      return (
        <React.Fragment key={i}>
          <a
            href={clean}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#e8d5a3] underline underline-offset-2 hover:text-[#f0ece3] break-all"
          >
            {clean}
          </a>
          {trail}
        </React.Fragment>
      );
    }
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
      return (
        <a
          key={i}
          href={`mailto:${part}`}
          className="text-[#e8d5a3] underline underline-offset-2 hover:text-[#f0ece3]"
        >
          {part}
        </a>
      );
    }
    return part;
  });
}

function getLocalResponse(input) {
  const q = input.toLowerCase().trim();
  for (const entry of LAKSHYA_DB.keywords) {
    if (entry.match.some((re) => re.test(q))) {
      return LAKSHYA_DB.responses[entry.key];
    }
  }
  return LAKSHYA_DB.fallback;
}

// Calls server-side Vercel proxy (/api/chat) so API keys are NEVER exposed in client JS.
async function callChatProxy(history, userMessage) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: userMessage,
      history: history.slice(-12),
    }),
  });
  if (!res.ok) {
    let detail = `Chat proxy returned ${res.status}`;
    let offline = res.status >= 500;
    try {
      const errBody = await res.json();
      if (errBody?.error) detail = errBody.error;
      if (typeof errBody?.offline === "boolean") offline = errBody.offline;
    } catch {
      // ignore non-JSON error body
    }
    const err = new Error(detail);
    err.status = res.status;
    err.offline = offline;
    throw err;
  }
  const data = await res.json();
  if (!data?.reply) {
    const err = new Error("Empty response");
    err.offline = true;
    throw err;
  }
  return data.reply;
}

const SUGGESTED = [
  { id: "projects", text: "Show me your projects" },
  { id: "intern", text: "What did you do at KVGAI?" },
  { id: "hackathons", text: "Which hackathon did you win?" },
];

export default function AITwin() {
  const msgSeqRef = useRef(1);
  const copyTimerRef = useRef(null);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);
  const didMountRef = useRef(false);

  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      text: "What would you like to know about my work?",
      ts: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(null);
  const [connMode, setConnMode] = useState("idle");
  const [fallbackNotice, setFallbackNotice] = useState("");
  const [liveHistory, setLiveHistory] = useState([]);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    bottomRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  }, [input]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const addMsg = (msg) => {
    const id = `msg-${msgSeqRef.current++}`;
    setMessages((prev) => [...prev, { id, ts: Date.now(), ...msg }]);
  };

  const handleSend = async (text) => {
    const q = (text ?? input).trim();
    if (!q || loading) return;
    setInput("");
    setFallbackNotice("");

    addMsg({ role: "user", text: q });
    setLoading(true);

    let aiText;
    try {
      aiText = await callChatProxy(liveHistory, q);
      setConnMode("live");
      setLiveHistory((prev) => [
        ...prev.slice(-10),
        { role: "user", text: q },
        { role: "assistant", text: aiText },
      ]);
      addMsg({ role: "assistant", text: aiText });
    } catch (err) {
      if (err?.status === 400 || err?.status === 429) {
        setFallbackNotice(err.message);
        setLoading(false);
        return;
      }
      setConnMode("offline");
      aiText = getLocalResponse(q);
      setFallbackNotice("Live chat is unavailable. I’m using saved answers from Lakshya’s profile.");
      addMsg({ role: "assistant", text: aiText });
    }
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const copyMsg = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: `reset-${msgSeqRef.current++}`,
        role: "assistant",
        text: "What else would you like to know?",
        ts: Date.now(),
      },
    ]);
    setLiveHistory([]);
    setFallbackNotice("");
  };

  return (
    <div className="twin flex flex-col w-full border overflow-hidden">
      <div className="twin-bar">
        <span>AI Twin &nbsp; / &nbsp; {connMode === "live" ? "Live AI" : connMode === "offline" ? "Saved answers" : "Ready"}</span>
        <button
          type="button"
          onClick={resetChat}
          className="p-2 text-[rgba(240,236,227,0.58)] hover:text-[#f0ece3] transition-colors cursor-pointer"
          aria-label="Reset chat"
          title="Reset chat"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {fallbackNotice && (
        <div
          role="status"
          aria-live="polite"
          className="px-4 py-2 text-[11px] font-sans text-[#e8d5a3] bg-[rgba(201,168,76,0.08)] border-b border-[rgba(201,168,76,0.18)]"
        >
          {fallbackNotice}
        </div>
      )}

      {messages.length === 1 && <h1>Ask about <em>Lakshya</em></h1>}
      {/* Messages */}
      <div
        role="log"
        aria-live="polite"
        aria-label="Chat messages"
        className="twin-log overflow-y-auto space-y-4 no-scrollbar"
      >
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >

            <div className="relative group max-w-[94%] min-w-0">
              <div
                className={`px-4 py-3 text-xs leading-relaxed rounded-[3px] whitespace-pre-wrap font-sans ${
                  msg.role === "user"
                    ? "bubble-user bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.28)] text-[#f0ece3]"
                    : "bubble-ai bg-[rgba(240,236,227,0.04)] border border-[rgba(240,236,227,0.1)] text-[rgba(240,236,227,0.85)] pr-9 sm:pr-4 sm:group-hover:pr-9"
                }`}
              >
                {msg.role === "assistant" ? renderFormattedText(msg.text) : msg.text}
              </div>
              {msg.role === "assistant" && (
                <button
                  type="button"
                  onClick={() => copyMsg(msg.id, msg.text)}
                  aria-label="Copy assistant response"
                  className="absolute top-2 right-2 p-1 text-[rgba(240,236,227,0.55)] hover:text-[#f0ece3] sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
                >
                  {copied === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              )}
            </div>
          </motion.div>
        ))}

        {loading && (
          <div className="flex gap-2 justify-start" aria-label="AI is typing">
            <div className="flex h-6 w-6 shrink-0 mt-1 items-center justify-center border border-[rgba(201,168,76,0.3)] text-[#c9a84c] text-[8px] font-bold font-display rounded-[1px]">
              AI
            </div>
            <div className="flex items-center gap-1.5 px-4 py-3 bg-[rgba(240,236,227,0.04)] border border-[rgba(240,236,227,0.1)] rounded-[3px]">
              <span className="animate-pulse-dot-1 w-1.5 h-1.5 rounded-full bg-[rgba(201,168,76,0.7)]" />
              <span className="animate-pulse-dot-2 w-1.5 h-1.5 rounded-full bg-[rgba(201,168,76,0.7)]" />
              <span className="animate-pulse-dot-3 w-1.5 h-1.5 rounded-full bg-[rgba(201,168,76,0.7)]" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 2 && (
        <div className="twin-prompts">
          {SUGGESTED.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSend(s.text)}
              className="text-[11px] font-sans px-2.5 py-1.5 rounded-[2px] border border-[rgba(240,236,227,0.12)] bg-[rgba(240,236,227,0.03)] text-[rgba(240,236,227,0.68)] hover:border-[rgba(201,168,76,0.4)] hover:text-[#e8d5a3] transition-colors cursor-pointer"
            >
              {s.text}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="twin-input">
        <div className="flex items-end gap-2 rounded-[2px] border border-[rgba(240,236,227,0.14)] bg-[rgba(240,236,227,0.03)] px-3 py-2">
          <textarea
            ref={textareaRef}
            id="ai-twin-input"
            aria-label="Ask AI Twin a question"
            rows="1"
            maxLength={1500}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about my experience…"
            className="flex-1 resize-none bg-transparent text-xs font-sans text-[#f0ece3] placeholder:text-[rgba(240,236,227,0.5)] focus:outline-none leading-relaxed max-h-28 overflow-y-auto no-scrollbar"
          />
          <button
            type="button"
            aria-label="Send message"
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] bg-[#c9a84c] text-[#0e0c0a] disabled:opacity-35 disabled:cursor-not-allowed hover:bg-[#e8d5a3] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
