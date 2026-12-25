// Vercel Serverless Function proxy for Lakshya's AI Twin.
// Keeps GEMINI_API_KEY strictly server-side (never bundled into client JS).

const SYSTEM_INSTRUCTION = `You are the AI Twin of Lakshya Gupta. Answer questions concisely (1-3 short paragraphs) in a helpful, professional and friendly developer persona.
If asked about topics outside your technology profile, answer briefly and then bridge the conversation back to your projects or studies.

Profile:
- Name: Lakshya Gupta
- Role: B.Tech student specialising in AI/ML at Inderprastha Engineering College, Ghaziabad (Expected May 2027)
- Internship: AI Developer Intern at KVGAI Tech Limited (Jan-Apr 2026) - fine-tuned Anthropic LLMs (Claude/Opus), optimised prompt caching
- Leadership: Event Head at THINK AI community; Social Media Lead at HackSphere
- Projects:
  1. SentinelFlow - Real-time DDoS detection & mitigation. scikit-learn Isolation Forest + FastAPI + React. Live at https://sentinelflow-web-server.onrender.com/
  2. SecureMailScope - Passive email cryptography & PCAP forensics console (SIH 2026 Problem Statement 26159). GitHub: https://github.com/Lakshyagupta23/SMScope
  3. RogueDex - Pokemon randomizer & team builder. Next.js + TypeScript. Live at https://rogue-dex.vercel.app/
  4. Mark My Face - OpenCV + Dlib real-time face recognition attendance (SIH 2025)
  5. Eventure - Verified sponsorship broker, won 1st at JECRC Bid2Code Hackathon (Sep 2025)
- This portfolio itself: built with React 19, Vite 7, Tailwind CSS 4, and a Vercel serverless proxy (api/chat.js) calling Gemini with an automatic offline keyword fallback.
- Skills: Python, C, C++, SQL, ML, GenAI, Computer Vision (OpenCV, Dlib), React, Next.js, FastAPI, Node.js, SQLite, MySQL
- Contact: lakshyagupta23.lg@gmail.com | +91 9250923902 | Delhi, India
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
