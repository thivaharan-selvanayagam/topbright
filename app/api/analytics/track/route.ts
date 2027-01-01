import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import type { TrafficEvent } from "@/lib/types";

export const dynamic = "force-dynamic";

const MAX_EVENTS = 2000;

const AI_BOTS: { pattern: RegExp; name: string }[] = [
  { pattern: /GPTBot/i, name: "GPTBot (OpenAI)" },
  { pattern: /ChatGPT-User/i, name: "ChatGPT-User" },
  { pattern: /OAI-SearchBot/i, name: "OAI-SearchBot" },
  { pattern: /ClaudeBot/i, name: "ClaudeBot (Anthropic)" },
  { pattern: /Claude-Web/i, name: "Claude-Web" },
  { pattern: /PerplexityBot/i, name: "PerplexityBot" },
  { pattern: /Perplexity-User/i, name: "Perplexity-User" },
  { pattern: /Google-Extended/i, name: "Google-Extended (Gemini)" },
  { pattern: /Applebot-Extended/i, name: "Applebot-Extended" },
  { pattern: /cohere-ai/i, name: "Cohere AI" },
  { pattern: /CCBot/i, name: "Common Crawl (CCBot)" },
];

const SEARCH_BOTS: { pattern: RegExp; name: string }[] = [
  { pattern: /Googlebot/i, name: "Googlebot" },
  { pattern: /Bingbot/i, name: "Bingbot" },
  { pattern: /YandexBot/i, name: "YandexBot" },
  { pattern: /DuckDuckBot/i, name: "DuckDuckBot" },
  { pattern: /Applebot/i, name: "Applebot" },
  { pattern: /Slurp/i, name: "Yahoo Slurp" },
  { pattern: /facebookexternalhit/i, name: "Facebook Preview" },
  { pattern: /WhatsApp/i, name: "WhatsApp Preview" },
  { pattern: /Twitterbot/i, name: "Twitterbot" },
  { pattern: /bot|crawler|spider|headless/i, name: "Other Bot" },
];

function classifyVisitor(ua: string): {
  visitorType: TrafficEvent["visitorType"];
  botName?: string;
} {
  for (const bot of AI_BOTS) {
    if (bot.pattern.test(ua)) {
      return { visitorType: "AI Crawler", botName: bot.name };
    }
  }
  for (const bot of SEARCH_BOTS) {
    if (bot.pattern.test(ua)) {
      return { visitorType: "Search Bot", botName: bot.name };
    }
  }
  return { visitorType: "Human" };
}

function parseDevice(
  ua: string,
  isBot: boolean
): TrafficEvent["device"] {
  if (isBot) return "Bot";
  if (/iPad|Tablet|PlayBook|Silk|(android(?!.*mobile))/i.test(ua)) {
    return "Tablet";
  }
  if (/Mobile|iPhone|iPod|Android|BlackBerry|IEMobile|Opera Mini/i.test(ua)) {
    return "Mobile";
  }
  return "Desktop";
}

