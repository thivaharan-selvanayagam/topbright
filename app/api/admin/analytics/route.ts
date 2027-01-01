import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import type { TrafficEvent } from "@/lib/types";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function getRangeCutoff(range: string): number {
  const now = Date.now();
  switch (range) {
    case "24h":
      return now - 24 * 60 * 60 * 1000;
    case "7d":
      return now - 7 * 24 * 60 * 60 * 1000;
    case "30d":
      return now - 30 * 24 * 60 * 60 * 1000;
    case "all":
    default:
      return 0;
  }
}

export async function GET(req: NextRequest) {
  if (!getAdminSession()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const range = req.nextUrl.searchParams.get("range") || "7d";
    const cutoff = getRangeCutoff(range);

    const allEvents = (await db.analytics.all().catch(() => [])) as TrafficEvent[];
    const events = allEvents.filter((e) => {
      if (!cutoff) return true;
      return new Date(e.timestamp).getTime() >= cutoff;
    });

    const totalViews = events.length;
    const uniqueSessions = new Set(events.map((e) => e.sessionId));
    const uniqueVisitors = uniqueSessions.size;
    const humanViews = events.filter((e) => e.visitorType === "Human").length;
    const aiCrawlerViews = events.filter((e) => e.visitorType === "AI Crawler").length;
    const searchBotViews = events.filter((e) => e.visitorType === "Search Bot").length;

    // Daily series (last 14 days max in range, or 7 days)
    const dayMap = new Map<string, { views: number; sessions: Set<string> }>();
    for (const e of events) {
      const day = e.timestamp.slice(0, 10);
      const entry = dayMap.get(day) || { views: 0, sessions: new Set<string>() };
      entry.views += 1;
      entry.sessions.add(e.sessionId);
      dayMap.set(day, entry);
    }
    const dailySeries = Array.from(dayMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-14)
      .map(([date, val]) => ({
        date,
        views: val.views,
        unique: val.sessions.size,
      }));

    // Top pages
    const pageMap = new Map<string, { views: number; sessions: Set<string> }>();
    for (const e of events) {
      const entry = pageMap.get(e.path) || { views: 0, sessions: new Set<string>() };
      entry.views += 1;
      entry.sessions.add(e.sessionId);
      pageMap.set(e.path, entry);
    }
    const topPages = Array.from(pageMap.entries())
      .map(([path, val]) => ({
        path,
        views: val.views,
        unique: val.sessions.size,
      }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 12);

    // Sources
    const sourceMap = new Map<string, number>();
    for (const e of events) {
      sourceMap.set(e.source, (sourceMap.get(e.source) || 0) + 1);
    }
    const sources = Array.from(sourceMap.entries())
      .map(([source, views]) => ({
        source,
        views,
        pct: totalViews ? Math.round((views / totalViews) * 100) : 0,
      }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 10);

    // Locations
    const locMap = new Map<string, number>();
    for (const e of events) {
      const label =
        e.city && e.city !== "Unknown" && e.city !== "Localhost"
          ? `${e.city}, ${e.country}`
          : e.country;
      locMap.set(label, (locMap.get(label) || 0) + 1);
    }
    const locations = Array.from(locMap.entries())
      .map(([location, views]) => ({ location, views }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 10);

    // Devices
    const deviceMap = new Map<string, number>();
    for (const e of events) {
      deviceMap.set(e.device, (deviceMap.get(e.device) || 0) + 1);
    }
    const devices = Array.from(deviceMap.entries())
      .map(([device, views]) => ({
        device,
        views,
        pct: totalViews ? Math.round((views / totalViews) * 100) : 0,
      }))
      .sort((a, b) => b.views - a.views);

    // Browsers
    const browserMap = new Map<string, number>();
    for (const e of events) {
      browserMap.set(e.browser, (browserMap.get(e.browser) || 0) + 1);
    }
    const browsers = Array.from(browserMap.entries())
      .map(([browser, views]) => ({ browser, views }))
      .sort((a, b) => b.views - a.views);

    // AI & Search Bots
    const botMap = new Map<
      string,
      { botName: string; visitorType: string; views: number; lastSeen: string }
    >();
    for (const e of events) {
      if (e.visitorType === "Human") continue;
      const key = e.botName || e.visitorType;
      const existing = botMap.get(key);
      if (!existing) {
        botMap.set(key, {
          botName: key,
          visitorType: e.visitorType,
          views: 1,
          lastSeen: e.timestamp,
        });
      } else {
        existing.views += 1;
        if (e.timestamp > existing.lastSeen) existing.lastSeen = e.timestamp;
      }
    }
    const bots = Array.from(botMap.values()).sort((a, b) => b.views - a.views);

    return NextResponse.json(
      {
        summary: {
          totalViews,
          uniqueVisitors,
          humanViews,
          aiCrawlerViews,
          searchBotViews,
          topPage: topPages[0]?.path || "-",
          topSource: sources[0]?.source || "-",
        },
        dailySeries,
        topPages,
        sources,
        locations,
        devices,
        browsers,
        bots,
        recentVisits: events.slice(0, 50),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: "Failed to load analytics" }, { status: 500 });
  }
}

export async function DELETE() {
  if (!getAdminSession()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await db.analytics.save([]);
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Failed to clear analytics" }, { status: 500 });
  }
}
