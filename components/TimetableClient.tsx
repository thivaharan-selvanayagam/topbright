"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { TimetableEntry } from "@/lib/types";
import { useLanguage } from "@/components/LanguageProvider";

const DAY_TA: Record<string, string> = {
  Monday: "திங்கட்கிழமை (Monday)",
  Tuesday: "செவ்வாய்க்கிழமை (Tuesday)",
  Wednesday: "புதன்கிழமை (Wednesday)",
  Thursday: "வியாழக்கிழமை (Thursday)",
  Friday: "வெள்ளிக்கிழமை (Friday)",
  Saturday: "சனிக்கிழமை (Saturday)",
  Sunday: "ஞாயிற்றுக்கிழமை (Sunday)",
};

const MODE_TA: Record<string, string> = {
  All: "அனைத்து முறைகளும்",
  Online: "இணையம் (Online)",
  Physical: "நேரடி (Physical)",
  Group: "குழு (Group)",
  "One-to-One": "தனிப்பட்ட (1-to-1)",
};

const DAY_ORDER = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const GRADE_OPTIONS = [
  "All",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
  "Grade 13",
];

const MODE_OPTIONS = ["All", "Online", "Physical", "Group", "One-to-One"];

const MODE_COLOR: Record<string, string> = {
  Online: "bg-[#8a00c2]/25 text-[#d880ff] border border-[#8a00c2]/50",
  Physical: "bg-[#f0822b]/20 text-[#f0822b] border border-[#f0822b]/40",
  Group: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",
  "One-to-One": "bg-slate-800/80 text-slate-300 border border-slate-700",
};

function parseStartTimeMinutes(timeStr: string): number {
  if (!timeStr) return 0;
  const startTime = timeStr.split(/[-–]/)[0].trim();
  const match = startTime.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
  if (!match) return 0;

  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const ampm = match[3]?.toUpperCase();

  if (ampm === "PM" && hours < 12) hours += 12;
  if (ampm === "AM" && hours === 12) hours = 0;

  return hours * 60 + minutes;
}

