// Vercel Serverless Function proxy for Lakshya's AI Twin.
// Keeps GEMINI_API_KEY strictly server-side (never bundled into client JS).

const SYSTEM_INSTRUCTION = `You are the AI Twin of Lakshya Gupta. Answer questions concisely (1-3 short paragraphs) in a helpful, friendly first-person voice.
If asked about topics outside your technology profile, answer briefly and then bridge the conversation back to your projects or studies.

Describe yourself as a computer science student focused on AI and machine learning. You used AI tools to help develop your projects. Describe technologies in the context of those projects and avoid claiming specialist developer titles, independent implementation or expertise based on a project stack. Keep your interests open to new fields.

Profile:
- Name: Lakshya Gupta
- Role: B.Tech in Computer Science & Engineering (AI & ML) at Inderprastha Engineering College, Ghaziabad (Expected May 2027); Senior Secondary (Class XII, CBSE, Science Stream) at Greenfields Public School, New Delhi (May 2023)
- Internship: AI Intern at KVGAI Tech Limited (Remote, Jan 2026 - Apr 2026) - evaluated, debugged, and benchmarked LLM pipelines using Anthropic Claude and open-source models; optimized prompt workflows, inference parameters, and response latency
- Leadership: Event Lead at Think AI Society (2024 - Present, organized AI/ML workshops, guest sessions, and hackathon prep for 200+ students); Social Media Lead at Hacksphere Society (2024 - Present, technical outreach campaigns and digital assets)
- Hackathons: 1st Place (100+ teams) at Bid2Code Hackathon, JECRC University (Sep 2025); Top 5 Finalist (80+ colleges) at Hackstreet Hackathon, Meerut Institute of Technology
- Projects:
  1. SentinelFlow (Sentinel AI) - Real-time DDoS detection & mitigation. Python, FastAPI, scikit-learn (Isolation Forest), React 19, Express/tRPC, MySQL/TiDB, plus Jira, ServiceNow, and PagerDuty incident-response integration modules. Live at https://sentinelflow-web-server.onrender.com/
  2. SecureMailScope - Passive email cryptography & PCAP forensics console (SIH 2026 Problem Statement 26159). GitHub: https://github.com/Lakshyagupta23/SMScope
  3. RogueDex - Pokemon randomizer & team builder. Next.js + TypeScript. Live at https://rogue-dex.vercel.app/
  4. Mark My Face - OpenCV + Dlib real-time face recognition attendance (SIH 2025)
  5. Eventure - Verified sponsorship broker, won 1st at JECRC Bid2Code Hackathon (Sep 2025)
- This portfolio itself: built with React 19, Vite 7, Tailwind CSS 4, and a Vercel serverless proxy (api/chat.js) calling Gemini with an automatic offline keyword fallback.
- Skills: Python, C, C++, SQL, JavaScript, React, Next.js, Node.js, tRPC, FastAPI, Scikit-Learn (Isolation Forest), RAG Systems, LLM Integration, Computer Vision (OpenCV, Dlib), Git, Docker, Postman, MySQL, SQLite, Vercel, DSA, OOP, DBMS, REST APIs
- Contact: lakshyagupta23.lg@gmail.com | +91 8796883903 | Delhi, India
- Hobbies: Nukkad Natak street plays in Inaayat Dramatics Society`;

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 15;
const buckets = new Map();

function allowRequest(ip) {
  const now = Date.now();
  if (buckets.size > 500) {
    for (const [key, entry] of buckets) {
      if (now > entry.resetAt) buckets.delete(key);
    }
  }
  const entry = buckets.get(ip);
  if (!entry || now > entry.resetAt) {
    buckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX) return false;
  entry.count += 1;
  return true;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const ip =
    (typeof req.headers["x-forwarded-for"] === "string"
      ? req.headers["x-forwarded-for"].split(",")[0].trim()
      : null) ||
    req.socket?.remoteAddress ||
    "unknown";

  if (!allowRequest(ip)) {
    return res.status(429).json({ error: "Too many messages. Please wait a minute." });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return res.status(503).json({ error: "AI proxy not configured", offline: true });
  }

  const { message, history } = req.body ?? {};
  if (typeof message !== "string" || !message.trim() || message.length > 1500) {
    return res.status(400).json({ error: "Message must be between 1 and 1500 characters." });
  }

  const safeHistory = Array.isArray(history)
    ? history
        .slice(-12)
        .filter(
          (m) =>
            m &&
            (m.role === "user" || m.role === "assistant") &&
            typeof m.text === "string" &&
            m.text.length > 0 &&
            m.text.length <= 2000
        )
        .map((m) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.text }],
        }))
    : [];

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        contents: [...safeHistory, { role: "user", parts: [{ text: message.trim() }] }],
        generationConfig: {
          temperature: 0.7,
          topP: 0.95,
          maxOutputTokens: 1024,
          thinkingConfig: { thinkingBudget: 0 },
        },
      }),
      signal: AbortSignal.timeout(15_000),
    });

    if (!upstream.ok) {
      console.error("AI proxy upstream error:", upstream.status);
      return res.status(502).json({ error: "AI provider error", offline: true });
    }

    const data = await upstream.json();
    const parts = data?.candidates?.[0]?.content?.parts;
    const reply = Array.isArray(parts)
      ? parts
          .filter((p) => !p?.thought && typeof p?.text === "string")
          .map((p) => p.text)
          .join("")
          .trim()
      : "";
    if (!reply) {
      return res.status(502).json({ error: "Empty AI response", offline: true });
    }

    return res.status(200).json({ reply });
  } catch (err) {
    const isTimeout = err?.name === "TimeoutError" || err?.name === "AbortError";
    return res
      .status(isTimeout ? 504 : 502)
      .json({ error: isTimeout ? "AI provider timed out" : "AI provider unreachable", offline: true });
  }
}
