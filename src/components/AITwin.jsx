import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Copy, Check, RefreshCw, Wifi, WifiOff } from "lucide-react";

const LAKSHYA_DB = {
  responses: {
    self: "I am Lakshya Gupta, a B.Tech AI/ML student at Inderprastha Engineering College (expected May 2027). I specialise in computer vision, LLM pipeline optimisation, and full-stack development. I have interned as an AI Developer at KVGAI Tech and lead events at THINK AI and HackSphere.",
    intern: "At KVGAI Tech Limited (Jan-Apr 2026) I fine-tuned and debugged Anthropic LLMs (Claude/Opus), engineered prompt caching strategies, and optimised inference pipelines to reduce token latency and operational costs.",
    thinkai: "As Event Head at THINK AI, I manage technical events, campus seminars, and coding challenges for our AI student community at IPEC.",
    hacksphere: "As Social Media Lead for HackSphere, I direct developer branding, design outreach campaigns, and coordinate peer developer sprints and tech bootcamps.",
    sentinelflow: "SentinelFlow is a real-time DDoS Detection & Mitigation Platform (live at https://sentinelflow-web-server.onrender.com/). It uses scikit-learn Isolation Forest on a FastAPI service to detect anomalies, with a React 19 dashboard for live traffic telemetry, alert rule builders, and automated mitigation playbooks.",
    securemailscope: "SecureMailScope (SIH 26159) is a passive email cryptography and PCAP forensics console built with React, TypeScript, FastAPI, and TShark.",
    roguedex: "RogueDex is a Pokémon randomizer and team builder (live at https://rogue-dex.vercel.app/). Built with Next.js, TypeScript, and Framer Motion, it features advanced filters across all 9 generations, a team builder with challenge rules, and holographic card design.",
    markface: "Mark My Face is a Python + OpenCV + Dlib real-time face recognition attendance system I built for SIH 2025 with Team VISIONEERS. It matches 128D facial embeddings in SQLite in under 200ms per frame.",
    eventure: "Eventure is a verified college sponsorship marketplace built on Node.js, Express, and SQL. We won 1st place at the JECRC Bid2Code Hackathon (Sep 2025) by solving false sponsorship agreements with a dual-key verification system.",
    hackathons: "I won 1st place at the JECRC Bid2Code Hackathon (Eventure), participated in SIH 2025 (Mark My Face / SecureMailScope), and reached Top 5 at the Meerut Hackstreet Hackathon.",
    hire: "I combine practical AI/ML skills (LLM fine-tuning, OpenCV, FastAPI) with full-stack development. I have a track record of shipping working products under tight hackathon deadlines and strong communication from leading student tech communities.",
    contact: "Email: lakshyagupta23.lg@gmail.com | Phone: +91 9250923902 | Location: Delhi, India | LinkedIn: linkedin.com/in/lakshya-gupta-822770301 | GitHub: github.com/Lakshyagupta23",
    skills: "Languages: Python, C, C++, SQL. AI/ML: Machine Learning, Generative AI, Model Fine-Tuning, Prompt Engineering, Computer Vision (OpenCV, Dlib). Web: React, Next.js, Node.js, Express, FastAPI, TypeScript. Databases: MySQL, SQLite, TiDB.",
    education: "B.Tech in AI and ML at Inderprastha Engineering College, Ghaziabad (Expected May 2027). Class XII (Science) at Greenfields Public School, New Delhi (2023).",
  },
  keywords: [
    { match: [/\byourself\b/, /\babout you\b/, /\bwho are you\b/, /\bintroduce\b/], key: "self" },
    { match: [/\bintern\b/, /\bkvgai\b/, /\banthropic\b/, /\bclaude\b/], key: "intern" },
    { match: [/\bthink ai\b/, /\bthinkai\b/, /\bipec\b/], key: "thinkai" },
    { match: [/\bhacksphere\b/, /\bhack sphere\b/], key: "hacksphere" },
    { match: [/\bsentinelflow\b/, /\bsentinel\b/, /\bddos\b/], key: "sentinelflow" },
    { match: [/\bsecuremailscope\b/, /\bsmscope\b/, /\bpcap\b/], key: "securemailscope" },
    { match: [/\broguedex\b/, /\brogue dex\b/, /\bpokemon\b/, /\bpokedex\b/], key: "roguedex" },
    { match: [/\bmark my face\b/, /\bface recognition\b/, /\battendance\b/], key: "markface" },
    { match: [/\bhackathon\b/, /\bwon\b/, /\bprize\b/, /\bmeerut\b/, /\bhackstreet\b/], key: "hackathons" },
    { match: [/\beventure\b/, /\bsponsorship\b/, /\bbid2code\b/, /\bjecrc\b/], key: "eventure" },
    { match: [/\bhire\b/, /\bwhy should\b/, /\brecruit\b/, /\bjob\b/, /\bopportunity\b/], key: "hire" },
    { match: [/\bcontact\b/, /\bemail\b/, /\bphone\b/, /\blinkedin\b/, /\bgithub\b/, /\breach\b/, /\bdelhi\b/], key: "contact" },
    { match: [/\bskills?\b/, /\blanguages?\b/, /\bpython\b/, /\bc\+\+\b/, /\bsql\b/, /\bml\b/, /\bmachine learning\b/, /\btech\b/], key: "skills" },
    { match: [/\beducation\b/, /\bcollege\b/, /\bschool\b/, /\bb\.tech\b/, /\bdegree\b/, /\bgreenfields\b/], key: "education" },
  ],
  fallback: "I am not sure about that specific topic. Ask me about my B.Tech studies, AI internship at KVGAI Tech, projects (SentinelFlow, SecureMailScope, RogueDex, Mark My Face, Eventure), hackathon wins, or contact info!",
};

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
    throw new Error(`Chat proxy returned ${res.status}`);
  }
  const data = await res.json();
  if (!data?.reply) throw new Error("Empty response");
  return data.reply;
}