export default function TimetableClient({
  entries,
}: {
  entries: TimetableEntry[];
}) {
  const { isTamil } = useLanguage();
  const [selectedGrade, setSelectedGrade] = useState("All");
  const [selectedMode, setSelectedMode] = useState("All");

  const filtered = useMemo(() => {
    return (entries || []).filter((item) => {
      if (selectedGrade !== "All" && item.grade !== selectedGrade) return false;
      if (selectedMode !== "All" && item.mode !== selectedMode) return false;
      return true;
    });
  }, [entries, selectedGrade, selectedMode]);

  const grouped = useMemo(() => {
    return DAY_ORDER.map((day) => {
      const dayEntries = filtered
        .filter((t) => t.day === day)
        .sort(
          (a, b) =>
            parseStartTimeMinutes(a.time) - parseStartTimeMinutes(b.time)
        );
      return { day, entries: dayEntries };
    }).filter((g) => g.entries.length > 0);
  }, [filtered]);

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="rounded-2xl border border-[#8a00c2]/30 bg-[#160221]/90 p-5 space-y-4 backdrop-blur">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
            {isTamil ? "தரம்:" : "Grade:"}
          </span>
          {GRADE_OPTIONS.map((grade) => {
            const active = selectedGrade === grade;
            return (
              <button
                key={grade}
                type="button"
                onClick={() => setSelectedGrade(grade)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                  active
                    ? "bg-[#8a00c2] text-white shadow-md shadow-[#8a00c2]/30"
                    : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                {grade === "All"
                  ? isTamil
                    ? "அனைத்து தரங்கள் (6–13)"
                    : "All Grades (6–13)"
                  : isTamil
                  ? grade.replace("Grade", "தரம்")
                  : grade}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
              {isTamil ? "முறை:" : "Mode:"}
            </span>
            {MODE_OPTIONS.map((mode) => {
              const active = selectedMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSelectedMode(mode)}
                  className={`rounded-xl px-3 py-1.5 font-mono text-xs font-bold transition-all ${
                    active
                      ? "bg-[#f0822b] text-slate-950 shadow-md shadow-[#f0822b]/20"
                      : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {isTamil ? MODE_TA[mode] || mode : mode === "All" ? "All Modes" : mode}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-slate-400">
            {isTamil ? (
              <>
                <strong className="text-white">{filtered.length}</strong> வகுப்புகள்
              </>
            ) : (
              <>
                Showing <strong className="text-white">{filtered.length}</strong> sessions
              </>
            )}
          </span>
        </div>
      </div>

      {/* Grouped Schedule Tables */}
      {grouped.length > 0 ? (
        <div className="space-y-10">
          {grouped.map((g) => (
            <div key={g.day}>
              <h3 className="font-display text-lg font-bold text-[#f0822b] flex items-center gap-2 mb-3">
                <span className="h-2 w-2 rounded-full bg-[#8a00c2]" />
                {isTamil ? DAY_TA[g.day] || g.day : g.day}
              </h3>
              <div className="overflow-x-auto rounded-lg border border-[#8a00c2]/30 bg-[#160221]/90 shadow-lg backdrop-blur">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#8a00c2]/30 bg-[#1e032d]/80 font-mono text-xs uppercase tracking-wider text-slate-400">
                      <th scope="col" className="py-3 px-4 sm:w-52">{isTamil ? "நேரம்" : "Time"}</th>
                      <th scope="col" className="py-3 px-4">{isTamil ? "பாட அலகு" : "Subject Topic"}</th>
                      <th scope="col" className="py-3 px-4 sm:w-32">{isTamil ? "தரம்" : "Grade"}</th>
                      <th scope="col" className="py-3 px-4 sm:w-32">{isTamil ? "வகுப்பு முறை" : "Class Mode"}</th>
                      <th scope="col" className="py-3 px-4 sm:w-28 text-right">{isTamil ? "செயல்" : "Action"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#8a00c2]/20">
                    {g.entries.map((e) => (
                      <tr
                        key={e.id}
                        className="transition-colors hover:bg-[#1e032d]/60"
                      >
                        <td className="py-3.5 px-4 font-mono text-sm text-slate-400 whitespace-nowrap">
                          {e.time}
                        </td>
                        <td className="py-3.5 px-4 text-sm font-medium text-white">
                          {e.topic}
                        </td>
                        <td className="py-3.5 px-4 text-sm text-slate-300 whitespace-nowrap">
                          {isTamil ? e.grade.replace("Grade", "தரம்") : e.grade}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                              MODE_COLOR[e.mode] ||
                              "bg-slate-800 text-slate-300 border border-slate-700"
                            }`}
                          >
                            {isTamil ? MODE_TA[e.mode] || e.mode : e.mode}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <Link
                            href={`/enroll?grade=${encodeURIComponent(e.grade)}&mode=${encodeURIComponent(e.mode)}`}
                            className="inline-flex items-center rounded-lg border border-[#8a00c2]/40 bg-[#8a00c2]/15 px-3 py-1 text-xs font-bold text-purple-200 transition hover:bg-[#8a00c2] hover:text-white"
                          >
                            {isTamil ? "இணைக →" : "Enroll →"}
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[#8a00c2]/30 bg-[#160221]/50 p-12 text-center text-slate-400">
          <p className="text-sm font-semibold text-white">
            {isTamil
              ? "இந்தத் தெரிவுக்குப் பொருத்தமான வகுப்புகள் எதுவும் இல்லை."
              : `No scheduled classes match ${selectedGrade} (${selectedMode}).`}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {isTamil
              ? "வடிகட்டிகளை மீட்டமைக்கவும் அல்லது தனிப்பட்ட நேரத்திற்கு WhatsApp இல் தொடர்பு கொள்ளவும்."
              : "Try resetting filters or request a custom one-to-one slot."}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedGrade("All");
              setSelectedMode("All");
            }}
            className="mt-4 rounded-xl bg-[#8a00c2] px-4 py-2 text-xs font-bold text-white hover:bg-[#7200a3]"
          >
            {isTamil ? "வடிகட்டிகளை மீட்டமை" : "Reset Filters"}
          </button>
        </div>
      )}
    </div>
  );
}
