"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

type NoteModule = {
  id: string;
  stage: "Junior (G6–9)" | "O/L (G10–11)" | "A/L (G12–13)";
  gradeBadge: string;
  category: string;
  title: string;
  summary: string;
  keyPoints: string[];
  codeSnippet?: string;
  sheetUrl?: string;
};

const NOTE_MODULES: NoteModule[] = [
  {
    id: "junior-hardware",
    stage: "Junior (G6–9)",
    gradeBadge: "Grades 6–9",
    category: "Computer Fundamentals",
    title: "Hardware, Input/Output & Memory Hierarchy",
    summary:
      "Core concepts of CPU components (ALU, CU, Registers), primary memory (RAM vs ROM), and secondary storage devices.",
    keyPoints: [
      "ALU performs arithmetic (+, -, *, /) and logical comparisons (<, >, =).",
      "RAM is volatile working memory; ROM is non-volatile firmware storage.",
      "Cache memory bridges the speed gap between CPU and main RAM.",
      "Input devices (Scanner, OMR, MICR) vs Output devices (Plotter, Monitor, Printer).",
    ],
  },
  {
    id: "ol-number-systems",
    stage: "O/L (G10–11)",
    gradeBadge: "Grades 10–11",
    category: "Data Representation",
    title: "Number Systems & Boolean Logic Gates",
    summary:
      "Fast conversions between Binary, Octal, Decimal, and Hexadecimal plus truth tables and De Morgan's Theorems.",
    keyPoints: [
      "Binary ↔ Octal: group by 3 bits (weights 4-2-1).",
      "Binary ↔ Hexadecimal: group by 4 bits (weights 8-4-2-1; A=10 … F=15).",
      "NAND and NOR are Universal Gates — any logic circuit can be built using only NAND or only NOR.",
      "De Morgan's Laws: (A + B)' = A' · B' and (A · B)' = A' + B'.",
    ],
    sheetUrl: "/uploads/study-sheets/ol-number-systems-logic-gates-notes.html",
  },
  {
    id: "ol-al-python",
    stage: "O/L (G10–11)",
    gradeBadge: "Grades 10–13",
    category: "Python Sheet",
    title: "Python Programming Quick Reference & Loops",
    summary:
      "Essential Python 3 syntax, operators (/, //, %, **), if/elif/else selection, for/while loops, lists, and functions.",
    keyPoints: [
      "input() always returns a string; wrap with int() or float() for arithmetic.",
      "range(1, 10, 2) generates 1, 3, 5, 7, 9 (stop value is excluded).",
      "Floor division (7 // 2 = 3) vs Modulus remainder (7 % 2 = 1).",
      "Use 'with open(file, mode) as f:' for safe file reading and writing (A/L).",
    ],
    codeSnippet: `marks = [78, 85, 92, 64]\ntotal = 0\nfor m in marks:\n    total += m\nprint("Average:", total / len(marks))`,
    sheetUrl: "/uploads/study-sheets/python-programming-cheat-sheet.html",
  },
  {
    id: "al-sql-rdbms",
    stage: "A/L (G12–13)",
    gradeBadge: "Grades 12–13",
    category: "Databases & SQL",
    title: "Relational Databases, Normalization (1NF–3NF) & SQL",
    summary:
      "ER modeling, primary & foreign keys, normalization steps, and high-frequency SQL DDL/DML queries.",
    keyPoints: [
      "1NF: Atomic cell values — no repeating groups.",
      "2NF: In 1NF + remove partial functional dependencies on composite keys.",
      "3NF: In 2NF + remove transitive dependencies between non-key attributes.",
      "Use WHERE to filter rows before grouping; HAVING to filter aggregated groups.",
    ],
    codeSnippet: `SELECT Grade, COUNT(*) AS Students, AVG(Marks) AS AvgMarks\nFROM Student\nWHERE Marks >= 50\nGROUP BY Grade\nORDER BY AvgMarks DESC;`,
    sheetUrl: "/uploads/study-sheets/al-sql-database-reference-sheet.html",
  },
  {
    id: "al-networking",
    stage: "A/L (G12–13)",
    gradeBadge: "Grades 12–13",
    category: "Networking",
    title: "OSI 7-Layer Model, TCP/IP & IPv4 Subnetting",
    summary:
      "Layer responsibilities, protocols (HTTP, DNS, TCP, UDP, IP), and subnetting formulas for A/L Paper II.",
    keyPoints: [
      "OSI Layers (Top to Bottom): Application, Presentation, Session, Transport, Network, Data Link, Physical.",
      "TCP is connection-oriented & reliable; UDP is connectionless & low-latency.",
      "Usable hosts per subnet = 2^h - 2 (subtract Network ID and Broadcast address).",
      "Switches operate at Layer 2 (MAC); Routers operate at Layer 3 (IP).",
    ],
    sheetUrl: "/uploads/study-sheets/al-networking-ip-subnetting-notes.html",
  },
];

const STAGES = ["All", "Junior (G6–9)", "O/L (G10–11)", "A/L (G12–13)"] as const;

export default function NotesHubClient() {
  const [stage, setStage] = useState<(typeof STAGES)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NOTE_MODULES.filter((n) => {
      if (stage !== "All" && n.stage !== stage) return false;
      if (q) {
        const hay = `${n.title} ${n.summary} ${n.category} ${n.keyPoints.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [stage, query]);

  return (
    <div className="space-y-8">
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-4 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2">
          {STAGES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStage(s)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                stage === s
                  ? "bg-[#8a00c2] text-white shadow-md shadow-[#8a00c2]/30"
                  : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search notes (Python, SQL, Logic, OSI...)"
          className="w-full md:w-72 rounded-xl border border-white/10 bg-slate-950 px-4 py-2 text-xs sm:text-sm text-white placeholder-slate-500 outline-none focus:border-[#8a00c2]"
        />
      </div>

      {/* Notes Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {filtered.map((note) => (
          <article
            key={note.id}
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-7 shadow-xl"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="rounded-lg bg-[#8a00c2]/20 border border-[#8a00c2]/30 px-2.5 py-1 font-mono text-[10px] font-bold text-purple-300 uppercase">
                  {note.gradeBadge}
                </span>
                <span className="rounded-lg bg-[#f0822b]/15 border border-[#f0822b]/30 px-2.5 py-1 font-mono text-[10px] font-bold text-[#f0822b] uppercase">
                  {note.category}
                </span>
              </div>

              <h2 className="font-display text-xl font-bold text-white">
                {note.title}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                {note.summary}
              </p>

              <ul className="mt-5 space-y-2 text-xs sm:text-sm text-slate-200">
                {note.keyPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#f0822b] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {note.codeSnippet && (
                <pre className="mt-5 overflow-x-auto rounded-xl border border-white/10 bg-slate-950 p-4 font-mono text-xs text-emerald-300">
                  <code>{note.codeSnippet}</code>
                </pre>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              {note.sheetUrl ? (
                <>
                  <a
                    href={note.sheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[#8a00c2] px-4 py-2 text-xs font-bold text-white hover:bg-[#7200a3] transition"
                  >
                    Open Full Printable Sheet →
                  </a>
                  <a
                    href={note.sheetUrl}
                    download
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white transition"
                  >
                    Download Sheet
                  </a>
                </>
              ) : (
                <Link
                  href="/downloads?category=Books"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
                >
                  View Grade Textbooks →
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
