"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

type NoteModule = {
  id: string;
  stage: "Junior (G6–9)" | "O/L (G10–11)" | "A/L (G12–13)";
  gradeBadge: string;
  gradeBadgeTa: string;
  category: string;
  categoryTa: string;
  title: string;
  titleTa: string;
  summary: string;
  summaryTa: string;
  keyPoints: string[];
  keyPointsTa: string[];
  codeSnippet?: string;
  sheetUrl?: string;
};

const STAGE_TA: Record<string, string> = {
  All: "அனைத்தும்",
  "Junior (G6–9)": "கனிஷ்டம் (தரம் 6–9)",
  "O/L (G10–11)": "O/L (தரம் 10–11)",
  "A/L (G12–13)": "A/L (தரம் 12–13)",
};

const NOTE_MODULES: NoteModule[] = [
  {
    id: "junior-hardware",
    stage: "Junior (G6–9)",
    gradeBadge: "Grades 6–9",
    gradeBadgeTa: "தரம் 6–9",
    category: "Computer Fundamentals",
    categoryTa: "கணினி அடிப்படைகள்",
    title: "Hardware, Input/Output & Memory Hierarchy",
    titleTa: "வன்பொருள், உள்ளீடு/வெளியீடு & நினைவக அடுக்கு",
    summary:
      "Core concepts of CPU components (ALU, CU, Registers), primary memory (RAM vs ROM), and secondary storage devices.",
    summaryTa:
      "CPU கூறுகள் (ALU, CU, Registers), முதன்மை நினைவகம் (RAM vs ROM) மற்றும் துணைத் தேக்கச் சாதனங்களின் அடிப்படைக் கோட்பாடுகள்.",
    keyPoints: [
      "ALU performs arithmetic (+, -, *, /) and logical comparisons (<, >, =).",
      "RAM is volatile working memory; ROM is non-volatile firmware storage.",
      "Cache memory bridges the speed gap between CPU and main RAM.",
      "Input devices (Scanner, OMR, MICR) vs Output devices (Plotter, Monitor, Printer).",
    ],
    keyPointsTa: [
      "ALU எண்கணித (+, -, *, /) மற்றும் தர்க்க ஒப்பீடுகளை (<, >, =) செய்கிறது.",
      "RAM அழியும் (Volatile) நினைவகம்; ROM அழியா (Non-volatile) நிலைப்பொருள் தேக்ககம்.",
      "Cache நினைவகம் CPU மற்றும் RAM இடையிலான வேக இடைவெளியைக் குறைக்கிறது.",
      "உள்ளீட்டுச் சாதனங்கள் (Scanner, OMR, MICR) vs வெளியீட்டுச் சாதனங்கள் (Plotter, Monitor, Printer).",
    ],
  },
  {
    id: "ol-number-systems",
    stage: "O/L (G10–11)",
    gradeBadge: "Grades 10–11",
    gradeBadgeTa: "தரம் 10–11",
    category: "Data Representation",
    categoryTa: "தரவு வகைக்குறிப்பு",
    title: "Number Systems & Boolean Logic Gates",
    titleTa: "எண் முறைமைகள் & பூலியன் தர்க்க வாயில்கள்",
    summary:
      "Fast conversions between Binary, Octal, Decimal, and Hexadecimal plus truth tables and De Morgan's Theorems.",
    summaryTa:
      "இரும, எண்ம, தசம மற்றும் பதினறும எண் மாற்றங்கள், மெய் அட்டவணைகள் மற்றும் டி மோர்கன் தேற்றங்கள்.",
    keyPoints: [
      "Binary ↔ Octal: group by 3 bits (weights 4-2-1).",
      "Binary ↔ Hexadecimal: group by 4 bits (weights 8-4-2-1; A=10 … F=15).",
      "NAND and NOR are Universal Gates — any logic circuit can be built using only NAND or only NOR.",
      "De Morgan's Laws: (A + B)' = A' · B' and (A · B)' = A' + B'.",
    ],
    keyPointsTa: [
      "இருமம் ↔ எண்மம்: 3 பிட்டுகளாகப் பிரிக்கவும் (நிறைகள் 4-2-1).",
      "இருமம் ↔ பதினறுமம்: 4 பிட்டுகளாகப் பிரிக்கவும் (நிறைகள் 8-4-2-1; A=10 … F=15).",
      "NAND மற்றும் NOR என்பன பொது வாயில்கள் (Universal Gates) — எந்தத் தர்க்கச் சுற்றையும் இவற்றால் அமைக்கலாம்.",
      "டி மோர்கன் விதிகள்: (A + B)' = A' · B' மற்றும் (A · B)' = A' + B'.",
    ],
    sheetUrl: "/uploads/study-sheets/ol-number-systems-logic-gates-notes.html",
  },
  {
    id: "ol-al-python",
    stage: "A/L (G12–13)",
    gradeBadge: "Grades 12–13",
    gradeBadgeTa: "தரம் 12–13",
    category: "Python Sheet",
    categoryTa: "Python குறிப்பு",
    title: "Python Programming Quick Reference & Loops",
    titleTa: "Python நிரலாக்க விரைவுக் குறிப்பு & மடக்கிகள்",
    summary:
      "Essential Python 3 syntax, operators (/, //, %, **), if/elif/else selection, for/while loops, lists, and functions.",
    summaryTa:
      "அத்தியாவசிய Python 3 தொடரியல், செயற்குறிகள் (/, //, %, **), if/elif/else தெரிவு, for/while மடக்கிகள், பட்டியல்கள் மற்றும் சார்புகள்.",
    keyPoints: [
      "input() always returns a string; wrap with int() or float() for arithmetic.",
      "range(1, 10, 2) generates 1, 3, 5, 7, 9 (stop value is excluded).",
      "Floor division (7 // 2 = 3) vs Modulus remainder (7 % 2 = 1).",
      "Use 'with open(file, mode) as f:' for safe file reading and writing (A/L).",
    ],
    keyPointsTa: [
      "input() எப்போதும் சரத்தை (String) தரும்; கணிதத்திற்கு int() அல்லது float() பயன்படுத்தவும்.",
      "range(1, 10, 2) என்பது 1, 3, 5, 7, 9 ஐத் தரும் (இறுதி மதிப்பு சேராது).",
      "முழு எண் வகுத்தல் (7 // 2 = 3) vs மீதி (7 % 2 = 1).",
      "பாதுகாப்பான கோப்பு வாசிப்பு/எழுத்துக்காக 'with open(file, mode) as f:' ஐப் பயன்படுத்துங்கள்.",
    ],
    codeSnippet: `marks = [78, 85, 92, 64]\ntotal = 0\nfor m in marks:\n    total += m\nprint("Average:", total / len(marks))`,
    sheetUrl: "/uploads/study-sheets/python-programming-cheat-sheet.html",
  },
  {
    id: "al-sql-rdbms",
    stage: "A/L (G12–13)",
    gradeBadge: "Grades 12–13",
    gradeBadgeTa: "தரம் 12–13",
    category: "Databases & SQL",
    categoryTa: "தரவுத்தளம் & SQL",
    title: "Relational Databases, Normalization (1NF–3NF) & SQL",
    titleTa: "தொடர்புசார் தரவுத்தளங்கள், இயல்பாக்கம் (1NF–3NF) & SQL",
    summary:
      "ER modeling, primary & foreign keys, normalization steps, and high-frequency SQL DDL/DML queries.",
    summaryTa:
      "ER வரைபடங்கள், முதன்மை & அந்நியத் திறவுகோல்கள், இயல்பாக்கப் படிகள் மற்றும் முக்கிய SQL DDL/DML வினவல்கள்.",
    keyPoints: [
      "1NF: Atomic cell values — no repeating groups.",
      "2NF: In 1NF + remove partial functional dependencies on composite keys.",
      "3NF: In 2NF + remove transitive dependencies between non-key attributes.",
      "Use WHERE to filter rows before grouping; HAVING to filter aggregated groups.",
    ],
    keyPointsTa: [
      "1NF: அணு மதிப்புகள் (Atomic values) — மீண்டும் வரும் குழுக்கள் இல்லை.",
      "2NF: 1NF இல் இருப்பதுடன் பகுதித் தங்கியிருத்தல்களை நீக்குதல்.",
      "3NF: 2NF இல் இருப்பதுடன் கடப்புத் தங்கியிருத்தல்களை நீக்குதல்.",
      "குழுவாக்கத்திற்கு முன் வரிசைகளை வடிகட்ட WHERE; குழுக்களை வடிகட்ட HAVING.",
    ],
    codeSnippet: `SELECT Grade, COUNT(*) AS Students, AVG(Marks) AS AvgMarks\nFROM Student\nWHERE Marks >= 50\nGROUP BY Grade\nORDER BY AvgMarks DESC;`,
    sheetUrl: "/uploads/study-sheets/al-sql-database-reference-sheet.html",
  },
  {
    id: "al-networking",
    stage: "A/L (G12–13)",
    gradeBadge: "Grades 12–13",
    gradeBadgeTa: "தரம் 12–13",
    category: "Networking",
    categoryTa: "கணினி வலையமைப்பு",
    title: "OSI 7-Layer Model, TCP/IP & IPv4 Subnetting",
    titleTa: "OSI 7-அடுக்கு மாதிரி, TCP/IP & IPv4 உபவலை",
    summary:
      "Layer responsibilities, protocols (HTTP, DNS, TCP, UDP, IP), and subnetting formulas for A/L Paper II.",
    summaryTa:
      "A/L வினாத்தாள் II க்கான OSI அடுக்குப் பணிகள், நெறிமுறைகள் (HTTP, DNS, TCP, UDP, IP) மற்றும் உபவலை சூத்திரங்கள்.",
    keyPoints: [
      "OSI Layers (Top to Bottom): Application, Presentation, Session, Transport, Network, Data Link, Physical.",
      "TCP is connection-oriented & reliable; UDP is connectionless & low-latency.",
      "Usable hosts per subnet = 2^h - 2 (subtract Network ID and Broadcast address).",
      "Switches operate at Layer 2 (MAC); Routers operate at Layer 3 (IP).",
    ],
    keyPointsTa: [
      "OSI அடுக்குகள் (மேலிருந்து கீழ்): Application, Presentation, Session, Transport, Network, Data Link, Physical.",
      "TCP இணைப்பு சார்ந்ததும் நம்பகமானதும்; UDP இணைப்பற்றதும் வேகமானதும்.",
      "பயன்படுத்தக்கூடிய Hosts = 2^h - 2 (Network ID மற்றும் Broadcast முகவரியைக் கழிக்கவும்).",
      "Switches அடுக்கு 2 இலும் (MAC); Routers அடுக்கு 3 இலும் (IP) செயற்படும்.",
    ],
    sheetUrl: "/uploads/study-sheets/al-networking-ip-subnetting-notes.html",
  },
];

