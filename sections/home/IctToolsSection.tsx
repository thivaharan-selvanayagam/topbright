"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import {
  DeviceSorterGame,
  FlowchartMatcherGame,
  CyberSafetyQuiz,
} from "@/components/JuniorIctGames";
import {
  SqlQueryExplorer,
  IpSubnetCalculator,
} from "@/components/SeniorIctTools";

type Base = 2 | 8 | 10 | 16;
type GateType = "AND" | "OR" | "NOT" | "NAND" | "NOR" | "XOR";

const BASE_META: { base: Base; label: string; placeholder: string; regex: RegExp; hint: string }[] = [
  { base: 10, label: "Decimal (10)", placeholder: "e.g. 218", regex: /^[0-9]+$/, hint: "Digits 0–9" },
  { base: 2, label: "Binary (2)", placeholder: "e.g. 11011010", regex: /^[01]+$/, hint: "Digits 0 and 1 only" },
  { base: 8, label: "Octal (8)", placeholder: "e.g. 332", regex: /^[0-7]+$/, hint: "Digits 0–7 only" },
  { base: 16, label: "Hex (16)", placeholder: "e.g. DA", regex: /^[0-9a-fA-F]+$/, hint: "0–9 and A–F" },
];

const GATES: Record<
  GateType,
  { expr: string; rule: string; singleInput?: boolean; eval: (a: number, b: number) => number }
> = {
  AND: {
    expr: "Q = A · B",
    rule: "Outputs 1 only when BOTH inputs A and B are 1.",
    eval: (a, b) => (a === 1 && b === 1 ? 1 : 0),
  },
  OR: {
    expr: "Q = A + B",
    rule: "Outputs 1 when AT LEAST ONE input (A or B) is 1.",
    eval: (a, b) => (a === 1 || b === 1 ? 1 : 0),
  },
  NOT: {
    expr: "Q = A'",
    rule: "Inverts the input: 0 becomes 1, and 1 becomes 0.",
    singleInput: true,
    eval: (a) => (a === 1 ? 0 : 1),
  },
  NAND: {
    expr: "Q = (A · B)'",
    rule: "Universal gate: outputs 0 ONLY when both inputs are 1.",
    eval: (a, b) => (a === 1 && b === 1 ? 0 : 1),
  },
  NOR: {
    expr: "Q = (A + B)'",
    rule: "Universal gate: outputs 1 ONLY when both inputs are 0.",
    eval: (a, b) => (a === 0 && b === 0 ? 1 : 0),
  },
  XOR: {
    expr: "Q = A ⊕ B",
    rule: "Outputs 1 when inputs A and B are DIFFERENT.",
    eval: (a, b) => (a !== b ? 1 : 0),
  },
};

const BULB_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1] as const;

type ToolId =
  | "converter"
  | "gates"
  | "bulbs"
  | "devices"
  | "flowcharts"
  | "safety"
  | "sql"
  | "subnet";
type SelectedGrade =
  | "All"
  | "Grade 6"
  | "Grade 7"
  | "Grade 8"
  | "Grade 9"
  | "Grade 10"
  | "Grade 11"
  | "Grade 12"
  | "Grade 13";