const SUGGESTED = [
  { id: "self", text: "Tell me about yourself" },
  { id: "intern", text: "Your AI/ML internship?" },
  { id: "sentinel", text: "What is SentinelFlow?" },
  { id: "roguedex", text: "What is RogueDex?" },
  { id: "hackathons", text: "Hackathon wins?" },
  { id: "hire", text: "Why should we hire you?" },
];

export default function AITwin() {
  const msgSeqRef = useRef(1);
  const copyTimerRef = useRef(null);
  const bottomRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! I am Lakshya's AI Twin. Ask me anything about his projects, internship, skills, or experience.",
      ts: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(null);
  const [isLive, setIsLive] = useState(false);
  const [fallbackNotice, setFallbackNotice] = useState("");
  const [liveHistory, setLiveHistory] = useState([]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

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
    let usedLive = false;

    try {
      aiText = await callChatProxy(liveHistory, q);
      usedLive = true;
      setLiveHistory((prev) => [
        ...prev.slice(-10),
        { role: "user", text: q },
        { role: "assistant", text: aiText },
      ]);
    } catch {
      aiText = getLocalResponse(q);
      setFallbackNotice("Live AI unavailable right now; answering from local profile data.");
    }

    setIsLive(usedLive);
    addMsg({ role: "assistant", text: aiText });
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
        text: "Chat reset. Ask me anything about Lakshya's projects, skills, or experience!",
        ts: Date.now(),
      },
    ]);
    setLiveHistory([]);
    setFallbackNotice("");
  };

  return (
    <div className="flex flex-col w-full h-full bg-[#161412] border border-[rgba(240,236,227,0.1)] rounded-[3px] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-[rgba(240,236,227,0.08)] shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-[rgba(201,168,76,0.4)] text-[#c9a84c] text-[10px] font-bold font-display">
            AI
          </div>
          <div>
            <p className="text-xs font-semibold text-[#f0ece3] font-display">AI Twin</p>
            <p className="text-[10px] text-[rgba(240,236,227,0.6)] font-mono">Lakshya Gupta</p>
          </div>
          <div
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] text-[10px] font-mono font-medium ${
              isLive
                ? "bg-emerald-900/30 border border-emerald-700/40 text-emerald-300"
                : "bg-[rgba(240,236,227,0.05)] border border-[rgba(240,236,227,0.12)] text-[rgba(240,236,227,0.6)]"
            }`}
          >
            {isLive ? <Wifi className="w-2.5 h-2.5" /> : <WifiOff className="w-2.5 h-2.5" />}
            {isLive ? "Live AI" : "Offline DB"}
          </div>
        </div>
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

      {/* Messages */}
      <div
        role="log"
        aria-live="polite"
        aria-label="Chat messages"
        className="flex-1 overflow-y-auto px-4 py-5 space-y-4 no-scrollbar"
      >
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" && (
              <div className="flex h-6 w-6 shrink-0 mt-1 items-center justify-center border border-[rgba(201,168,76,0.3)] text-[#c9a84c] text-[8px] font-bold font-display rounded-[1px]">
                AI
              </div>
            )}

            <div className={`relative group max-w-[80%] ${msg.role === "user" ? "bubble-user" : "bubble-ai"}`}>
              <div
                className={`px-4 py-3 text-xs leading-relaxed rounded-[3px] whitespace-pre-wrap font-sans ${
                  msg.role === "user"
                    ? "bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.28)] text-[#f0ece3]"
                    : "bg-[rgba(240,236,227,0.04)] border border-[rgba(240,236,227,0.1)] text-[rgba(240,236,227,0.85)] pr-9"
                }`}
              >
                {msg.text}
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
        <div className="px-4 pb-3 flex gap-2 flex-wrap">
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
      <div className="border-t border-[rgba(240,236,227,0.08)] px-4 py-3 shrink-0">
        <div className="flex items-end gap-2 rounded-[2px] border border-[rgba(240,236,227,0.14)] bg-[rgba(240,236,227,0.03)] px-3 py-2">
          <textarea
            id="ai-twin-input"
            aria-label="Ask AI Twin a question"
            rows="1"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything..."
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
