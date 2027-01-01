"use client";

import { useCallback, useEffect, useState } from "react";
import type { TrafficEvent } from "@/lib/types";

type AnalyticsResponse = {
  summary: {
    totalViews: number;
    uniqueVisitors: number;
    humanViews: number;
    aiCrawlerViews: number;
    searchBotViews: number;
    topPage: string;
    topSource: string;
  };
  dailySeries: { date: string; views: number; unique: number }[];
  topPages: { path: string; views: number; unique: number }[];
  sources: { source: string; views: number; pct: number }[];
  locations: { location: string; views: number }[];
  devices: { device: string; views: number; pct: number }[];
  browsers: { browser: string; views: number }[];
  bots: {
    botName: string;
    visitorType: string;
    views: number;
    lastSeen: string;
  }[];
  recentVisits: TrafficEvent[];
};

const RANGES = [
  { id: "24h", label: "Last 24h" },
  { id: "7d", label: "Last 7 Days" },
  { id: "30d", label: "Last 30 Days" },
  { id: "all", label: "All Time" },
];

function formatDateTime(iso: string) {
  try {
    return new Date(iso).toLocaleString("en-LK", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

const IGNORE_KEY = "tb_analytics_ignore";

export default function AdminAnalyticsClient() {
  const [range, setRange] = useState("7d");
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [clearing, setClearing] = useState(false);
  const [ignoreThisBrowser, setIgnoreThisBrowser] = useState(false);

  useEffect(() => {
    try {
      setIgnoreThisBrowser(localStorage.getItem(IGNORE_KEY) === "true");
    } catch {
      // ignore
    }
  }, []);

  function toggleIgnoreThisBrowser() {
    const next = !ignoreThisBrowser;
    setIgnoreThisBrowser(next);
    try {
      if (next) localStorage.setItem(IGNORE_KEY, "true");
      else localStorage.removeItem(IGNORE_KEY);
    } catch {
      // ignore
    }
  }

  const loadAnalytics = useCallback(async (selectedRange: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/analytics?range=${selectedRange}`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAnalytics(range);
  }, [range, loadAnalytics]);

  async function handleClear() {
    if (!confirm("Clear all recorded traffic analytics history?")) return;
    setClearing(true);
    try {
      const res = await fetch("/api/admin/analytics", { method: "DELETE" });
      if (res.ok) {
        await loadAnalytics(range);
      }
    } finally {
      setClearing(false);
    }
  }

  const maxDaily = Math.max(
    1,
    ...(data?.dailySeries.map((d) => d.views) || [1])
  );

  return (
    <div className="space-y-8">
      {/* Header & Range Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            Website Traffic &amp; Visitor Analytics
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            See who visits topbright.lk — locations, search/AI sources, devices, top pages, and crawler bots.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {RANGES.map((r) => (
            <button
              key={r.id}
              onClick={() => setRange(r.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                range === r.id
                  ? "bg-[#8a00c2] text-white shadow-md shadow-[#8a00c2]/20"
                  : "bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10 hover:text-white"
              }`}
            >
              {r.label}
            </button>
          ))}
          <button
            onClick={toggleIgnoreThisBrowser}
            className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
              ignoreThisBrowser
                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
            title="Exclude this browser from analytics even when logged out of Admin"
          >
            {ignoreThisBrowser ? "✓ This Computer Excluded" : "Exclude This Computer"}
          </button>
          <button
            onClick={() => loadAnalytics(range)}
            disabled={loading}
            className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-bold text-slate-300 hover:bg-white/10 transition disabled:opacity-50"
          >
            {loading ? "Refreshing…" : "Refresh"}
          </button>
          <button
            onClick={handleClear}
            disabled={clearing}
            className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-bold text-red-300 hover:bg-red-500/20 transition disabled:opacity-50"
          >
            {clearing ? "Clearing…" : "Clear"}
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Total Page Views
          </p>
          <p className="mt-2 font-display text-3xl font-extrabold text-white">
            {data?.summary.totalViews ?? 0}
          </p>
          <p className="mt-1 text-xs text-emerald-400">
            {data?.summary.humanViews ?? 0} human visits
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Unique Visitors
          </p>
          <p className="mt-2 font-display text-3xl font-extrabold text-[#f0822b]">
            {data?.summary.uniqueVisitors ?? 0}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Distinct browser sessions
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Top Traffic Source
          </p>
          <p className="mt-2 font-display text-2xl font-extrabold text-purple-300 truncate">
            {data?.summary.topSource || "-"}
          </p>
          <p className="mt-1 text-xs text-slate-400 truncate">
            Top page: {data?.summary.topPage || "-"}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
            AI &amp; Search Crawlers
          </p>
          <p className="mt-2 font-display text-3xl font-extrabold text-sky-400">
            {(data?.summary.aiCrawlerViews ?? 0) +
              (data?.summary.searchBotViews ?? 0)}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {data?.summary.aiCrawlerViews ?? 0} AI ·{" "}
            {data?.summary.searchBotViews ?? 0} Search bots
          </p>
        </div>
      </div>

      {/* Daily Traffic Chart */}
      <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-200 mb-5">
          Daily Page Views &amp; Unique Visitors
        </h3>
        {!data?.dailySeries.length ? (
          <p className="text-xs text-slate-500 py-8 text-center">
            No traffic recorded in this time range yet. Visit public pages to start collecting data.
          </p>
        ) : (
          <div className="flex items-end gap-2 sm:gap-3 h-44 pt-4">
            {data.dailySeries.map((day) => {
              const heightPct = Math.max(8, Math.round((day.views / maxDaily) * 100));
              return (
                <div
                  key={day.date}
                  className="flex-1 flex flex-col items-center justify-end h-full group"
                  title={`${day.date}: ${day.views} views (${day.unique} unique)`}
                >
                  <span className="font-mono text-[10px] text-slate-400 mb-1 opacity-80 group-hover:opacity-100">
                    {day.views}
                  </span>
                  <div
                    className="w-full max-w-[38px] rounded-t-lg bg-gradient-to-t from-[#8a00c2] to-[#f0822b] transition-all group-hover:brightness-110"
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="mt-2 font-mono text-[10px] text-slate-500">
                    {day.date.slice(5)}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Breakdown Grid: Sources, Locations, Top Pages, Devices */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Traffic Sources */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 space-y-4">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-200">
            Where Visitors Come From (Sources)
          </h3>
          {!data?.sources.length ? (
            <p className="text-xs text-slate-500">No source data yet.</p>
          ) : (
            <div className="space-y-3">
              {data.sources.map((s) => (
                <div key={s.source} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-white">{s.source}</span>
                    <span className="font-mono text-slate-400">
                      {s.views} ({s.pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-950 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#8a00c2]"
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Visitor Locations */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 space-y-4">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-200">
            Visitor Locations (City / Country)
          </h3>
          {!data?.locations.length ? (
            <p className="text-xs text-slate-500">No location data yet.</p>
          ) : (
            <div className="space-y-2.5">
              {data.locations.map((loc) => (
                <div
                  key={loc.location}
                  className="flex items-center justify-between rounded-xl border border-white/5 bg-slate-950/70 px-4 py-2.5 text-xs"
                >
                  <span className="font-medium text-slate-200">
                    📍 {loc.location}
                  </span>
                  <span className="font-mono font-bold text-[#f0822b]">
                    {loc.views} visits
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Pages */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 space-y-4">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-200">
            Most Visited Pages
          </h3>
          {!data?.topPages.length ? (
            <p className="text-xs text-slate-500">No page data yet.</p>
          ) : (
            <div className="space-y-2">
              {data.topPages.map((p) => (
                <div
                  key={p.path}
                  className="flex items-center justify-between rounded-xl border border-white/5 bg-slate-950/70 px-4 py-2.5 text-xs"
                >
                  <span className="font-mono text-purple-300 truncate max-w-[65%]">
                    {p.path}
                  </span>
                  <span className="font-mono text-slate-300">
                    <strong className="text-white">{p.views}</strong> views ·{" "}
                    {p.unique} unique
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Devices & Browsers */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 space-y-5">
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-200 mb-3">
              Devices &amp; Browsers
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {data?.devices.map((d) => (
                <div
                  key={d.device}
                  className="rounded-xl border border-white/5 bg-slate-950/70 p-3"
                >
                  <p className="text-xs text-slate-400">{d.device}</p>
                  <p className="mt-1 font-display text-lg font-bold text-white">
                    {d.views}{" "}
                    <span className="text-xs font-mono text-slate-400">
                      ({d.pct}%)
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {!!data?.browsers.length && (
            <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
              {data.browsers.map((b) => (
                <span
                  key={b.browser}
                  className="rounded-lg border border-white/10 bg-slate-950 px-3 py-1.5 font-mono text-[11px] text-slate-300"
                >
                  {b.browser}: <strong className="text-white">{b.views}</strong>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* AI & Search Bots Detected */}
      {!!data?.bots.length && (
        <div className="rounded-2xl border border-sky-500/20 bg-sky-950/10 p-6 space-y-3">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-sky-300">
            AI Platforms &amp; Search Engine Crawlers Detected
          </h3>
          <div className="flex flex-wrap gap-3">
            {data.bots.map((bot) => (
              <div
                key={bot.botName}
                className="rounded-xl border border-sky-500/20 bg-slate-950/80 px-4 py-2.5 text-xs"
              >
                <span className="font-bold text-white">{bot.botName}</span>
                <span className="ml-2 font-mono text-sky-300">
                  {bot.views} hits
                </span>
                <span className="ml-2 text-[10px] text-slate-500">
                  ({bot.visitorType})
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Visitors Log */}
      <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-200 mb-4">
          Recent Visitors Log (Latest 50)
        </h3>
        {!data?.recentVisits.length ? (
          <p className="text-xs text-slate-500 py-6 text-center">
            No recent visits recorded yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 font-mono text-[11px] uppercase text-slate-400">
                  <th className="py-2.5 pr-4">Time</th>
                  <th className="py-2.5 pr-4">Page</th>
                  <th className="py-2.5 pr-4">Source</th>
                  <th className="py-2.5 pr-4">Location</th>
                  <th className="py-2.5 pr-4">Device / OS / Browser</th>
                  <th className="py-2.5 pr-4">Type</th>
                  <th className="py-2.5">Lang</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data.recentVisits.map((v) => (
                  <tr key={v.id} className="hover:bg-white/[0.02]">
                    <td className="py-2.5 pr-4 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                      {formatDateTime(v.timestamp)}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-purple-300">
                      {v.path}
                    </td>
                    <td className="py-2.5 pr-4 font-medium text-white">
                      {v.source}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-300 whitespace-nowrap">
                      {v.city && v.city !== "Unknown" && v.city !== "Localhost"
                        ? `${v.city}, ${v.country}`
                        : v.country}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-400 whitespace-nowrap">
                      {v.device} · {v.os} · {v.browser}
                    </td>
                    <td className="py-2.5 pr-4 whitespace-nowrap">
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                          v.visitorType === "Human"
                            ? "bg-emerald-500/15 text-emerald-300"
                            : v.visitorType === "AI Crawler"
                            ? "bg-sky-500/15 text-sky-300"
                            : "bg-amber-500/15 text-amber-300"
                        }`}
                      >
                        {v.botName || v.visitorType}
                      </span>
                    </td>
                    <td className="py-2.5 font-mono text-[11px] uppercase text-slate-400">
                      {v.language || "en"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