const STAGES = ["All", "Junior (G6–9)", "O/L (G10–11)", "A/L (G12–13)"] as const;

export default function NotesHubClient() {
  const { isTamil } = useLanguage();
  const [stage, setStage] = useState<(typeof STAGES)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NOTE_MODULES.filter((n) => {
      if (stage !== "All" && n.stage !== stage) return false;
      if (q) {
        const hay = `${n.title} ${n.titleTa} ${n.summary} ${n.category} ${n.keyPoints.join(" ")}`.toLowerCase();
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
              {isTamil ? STAGE_TA[s] || s : s}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            isTamil
              ? "குறிப்புகளைத் தேடு (Python, SQL, தர்க்கம், OSI...)"
              : "Search notes (Python, SQL, Logic, OSI...)"
          }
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
                  {isTamil ? note.gradeBadgeTa : note.gradeBadge}
                </span>
                <span className="rounded-lg bg-[#f0822b]/15 border border-[#f0822b]/30 px-2.5 py-1 font-mono text-[10px] font-bold text-[#f0822b] uppercase">
                  {isTamil ? note.categoryTa : note.category}
                </span>
              </div>

              <h2 className="font-display text-xl font-bold text-white">
                {isTamil ? note.titleTa : note.title}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isTamil ? note.summaryTa : note.summary}
              </p>

              <ul className="mt-5 space-y-2 text-xs sm:text-sm text-slate-200">
                {(isTamil ? note.keyPointsTa : note.keyPoints).map((pt) => (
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
                <a
                  href={note.sheetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[#8a00c2] px-4 py-2 text-xs font-bold text-white hover:bg-[#7200a3] transition"
                >
                  {isTamil
                    ? "அச்சிடக்கூடிய தாளைத் திற (Print / PDF) →"
                    : "Open Printable Sheet (Print / Save PDF) →"}
                </a>
              ) : (
                <Link
                  href="/downloads?category=Books"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
                >
                  {isTamil ? "பாடநூல்களைப் பார் →" : "View Grade Textbooks →"}
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