function parseBrowser(ua: string, isBot: boolean): string {
  if (isBot) return "Bot";
  if (/Edg\//i.test(ua)) return "Edge";
  if (/OPR\/|Opera/i.test(ua)) return "Opera";
  if (/Chrome\//i.test(ua) && !/Chromium/i.test(ua)) return "Chrome";
  if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) return "Safari";
  if (/Firefox\//i.test(ua)) return "Firefox";
  return "Other";
}

function parseOS(ua: string, isBot: boolean): string {
  if (isBot) return "Bot";
  if (/Windows/i.test(ua)) return "Windows";
  if (/Android/i.test(ua)) return "Android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "iOS";
  if (/Mac OS X|Macintosh/i.test(ua)) return "macOS";
  if (/Linux/i.test(ua)) return "Linux";
  return "Other";
}

function parseSource(rawReferrer: string): { referrer: string; source: string } {
  if (!rawReferrer) return { referrer: "direct", source: "Direct" };

  let host = "";
  try {
    const parsed = new URL(rawReferrer);
    host = parsed.hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return { referrer: "direct", source: "Direct" };
  }

  if (!host || host === "topbright.lk" || host === "localhost") {
    return { referrer: "internal", source: "Direct" };
  }

  if (host.includes("google.")) return { referrer: host, source: "Google Search" };
  if (host.includes("bing.com")) return { referrer: host, source: "Bing Search" };
  if (host.includes("duckduckgo.com")) return { referrer: host, source: "DuckDuckGo" };
  if (host.includes("yandex.")) return { referrer: host, source: "Yandex" };
  if (host.includes("chatgpt.com") || host.includes("openai.com")) {
    return { referrer: host, source: "ChatGPT" };
  }
  if (host.includes("perplexity.ai")) return { referrer: host, source: "Perplexity AI" };
  if (host.includes("claude.ai")) return { referrer: host, source: "Claude AI" };
  if (host.includes("gemini.google.com") || host.includes("bard.google.com")) {
    return { referrer: host, source: "Google Gemini" };
  }
  if (host.includes("facebook.com") || host === "fb.com" || host === "fb.me") {
    return { referrer: host, source: "Facebook" };
  }
  if (host.includes("instagram.com")) return { referrer: host, source: "Instagram" };
  if (host.includes("whatsapp.com") || host === "wa.me") {
    return { referrer: host, source: "WhatsApp" };
  }
  if (host.includes("youtube.com") || host === "youtu.be") {
    return { referrer: host, source: "YouTube" };
  }
  if (host.includes("tiktok.com")) return { referrer: host, source: "TikTok" };
  if (host.includes("linkedin.com") || host === "lnkd.in") {
    return { referrer: host, source: "LinkedIn" };
  }

  return { referrer: host, source: host };
}

function decodeHeader(val: string | null, fallback = ""): string {
  if (!val) return fallback;
  try {
    return decodeURIComponent(val);
  } catch {
    return val;
  }
}

export async function POST(req: NextRequest) {
  try {
    if (getAdminSession()) {
      return NextResponse.json({ ok: true, skipped: "admin" }, { status: 200 });
    }

    const body = await req.json().catch(() => ({}));
    const rawPath = typeof body.path === "string" ? body.path.trim() : "/";

    if (
      !rawPath.startsWith("/") ||
      rawPath.startsWith("/admin") ||
      rawPath.startsWith("/api")
    ) {
      return NextResponse.json({ ok: true, skipped: true }, { status: 200 });
    }

    const ua = req.headers.get("user-agent") || "";
    const { visitorType, botName } = classifyVisitor(ua);
    const isBot = visitorType !== "Human";

    const rawReferrer =
      typeof body.referrer === "string" && body.referrer
        ? body.referrer
        : req.headers.get("referer") || "";
    const { referrer, source } = parseSource(rawReferrer);

    const country =
      req.headers.get("x-vercel-ip-country") ||
      req.headers.get("cf-ipcountry") ||
      "Local";
    const city = decodeHeader(
      req.headers.get("x-vercel-ip-city"),
      country === "Local" ? "Localhost" : "Unknown"
    );
    const region = decodeHeader(req.headers.get("x-vercel-ip-country-region"), "");

    const sessionId =
      typeof body.sessionId === "string" && body.sessionId.trim()
        ? body.sessionId.trim().slice(0, 64)
        : `anon-${Date.now()}`;

    const language =
      body.language === "ta" || body.language === "en" ? body.language : "en";

    const event: TrafficEvent = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      timestamp: new Date().toISOString(),
      path: rawPath.slice(0, 200),
      referrer,
      source,
      device: parseDevice(ua, isBot),
      browser: parseBrowser(ua, isBot),
      os: parseOS(ua, isBot),
      visitorType,
      ...(botName ? { botName } : {}),
      country,
      city,
      ...(region ? { region } : {}),
      sessionId,
      language,
    };

    const existing = await db.analytics.all();
    const updated = [event, ...existing].slice(0, MAX_EVENTS);
    await db.analytics.save(updated);

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