const GRADE_FILTERS: SelectedGrade[] = [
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

type ToolMeta = {
  id: ToolId;
  grades: SelectedGrade[];
  label: string;
  labelTa: string;
  gradeTag: string;
  activeClass: string;
};

const TOOL_CATALOG: ToolMeta[] = [
  {
    id: "devices",
    grades: ["Grade 6", "Grade 7", "Grade 8", "Grade 9"],
    label: "Hardware Device Sorter",
    labelTa: "வன்பொருள் வகைப்படுத்தி (Device Sorter)",
    gradeTag: "G6–9",
    activeClass: "border-sky-400 bg-sky-400 text-slate-950 shadow-lg shadow-sky-400/25",
  },
  {
    id: "bulbs",
    grades: ["Grade 6", "Grade 7", "Grade 8", "Grade 9"],
    label: "Binary Lightbulbs",
    labelTa: "இரும மின்விளக்குகள் (Binary Bulbs)",
    gradeTag: "G6–9",
    activeClass: "border-emerald-400 bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-400/25",
  },
  {
    id: "flowcharts",
    grades: ["Grade 8", "Grade 9", "Grade 10", "Grade 11"],
    label: "Flowchart Matcher",
    labelTa: "பாய்வுக்கோட்டுப் படம் (Flowcharts)",
    gradeTag: "G8–11",
    activeClass: "border-purple-400 bg-purple-400 text-slate-950 shadow-lg shadow-purple-400/25",
  },
  {
    id: "safety",
    grades: ["Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11"],
    label: "Cyber Safety Quiz",
    labelTa: "இணையப் பாதுகாப்பு (Cyber Safety)",
    gradeTag: "G6–11",
    activeClass: "border-rose-400 bg-rose-400 text-slate-950 shadow-lg shadow-rose-400/25",
  },
  {
    id: "converter",
    grades: ["Grade 10", "Grade 11", "Grade 12", "Grade 13"],
    label: "Number System Converter",
    labelTa: "எண் முறைமை மாற்றி (Number Converter)",
    gradeTag: "G10–13",
    activeClass: "border-[#8a00c2] bg-[#8a00c2] text-white shadow-lg shadow-[#8a00c2]/30",
  },
  {
    id: "gates",
    grades: ["Grade 10", "Grade 11", "Grade 12", "Grade 13"],
    label: "Logic Gate Simulator",
    labelTa: "தர்க்க வாயில்கள் (Logic Gates)",
    gradeTag: "G10–13",
    activeClass: "border-[#f0822b] bg-[#f0822b] text-slate-950 shadow-lg shadow-[#f0822b]/25",
  },
  {
    id: "sql",
    grades: ["Grade 11", "Grade 12", "Grade 13"],
    label: "SQL Query Explorer",
    labelTa: "SQL வினவல் ஆய்வகம் (SQL Lab)",
    gradeTag: "G11–13",
    activeClass: "border-cyan-400 bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/25",
  },
  {
    id: "subnet",
    grades: ["Grade 12", "Grade 13"],
    label: "IPv4 Subnet Calculator",
    labelTa: "IPv4 உபவலை கணிப்பான் (Subnetting)",
    gradeTag: "A/L G12–13",
    activeClass: "border-amber-400 bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/25",
  },
];

function normalizeGrade(raw?: string): SelectedGrade {
  if (!raw) return "All";
  const match = raw.match(/\d+/);
  if (!match) return "All";
  const candidate = `Grade ${match[0]}` as SelectedGrade;
  return GRADE_FILTERS.includes(candidate) ? candidate : "All";
}

type BulbDifficulty = "easy" | "medium" | "hard";

const BULB_DIFFICULTIES: {
  id: BulbDifficulty;
  label: string;
  labelTa: string;
  min: number;
  max: number;
}[] = [
  { id: "easy", label: "Easy (1–15)", labelTa: "எளிது (1–15)", min: 1, max: 15 },
  { id: "medium", label: "Medium (16–63)", labelTa: "நடுத்தரம் (16–63)", min: 16, max: 63 },
  { id: "hard", label: "Hard (64–255)", labelTa: "கடினம் (64–255)", min: 64, max: 255 },
];

export default function IctToolsSection({
  standalone = false,
  lockedGrade,
}: {
  standalone?: boolean;
  lockedGrade?: string;
}) {
  const { isTamil } = useLanguage();
  const normalizedLockedGrade = normalizeGrade(lockedGrade);
  const isPortalLocked = normalizedLockedGrade !== "All";

  const [selectedGrade, setSelectedGrade] = useState<SelectedGrade>(
    isPortalLocked ? normalizedLockedGrade : "All"
  );
  const [activeTab, setActiveTab] = useState<ToolId>(() => {
    if (isPortalLocked) {
      const firstMatch = TOOL_CATALOG.find((t) =>
        t.grades.includes(normalizedLockedGrade)
      );
      return firstMatch ? firstMatch.id : "devices";
    }
    return "devices";
  });

  const effectiveGrade = isPortalLocked ? normalizedLockedGrade : selectedGrade;

  const visibleTools = useMemo(
    () =>
      effectiveGrade === "All"
        ? TOOL_CATALOG
        : TOOL_CATALOG.filter((t) => t.grades.includes(effectiveGrade)),
    [effectiveGrade]
  );

  function handleGradeChange(nextGrade: SelectedGrade) {
    setSelectedGrade(nextGrade);
    if (nextGrade !== "All") {
      const matching = TOOL_CATALOG.filter((t) => t.grades.includes(nextGrade));
      if (!matching.some((t) => t.id === activeTab) && matching[0]) {
        setActiveTab(matching[0].id);
      }
    }
  }

  // Number System Converter state
  const [inputBase, setInputBase] = useState<Base>(10);
  const [rawInput, setRawInput] = useState("218");
  const [copiedBase, setCopiedBase] = useState<Base | null>(null);

  // Logic Gate Simulator state
  const [gate, setGate] = useState<GateType>("AND");
  const [inputA, setInputA] = useState<0 | 1>(1);
  const [inputB, setInputB] = useState<0 | 1>(0);

  // Binary Lightbulb Switcher state (Grades 6–9)
  const [bulbs, setBulbs] = useState<number[]>([0, 0, 1, 0, 1, 1, 0, 1]); // 45 by default
  const [bulbDifficulty, setBulbDifficulty] = useState<BulbDifficulty>("medium");
  const [challengeTarget, setChallengeTarget] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [solvedCurrent, setSolvedCurrent] = useState(false);

  const bulbDecimal = useMemo(
    () => bulbs.reduce((sum, bit, i) => sum + bit * BULB_WEIGHTS[i], 0),
    [bulbs]
  );

  const bulbBinary = bulbs.join("");
  const activeWeights = BULB_WEIGHTS.filter((_, i) => bulbs[i] === 1);

  function toggleBulb(idx: number) {
    setBulbs((prev) => {
      const next = prev.map((b, i) => (i === idx ? (b === 1 ? 0 : 1) : b));
      if (challengeTarget !== null) {
        const nextTotal = next.reduce((sum, bit, i) => sum + bit * BULB_WEIGHTS[i], 0);
        if (nextTotal === challengeTarget && !solvedCurrent) {
          setSolvedCurrent(true);
          setStreak((s) => s + 1);
        }
      }
      return next;
    });
  }

  function startNewChallenge(level: BulbDifficulty = bulbDifficulty) {
    const cfg = BULB_DIFFICULTIES.find((d) => d.id === level) || BULB_DIFFICULTIES[1];
    let nextTarget =
      Math.floor(Math.random() * (cfg.max - cfg.min + 1)) + cfg.min;
    if (nextTarget === challengeTarget && cfg.max > cfg.min) {
      nextTarget = nextTarget < cfg.max ? nextTarget + 1 : cfg.min;
    }
    setBulbDifficulty(level);
    setChallengeTarget(nextTarget);
    setBulbs([0, 0, 0, 0, 0, 0, 0, 0]);
    setSolvedCurrent(false);
  }

  function setRandomBulbs() {
    setChallengeTarget(null);
    setSolvedCurrent(false);
    setBulbs(BULB_WEIGHTS.map(() => (Math.random() > 0.5 ? 1 : 0)));
  }

  const conversion = useMemo(() => {
    const trimmed = rawInput.trim();
    if (!trimmed) return { valid: false, error: "Enter a number to convert." };

    const meta = BASE_META.find((b) => b.base === inputBase)!;
    if (!meta.regex.test(trimmed)) {
      return { valid: false, error: `Invalid ${meta.label} value. Allowed: ${meta.hint}.` };
    }

    const dec = parseInt(trimmed, inputBase);
    if (!Number.isSafeInteger(dec) || dec < 0 || dec > 1048576) {
      return { valid: false, error: "Please enter a value between 0 and 1,048,576." };
    }

    // Build repeated division by 2 steps for Decimal input
    const steps: { dividend: number; quotient: number; remainder: number }[] = [];
    let cur = dec;
    if (cur === 0) {
      steps.push({ dividend: 0, quotient: 0, remainder: 0 });
    } else {
      while (cur > 0 && steps.length < 20) {
        steps.push({
          dividend: cur,
          quotient: Math.floor(cur / 2),
          remainder: cur % 2,
        });
        cur = Math.floor(cur / 2);
      }
    }

    // Build place-value / digit-by-digit steps for Binary, Octal, and Hex inputs
    const digits = trimmed.toUpperCase().split("");
    const placeRows = digits.map((ch, idx) => {
      const power = digits.length - 1 - idx;
      const digitVal = parseInt(ch, inputBase);
      const weight = Math.pow(inputBase, power);
      const groupBits =
        inputBase === 16
          ? digitVal.toString(2).padStart(4, "0")
          : inputBase === 8
          ? digitVal.toString(2).padStart(3, "0")
          : ch;
      return {
        digit: ch,
        digitVal,
        power,
        weight,
        contribution: digitVal * weight,
        groupBits,
      };
    });

    return {
      valid: true,
      dec,
      bin: dec.toString(2),
      oct: dec.toString(8),
      hex: dec.toString(16).toUpperCase(),
      steps,
      placeRows,
    };
  }, [rawInput, inputBase]);

  const currentGate = GATES[gate];
  const gateOutput = currentGate.eval(inputA, inputB);

  const truthRows = currentGate.singleInput
    ? [
        { a: 0, b: null, out: currentGate.eval(0, 0) },
        { a: 1, b: null, out: currentGate.eval(1, 0) },
      ]
    : [
        { a: 0, b: 0, out: currentGate.eval(0, 0) },
        { a: 0, b: 1, out: currentGate.eval(0, 1) },
        { a: 1, b: 0, out: currentGate.eval(1, 0) },
        { a: 1, b: 1, out: currentGate.eval(1, 1) },
      ];

  function copyValue(base: Base, val: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(val);
      setCopiedBase(base);
      setTimeout(() => setCopiedBase(null), 1500);
    }
  }

  return (
    <section
      className={`relative overflow-hidden bg-slate-950 text-white ${
        standalone ? "pt-14 pb-24" : "py-24 border-b border-slate-800"
      }`}
    >
      {/* Ambient Glows */}
      <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#8a00c2]/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-[#f0822b]/15 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Header Row */}
        {!standalone && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-800 bg-purple-950 px-3.5 py-1 text-xs font-mono font-bold tracking-widest text-[#d880ff] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#f0822b] animate-ping" />
                {isTamil ? "இலவச ஊடாடும் ICT ஆய்வகம்" : "Free Interactive ICT Lab"}
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white uppercase">
                {isTamil ? (
                  <>
                    ICT கருவிகளை{" "}
                    <span className="bg-gradient-to-r from-[#8a00c2] to-[#f0822b] bg-clip-text text-transparent">
                      நேரடியாகப் பயிற்சி செய்.
                    </span>
                  </>
                ) : (
                  <>
                    Practice ICT Tools{" "}
                    <span className="bg-gradient-to-r from-[#8a00c2] to-[#f0822b] bg-clip-text text-transparent">
                      Live On-Site.
                    </span>
                  </>
                )}
              </h2>
              <p className="mt-3 max-w-xl text-sm text-slate-300">
                {isTamil
                  ? "தரம் 6–13 மாணவர்களுக்கான ஊடாடும் ICT கருவிகள் & பயிற்சி விளையாட்டுகள் — கீழே உங்கள் தரத்தைத் தெரிவு செய்யுங்கள்."
                  : "Interactive ICT tools and mini-games for Grades 6–13 — pick your grade level below to start practicing live."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/downloads"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs sm:text-sm font-bold text-white transition hover:bg-white/10"
              >
                {isTamil ? "கடந்தகால வினாத்தாள்கள் →" : "Browse Past Papers →"}
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-xl bg-[#8a00c2] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-[#8a00c2]/30 transition hover:bg-[#7200a3]"
              >
                {isTamil ? "முழு ஆய்வகத்தைத் திற" : "Open Full Lab"}
              </Link>
            </div>
          </div>
        )}

        {/* Grade-Wise Selector Bar (or Personalized Portal Bar when lockedGrade is set) */}
        <div className="mb-8 rounded-2xl border border-white/10 bg-slate-900/70 p-4 sm:p-5 backdrop-blur-md space-y-4">
          {isPortalLocked ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-purple-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {isTamil
                  ? `எனது பயிற்சிக் கருவிகள் · ${normalizedLockedGrade.replace("Grade", "தரம்")}`
                  : `My Personalized ICT Tools · ${normalizedLockedGrade}`}
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                {isTamil
                  ? "ஒவ்வொரு சுற்றிலும் புதிய வினாக்கள்"
                  : "Fresh shuffled questions every round"}
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                {isTamil ? "தரம்:" : "Grade:"}
              </span>
              {GRADE_FILTERS.map((grade) => {
                const active = selectedGrade === grade;
                return (
                  <button
                    key={grade}
                    type="button"
                    onClick={() => handleGradeChange(grade)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                      active
                        ? "bg-[#8a00c2] text-white shadow-md shadow-[#8a00c2]/30"
                        : "border border-white/10 bg-slate-950/80 text-slate-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {grade === "All"
                      ? isTamil
                        ? "அனைத்து தரங்கள்"
                        : "All Grades"
                      : isTamil
                      ? grade.replace("Grade", "தரம்")
                      : grade}
                  </button>
                );
              })}
            </div>
          )}

          {/* Matching Tools for Selected Grade */}
          <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
              {isTamil ? "கருவிகள்:" : "Tools:"}
            </span>
            {visibleTools.map((tool) => {
              const isActive = activeTab === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setActiveTab(tool.id)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-bold transition-all ${
                    isActive
                      ? tool.activeClass
                      : "border-white/10 bg-slate-950/70 text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <span>{isTamil ? tool.labelTa : tool.label}</span>
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                      isActive ? "bg-black/20 text-current" : "bg-white/5 text-slate-400"
                    }`}
                  >
                    {tool.gradeTag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: NUMBER SYSTEM CONVERTER */}
        {activeTab === "converter" && (
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Left: Input + 4 Base Cards */}
            <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-8 shadow-2xl space-y-6">
              <div>
                <span className="font-mono text-sm font-bold uppercase tracking-wider text-[#f0822b]">
                  Select Input Base
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BASE_META.map((b) => (
                    <button
                      key={b.base}
                      type="button"
                      onClick={() => {
                        setInputBase(b.base);
                        if (conversion.valid) {
                          const nextVal =
                            b.base === 10
                              ? String(conversion.dec)
                              : b.base === 2
                              ? conversion.bin!
                              : b.base === 8
                              ? conversion.oct!
                              : conversion.hex!;
                          setRawInput(nextVal);
                        } else {
                          setRawInput("");
                        }
                      }}
                      className={`rounded-xl px-4 py-2.5 font-mono text-sm font-bold transition ${
                        inputBase === b.base
                          ? "bg-[#8a00c2] text-white"
                          : "border border-white/10 bg-slate-950 text-slate-300 hover:text-white"
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-mono text-sm font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Enter Value
                </label>
                <input
                  type="text"
                  value={rawInput}
                  onChange={(e) => setRawInput(e.target.value.toUpperCase())}
                  placeholder={BASE_META.find((b) => b.base === inputBase)?.placeholder}
                  className="w-full rounded-xl border border-white/15 bg-slate-950 px-4 py-3.5 font-mono text-lg font-bold text-white placeholder-slate-500 outline-none focus:border-[#8a00c2] focus:ring-1 focus:ring-[#8a00c2]"
                />
                {!conversion.valid && (
                  <p className="mt-2.5 text-sm sm:text-base font-semibold text-rose-400">
                    ⚠️ {conversion.error}
                  </p>
                )}
              </div>

              {/* 4 Output Cards */}
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { base: 2 as Base, name: "Binary (Base 2)", value: conversion.valid ? conversion.bin : "—" },
                  { base: 8 as Base, name: "Octal (Base 8)", value: conversion.valid ? conversion.oct : "—" },
                  { base: 10 as Base, name: "Decimal (Base 10)", value: conversion.valid ? String(conversion.dec) : "—" },
                  { base: 16 as Base, name: "Hexadecimal (Base 16)", value: conversion.valid ? conversion.hex : "—" },
                ].map((out) => (
                  <div
                    key={out.base}
                    className="rounded-2xl border border-white/10 bg-slate-950/90 p-4 flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm uppercase tracking-wide text-slate-300">
                        {out.name}
                      </span>
                      {conversion.valid && out.value && (
                        <button
                          type="button"
                          onClick={() => copyValue(out.base, out.value!)}
                          className="font-mono text-sm font-bold text-[#f0822b] hover:underline shrink-0"
                        >
                          {copiedBase === out.base ? "Copied!" : "Copy"}
                        </button>
                      )}
                    </div>
                    <p className="font-mono text-xl sm:text-2xl font-extrabold text-white break-all">
                      {out.value}
                      {conversion.valid && (
                        <sub className="ml-0.5 text-sm text-purple-300">{out.base}</sub>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Dynamic Exam Method Working for the Selected Base */}
            <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-7 shadow-2xl">
              <div className="border-b border-white/10 pb-4 mb-4">
                <span className="font-mono text-sm font-bold uppercase tracking-wider text-emerald-400">
                  Exam Method Working
                </span>
                <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-white">
                  {inputBase === 10
                    ? "Decimal → Binary (Division by 2)"
                    : inputBase === 2
                    ? "Binary → Decimal (Powers of 2)"
                    : inputBase === 8
                    ? "Octal → Binary & Decimal (Base 8)"
                    : "Hexadecimal → Binary & Decimal (Base 16)"}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 mt-1 leading-relaxed">
                  {inputBase === 10
                    ? "Divide repeatedly by 2 and read the remainders from bottom to top."
                    : inputBase === 2
                    ? "Multiply each bit by its power of 2 and add the results to get Decimal."
                    : inputBase === 8
                    ? "Each Octal digit equals 3 binary bits; multiply by powers of 8 for Decimal."
                    : "Each Hex digit equals a 4-bit binary group; multiply by powers of 16 for Decimal."}
                </p>
              </div>

              {conversion.valid ? (
                inputBase === 10 && conversion.steps ? (
                  <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950">
                    <table className="w-full text-left font-mono text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 bg-white/5 text-[#f0822b]">
                          <th scope="col" className="py-3 px-3.5">Division</th>
                          <th scope="col" className="py-3 px-3.5">Quotient</th>
                          <th scope="col" className="py-3 px-3.5 text-right">Remainder</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-slate-200">
                        {conversion.steps.map((s, idx) => (
                          <tr key={idx}>
                            <td className="py-2.5 px-3.5">{s.dividend} ÷ 2</td>
                            <td className="py-2.5 px-3.5 text-slate-400">{s.quotient}</td>
                            <td className="py-2.5 px-3.5 text-right font-extrabold text-emerald-400">
                              {s.remainder}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : conversion.placeRows ? (
                  <div className="space-y-4">
                    <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950">
                      <table className="w-full text-left font-mono text-sm border-collapse">
                        <thead>
                          <tr className="border-b border-white/10 bg-white/5 text-[#f0822b]">
                            <th scope="col" className="py-3 px-3.5">Digit</th>
                            {(inputBase === 8 || inputBase === 16) && (
                              <th scope="col" className="py-3 px-3.5">
                                {inputBase === 16 ? "4-Bit Bin" : "3-Bit Bin"}
                              </th>
                            )}
                            <th scope="col" className="py-3 px-3.5">Weight</th>
                            <th scope="col" className="py-3 px-3.5 text-right">Value</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-slate-200">
                          {conversion.placeRows.map((row, idx) => (
                            <tr key={idx}>
                              <td className="py-2.5 px-3.5 font-extrabold text-white">
                                {row.digit}
                                {inputBase === 16 && row.digitVal >= 10 && (
                                  <span className="text-slate-400 font-normal"> ({row.digitVal})</span>
                                )}
                              </td>
                              {(inputBase === 8 || inputBase === 16) && (
                                <td className="py-2.5 px-3.5 text-sky-300 font-bold">
                                  {row.groupBits}
                                </td>
                              )}
                              <td className="py-2.5 px-3.5 text-slate-400">
                                {inputBase}
                                <sup>{row.power}</sup> = {row.weight}
                              </td>
                              <td className="py-2.5 px-3.5 text-right font-extrabold text-emerald-400">
                                {row.contribution}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 px-4 py-3 font-mono text-sm sm:text-base font-bold text-emerald-200">
                      Sum = {conversion.dec}₁₀
                    </p>
                  </div>
                ) : null
              ) : (
                <p className="text-sm sm:text-base text-slate-400 font-mono py-6 text-center">
                  Enter a valid number to see step-by-step working.
                </p>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: LOGIC GATE SIMULATOR */}
        {activeTab === "gates" && (
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Left: Gate Selector & Interactive Switches */}
            <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-8 shadow-2xl space-y-6">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#f0822b]">
                  Choose Logic Gate
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(Object.keys(GATES) as GateType[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGate(g)}
                      className={`rounded-xl px-4 py-2 font-mono text-xs font-extrabold transition ${
                        gate === g
                          ? "bg-[#f0822b] text-slate-950 shadow-md"
                          : "border border-white/10 bg-slate-950 text-slate-300 hover:text-white"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Input/Output Playground */}
              <div className="rounded-2xl border border-white/10 bg-slate-950 p-6 grid gap-6 sm:grid-cols-3 items-center text-center">
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setInputA((v) => (v === 1 ? 0 : 1))}
                    className={`w-full rounded-xl border px-4 py-3 font-mono text-sm font-extrabold transition ${
                      inputA === 1
                        ? "border-emerald-500 bg-emerald-500/20 text-emerald-300"
                        : "border-white/15 bg-slate-900 text-slate-400"
                    }`}
                  >
                    Input A = {inputA}
                  </button>

                  {!currentGate.singleInput && (
                    <button
                      type="button"
                      onClick={() => setInputB((v) => (v === 1 ? 0 : 1))}
                      className={`w-full rounded-xl border px-4 py-3 font-mono text-sm font-extrabold transition ${
                        inputB === 1
                          ? "border-emerald-500 bg-emerald-500/20 text-emerald-300"
                          : "border-white/15 bg-slate-900 text-slate-400"
                      }`}
                    >
                      Input B = {inputB}
                    </button>
                  )}
                </div>

                <div className="flex flex-col items-center justify-center">
                  <div className="rounded-2xl border border-[#8a00c2]/60 bg-[#8a00c2]/20 px-6 py-4">
                    <span className="block font-display text-xl font-black text-white">{gate}</span>
                    <span className="block font-mono text-[11px] text-purple-200 mt-1">
                      {currentGate.expr}
                    </span>
                  </div>
                </div>

                <div>
                  <div
                    className={`rounded-2xl border p-5 transition-all ${
                      gateOutput === 1
                        ? "border-emerald-400 bg-emerald-500/20 shadow-lg shadow-emerald-500/20"
                        : "border-rose-500/40 bg-rose-950/30"
                    }`}
                  >
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-300">
                      Output Q
                    </span>
                    <span
                      className={`mt-1 block font-mono text-4xl font-black ${
                        gateOutput === 1 ? "text-emerald-300" : "text-rose-300"
                      }`}
                    >
                      {gateOutput}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">Rule:</strong> {currentGate.rule}
              </p>
            </div>

            {/* Right: Truth Table */}
            <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-7 shadow-2xl">
              <div className="border-b border-white/10 pb-4 mb-4">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#f0822b]">
                  Live Truth Table
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  {gate} Gate ({currentGate.expr})
                </h3>
              </div>

              <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950">
                <table className="w-full text-center font-mono text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5 text-[#f0822b] text-xs uppercase">
                      <th scope="col" className="py-3 px-4">Input A</th>
                      {!currentGate.singleInput && (
                        <th scope="col" className="py-3 px-4">Input B</th>
                      )}
                      <th scope="col" className="py-3 px-4">Output Q</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {truthRows.map((r, i) => {
                      const isActive =
                        r.a === inputA && (currentGate.singleInput || r.b === inputB);
                      return (
                        <tr
                          key={i}
                          className={
                            isActive
                              ? "bg-[#8a00c2]/30 text-white font-extrabold"
                              : "text-slate-300"
                          }
                        >
                          <td className="py-3 px-4">{r.a}</td>
                          {!currentGate.singleInput && (
                            <td className="py-3 px-4">{r.b}</td>
                          )}
                          <td
                            className={`py-3 px-4 font-extrabold ${
                              r.out === 1 ? "text-emerald-400" : "text-rose-400"
                            }`}
                          >
                            {r.out}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: BINARY LIGHTBULB SWITCHER (GRADES 6–9) */}
        {activeTab === "bulbs" && (
          <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-8 shadow-2xl space-y-8">
            {/* Top Bar + Challenge Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  {isTamil ? "கனிஷ்ட ICT பயிற்சி · தரம் 6–9" : "Junior ICT Playground · Grades 6–9"}
                </span>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                  {isTamil ? "ஊடாடும் 8-பிட் இரும மின்விளக்குகள் (Binary Lightbulbs)" : "Interactive 8-Bit Binary Lightbulbs"}
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  {isTamil ? (
                    <>
                      மின்விளக்குகளைத் தட்டி <strong className="text-amber-300">ON (1)</strong> அல்லது{" "}
                      <strong className="text-slate-200">OFF (0)</strong> செய்து இரும எண்கள் எவ்வாறு தசம எண்களை உருவாக்குகின்றன என்பதைப் பாருங்கள்.
                    </>
                  ) : (
                    <>
                      Tap any lightbulb to switch it <strong className="text-amber-300">ON (1)</strong> or{" "}
                      <strong className="text-slate-300">OFF (0)</strong> and watch how binary builds decimal numbers.
                    </>
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {streak > 0 && (
                  <span className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2 font-mono text-xs font-bold text-amber-300">
                    🔥 {isTamil ? "தொடர்ச்சி:" : "Streak:"} {streak}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => startNewChallenge(bulbDifficulty)}
                  className="rounded-xl bg-emerald-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-md shadow-emerald-400/20 hover:bg-emerald-300 transition"
                >
                  🎯{" "}
                  {challengeTarget !== null
                    ? isTamil
                      ? "அடுத்த சவால்"
                      : "Next Challenge"
                    : isTamil
                    ? "இலக்குச் சவாலை விளையாடு"
                    : "Play Target Challenge"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setChallengeTarget(null);
                    setSolvedCurrent(false);
                    setBulbs([0, 0, 0, 0, 0, 0, 0, 0]);
                  }}
                  className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white transition"
                >
                  {isTamil ? "மீட்டமை (0)" : "Reset (0)"}
                </button>
                <button
                  type="button"
                  onClick={setRandomBulbs}
                  className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white transition"
                >
                  {isTamil ? "எழுமாறு (Random)" : "Random"}
                </button>
              </div>
            </div>

            {/* Difficulty Selector Bar for Challenge Mode */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">
                {isTamil ? "கடின நிலை:" : "Difficulty:"}
              </span>
              {BULB_DIFFICULTIES.map((lvl) => {
                const active = bulbDifficulty === lvl.id;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => startNewChallenge(lvl.id)}
                    className={`rounded-xl px-3.5 py-1.5 font-mono text-xs font-bold transition ${
                      active
                        ? "bg-[#f0822b] text-slate-950 shadow-sm"
                        : "border border-white/10 bg-slate-950 text-slate-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {isTamil ? lvl.labelTa : lvl.label}
                  </button>
                );
              })}
            </div>

            {/* Active Challenge Banner */}
            {challengeTarget !== null && (
              <div
                className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                  solvedCurrent
                    ? "border-emerald-400/60 bg-emerald-500/15"
                    : "border-[#f0822b]/40 bg-[#f0822b]/10"
                }`}
              >
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
                    {solvedCurrent
                      ? isTamil
                        ? "சவால் வெற்றியடைந்தது!"
                        : "Challenge Solved!"
                      : isTamil
                      ? "இலக்குச் சவால்"
                      : "Target Challenge"}
                  </span>
                  <p className="mt-1 font-display text-base sm:text-lg font-bold text-white">
                    {solvedCurrent ? (
                      isTamil ? (
                        <>
                          🎉 அருமை! <span className="text-emerald-300">{challengeTarget}</span> ஐ இரும எண்ணில் ({bulbBinary}₂) உருவாக்கிவிட்டீர்கள்!
                        </>
                      ) : (
                        <>
                          🎉 Awesome! You built <span className="text-emerald-300">{challengeTarget}</span> in binary ({bulbBinary}₂)!
                        </>
                      )
                    ) : isTamil ? (
                      <>
                        தசம எண்{" "}
                        <span className="text-[#f0822b] text-xl font-black">{challengeTarget}</span> ஐ உருவாக்கச் சரியான மின்விளக்குகளை ON செய்யவும்
                      </>
                    ) : (
                      <>
                        Turn ON the right bulbs to make decimal{" "}
                        <span className="text-[#f0822b] text-xl font-black">{challengeTarget}</span>
                      </>
                    )}
                  </p>
                </div>

                {!solvedCurrent ? (
                  <span className="font-mono text-xs font-bold text-slate-200 bg-slate-950/70 px-3.5 py-2 rounded-xl border border-white/10 shrink-0">
                    {bulbDecimal < challengeTarget
                      ? isTamil
                        ? `தற்போது: ${bulbDecimal} (இன்னும் +${challengeTarget - bulbDecimal} தேவை)`
                        : `Current: ${bulbDecimal} (Need +${challengeTarget - bulbDecimal} more)`
                      : isTamil
                      ? `தற்போது: ${bulbDecimal} (${bulbDecimal - challengeTarget} அதிகம்)`
                      : `Current: ${bulbDecimal} (Too high by ${bulbDecimal - challengeTarget})`}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => startNewChallenge(bulbDifficulty)}
                    className="rounded-xl bg-emerald-400 px-5 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-emerald-300 transition shrink-0"
                  >
                    {isTamil ? "அடுத்த எண் →" : "Next Number →"}
                  </button>
                )}
              </div>
            )}

            {/* 8 Clickable Lightbulbs Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
              {BULB_WEIGHTS.map((weight, idx) => {
                const isOn = bulbs[idx] === 1;
                return (
                  <button
                    key={weight}
                    type="button"
                    onClick={() => toggleBulb(idx)}
                    aria-pressed={isOn}
                    className={`group flex flex-col items-center justify-between rounded-2xl border p-3 sm:p-4 transition-all duration-200 active:scale-95 ${
                      isOn
                        ? "border-amber-400 bg-amber-400/15 shadow-lg shadow-amber-400/20 -translate-y-0.5"
                        : "border-white/10 bg-slate-950/80 hover:border-white/25"
                    }`}
                  >
                    <span className="font-mono text-xs sm:text-sm font-extrabold text-slate-300">
                      {weight}
                    </span>

                    {/* Lightbulb SVG */}
                    <div className="my-3 relative flex items-center justify-center">
                      {isOn && (
                        <span className="absolute h-10 w-10 rounded-full bg-amber-300/35 blur-md" />
                      )}
                      <svg
                        className={`relative h-9 w-9 sm:h-10 sm:w-10 transition-colors ${
                          isOn ? "text-amber-300" : "text-slate-600 group-hover:text-slate-400"
                        }`}
                        fill={isOn ? "currentColor" : "none"}
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 3a6 6 0 00-3.75 10.68c.47.38.75.95.75 1.56V16a1 1 0 001 1h4a1 1 0 001-1v-.76c0-.61.28-1.18.75-1.56A6 6 0 0012 3z"
                        />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 20h5M10 17h4" />
                      </svg>
                    </div>

                    <span
                      className={`w-full rounded-lg py-1 font-mono text-xs sm:text-sm font-black ${
                        isOn
                          ? "bg-amber-400 text-slate-950"
                          : "bg-white/5 text-slate-400"
                      }`}
                    >
                      {isOn ? "1" : "0"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Breakdown Cards */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-slate-950 p-5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  8-Bit Binary Value
                </span>
                <p className="mt-1.5 font-mono text-2xl font-black text-purple-300 tracking-wider">
                  {bulbBinary}
                  <sub className="text-xs ml-0.5 text-slate-400">2</sub>
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950 p-5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Decimal Total
                </span>
                <p className="mt-1.5 font-mono text-2xl font-black text-amber-300">
                  {bulbDecimal}
                  <sub className="text-xs ml-0.5 text-slate-400">10</sub>
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950 p-5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  How It Adds Up
                </span>
                <p className="mt-2 font-mono text-xs sm:text-sm font-bold text-emerald-300 break-words">
                  {activeWeights.length > 0
                    ? `${activeWeights.join(" + ")} = ${bulbDecimal}`
                    : "0 (All bulbs OFF)"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: HARDWARE DEVICE SORTER (5 CATEGORIES · GRADES 6–7) */}
        {activeTab === "devices" && <DeviceSorterGame />}

        {/* TAB 5: FLOWCHART SYMBOL MATCHER (GRADES 8–9) */}
        {activeTab === "flowcharts" && <FlowchartMatcherGame />}

        {/* TAB 6: CYBER SAFETY QUIZ (GRADES 6–9) */}
        {activeTab === "safety" && <CyberSafetyQuiz />}

        {/* TAB 7: INTERACTIVE SQL QUERY EXPLORER (GRADES 11–13) */}
        {activeTab === "sql" && <SqlQueryExplorer />}

        {/* TAB 8: IPv4 SUBNET CALCULATOR (A/L GRADES 12–13) */}
        {activeTab === "subnet" && <IpSubnetCalculator />}
      </div>
    </section>
  );
}
