"use client";

import { useState } from "react";

/* ============================================================================
   1. EXPANDED DEVICE SORTER GAME (5 CATEGORIES · GRADES 6–7)
   ============================================================================ */
type DeviceCategory = "Input" | "Output" | "Storage" | "Processing" | "Networking";

type DeviceCard = {
  name: string;
  icon: string;
  category: DeviceCategory;
  reason: string;
};

const DEVICE_CATEGORIES: DeviceCategory[] = [
  "Input",
  "Output",
  "Storage",
  "Processing",
  "Networking",
];

const DEVICE_CARDS: DeviceCard[] = [
  {
    name: "Barcode Reader",
    icon: "🏷️",
    category: "Input",
    reason: "Scans printed product barcodes and sends the data into the computer.",
  },
  {
    name: "Central Processing Unit (CPU)",
    icon: "🧠",
    category: "Processing",
    reason: "Executes instructions and performs arithmetic & logical operations (ALU + CU).",
  },
  {
    name: "Plotter",
    icon: "📐",
    category: "Output",
    reason: "Prints large, high-precision architectural plans and engineering drawings on paper.",
  },
  {
    name: "Wi-Fi Router",
    icon: "📡",
    category: "Networking",
    reason: "Connects devices to the internet and routes data packets between networks.",
  },
  {
    name: "Solid State Drive (SSD)",
    icon: "💾",
    category: "Storage",
    reason: "Fast non-volatile secondary storage that permanently saves files and the OS.",
  },
  {
    name: "OMR (Optical Mark Reader)",
    icon: "📝",
    category: "Input",
    reason: "Reads shaded pencil marks on MCQ exam answer sheets into the computer.",
  },
  {
    name: "Graphics Processing Unit (GPU)",
    icon: "🎮",
    category: "Processing",
    reason: "Specialized processor that rapidly computes images, video rendering, and 3D graphics.",
  },
  {
    name: "Network Switch",
    icon: "🔀",
    category: "Networking",
    reason: "Connects multiple computers inside a Local Area Network (LAN) using MAC addresses.",
  },
  {
    name: "Multimedia Projector",
    icon: "📽️",
    category: "Output",
    reason: "Projects visual images and slides from the computer onto a large screen.",
  },
  {
    name: "USB Flash Drive (Pen Drive)",
    icon: "🔌",
    category: "Storage",
    reason: "Portable flash memory device used to store and transfer files between computers.",
  },
  {
    name: "Microphone",
    icon: "🎙️",
    category: "Input",
    reason: "Captures voice or sound waves and inputs them as digital audio.",
  },
  {
    name: "DVD / Blu-ray Disc",
    icon: "💿",
    category: "Storage",
    reason: "Optical secondary storage medium that saves data using laser technology.",
  },
];

export function DeviceSorterGame() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<DeviceCategory | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = DEVICE_CARDS[index];

  function handlePick(cat: DeviceCategory) {
    if (picked !== null) return;
    setPicked(cat);
    if (cat === current.category) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  }

  function handleNext() {
    if (index + 1 >= DEVICE_CARDS.length) setFinished(true);
    else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  }

  function reset() {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setStreak(0);
    setFinished(false);
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-8 shadow-2xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-sky-400">
            Junior ICT Game · Grades 6–7
          </span>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
            Hardware Device Sorter (5 Categories)
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            Sort each device into Input, Output, Storage, Processing, or Networking.
          </p>
        </div>

        <div className="flex items-center gap-2.5 font-mono text-xs">
          <span className="rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-slate-200 font-bold">
            Score: <span className="text-emerald-400">{score}</span> / {DEVICE_CARDS.length}
          </span>
          {streak > 1 && (
            <span className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-amber-300 font-bold">
              🔥 {streak}
            </span>
          )}
        </div>
      </div>

      {finished ? (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-8 text-center space-y-4">
          <span className="text-4xl block">🏆</span>
          <h4 className="font-display text-2xl font-extrabold text-white">
            Round Complete! You Scored {score} / {DEVICE_CARDS.length}
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            {score >= 10
              ? "Excellent work! You know your computer hardware categories really well."
              : "Good practice! Try another round to aim for a full score before your term test."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-sky-400 px-6 py-3 text-xs sm:text-sm font-extrabold text-slate-950 hover:bg-sky-300 transition"
          >
            Play Again →
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span>
                Device {index + 1} of {DEVICE_CARDS.length}
              </span>
              <span>{Math.round(((index + 1) / DEVICE_CARDS.length) * 100)}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-950 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8a00c2] to-sky-400 transition-all duration-300"
                style={{ width: `${((index + 1) / DEVICE_CARDS.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950 p-8 text-center">
            <span className="text-5xl block mb-3">{current.icon}</span>
            <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              {current.name}
            </h4>
            <p className="mt-2 font-mono text-xs text-slate-400 uppercase tracking-wider">
              Which category does this belong to?
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {DEVICE_CATEGORIES.map((cat) => {
              const isPicked = picked === cat;
              const isCorrectCat = cat === current.category;

              let style =
                "border-white/15 bg-slate-950 text-white hover:border-sky-400 hover:bg-sky-400/10";
              if (picked !== null) {
                if (isCorrectCat) {
                  style = "border-emerald-400 bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400";
                } else if (isPicked) {
                  style = "border-rose-500 bg-rose-500/20 text-rose-200 ring-1 ring-rose-500";
                } else {
                  style = "border-white/5 bg-slate-950/40 text-slate-500 opacity-60";
                }
              }

              return (
                <button
                  key={cat}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handlePick(cat)}
                  className={`rounded-2xl border py-3.5 px-3 font-display text-sm font-bold transition-all ${style}`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div
              className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                picked === current.category
                  ? "border-emerald-500/40 bg-emerald-950/30 text-emerald-200"
                  : "border-rose-500/40 bg-rose-950/30 text-rose-200"
              }`}
            >
              <p className="text-xs sm:text-sm leading-relaxed">
                <strong className="block mb-0.5 text-white">
                  {picked === current.category
                    ? `✓ Correct! It is a ${current.category} device.`
                    : `✕ Not quite — it is a ${current.category} device.`}
                </strong>
                {current.reason}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-slate-200 transition shrink-0"
              >
                {index + 1 >= DEVICE_CARDS.length ? "See Results →" : "Next Device →"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   2. FLOWCHART SYMBOL MATCHER (GRADES 8–9)
   ============================================================================ */
type FlowchartShape = "oval" | "parallelogram" | "rectangle" | "diamond" | "arrow";

type FlowchartQuestion = {
  shape: FlowchartShape;
  labelInside: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

const FLOWCHART_QUESTIONS: FlowchartQuestion[] = [
  {
    shape: "oval",
    labelInside: "START",
    prompt: "What is this Oval (Terminator) symbol used for in a flowchart?",
    options: ["Start or Stop of the algorithm", "Math calculation", "Asking a Yes/No question", "Printing an output"],
    correctIndex: 0,
    explanation: "The Oval (Terminator) always marks the Start or Stop (End) point of a flowchart.",
  },
  {
    shape: "parallelogram",
    labelInside: "INPUT marks",
    prompt: "Which operation belongs inside this Parallelogram symbol?",
    options: ["Processing / Assignment", "Input or Output", "Decision / Condition", "Flow direction"],
    correctIndex: 1,
    explanation: "Parallelograms represent Input (reading data from the user) and Output (displaying results).",
  },
  {
    shape: "rectangle",
    labelInside: "total = a + b",
    prompt: "What does this Rectangle symbol represent?",
    options: ["Start / End", "Decision Branch", "Process / Calculation", "User Input"],
    correctIndex: 2,
    explanation: "Rectangles hold processing steps such as arithmetic calculations and variable assignments.",
  },
  {
    shape: "diamond",
    labelInside: "marks >= 50?",
    prompt: "When do we use this Diamond symbol in a flowchart?",
    options: ["To start the flowchart", "To make a Decision (Yes / No)", "To display text on screen", "To connect two pages"],
    correctIndex: 1,
    explanation: "A Diamond represents a Decision (Selection) that branches into True/Yes or False/No paths.",
  },
  {
    shape: "arrow",
    labelInside: "",
    prompt: "What is the role of Flowlines (Arrows) in a flowchart?",
    options: ["Perform calculations", "Store variables", "Show the direction & order of steps", "End the program"],
    correctIndex: 2,
    explanation: "Flowlines (arrows) connect symbols and show the exact sequence in which steps execute.",
  },
];

function FlowchartShapeSvg({ shape, label }: { shape: FlowchartShape; label: string }) {
  if (shape === "oval") {
    return (
      <svg viewBox="0 0 220 80" className="h-20 w-56 mx-auto">
        <rect x="10" y="10" width="200" height="60" rx="30" fill="#8a00c2" fillOpacity="0.2" stroke="#d880ff" strokeWidth="3" />
        <text x="110" y="46" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold" fontFamily="monospace">
          {label}
        </text>
      </svg>
    );
  }
  if (shape === "parallelogram") {
    return (
      <svg viewBox="0 0 240 80" className="h-20 w-60 mx-auto">
        <polygon points="35,10 230,10 205,70 10,70" fill="#f0822b" fillOpacity="0.2" stroke="#f0822b" strokeWidth="3" />
        <text x="120" y="46" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="bold" fontFamily="monospace">
          {label}
        </text>
      </svg>
    );
  }
  if (shape === "rectangle") {
    return (
      <svg viewBox="0 0 220 80" className="h-20 w-56 mx-auto">
        <rect x="10" y="10" width="200" height="60" rx="6" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="3" />
        <text x="110" y="46" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="bold" fontFamily="monospace">
          {label}
        </text>
      </svg>
    );
  }
  if (shape === "diamond") {
    return (
      <svg viewBox="0 0 240 110" className="h-24 w-60 mx-auto">
        <polygon points="120,6 230,55 120,104 10,55" fill="#10b981" fillOpacity="0.2" stroke="#34d399" strokeWidth="3" />
        <text x="120" y="60" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="bold" fontFamily="monospace">
          {label}
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 60" className="h-16 w-56 mx-auto">
      <line x1="20" y1="30" x2="185" y2="30" stroke="#f0822b" strokeWidth="4" />
      <polygon points="180,18 205,30 180,42" fill="#f0822b" />
    </svg>
  );
}

export function FlowchartMatcherGame() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = FLOWCHART_QUESTIONS[idx];

  function handlePick(optIdx: number) {
    if (picked !== null) return;
    setPicked(optIdx);
    if (optIdx === q.correctIndex) setScore((s) => s + 1);
  }

  function handleNext() {
    if (idx + 1 >= FLOWCHART_QUESTIONS.length) setFinished(true);
    else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  }

  function reset() {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-8 shadow-2xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-purple-300">
            Algorithms &amp; Flowcharts · Grades 8–9
          </span>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
            Flowchart Symbol Matcher
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            Identify the standard Sri Lankan school ICT flowchart symbols and their roles.
          </p>
        </div>

        <span className="rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 font-mono text-xs text-slate-200 font-bold self-start sm:self-auto">
          Score: <span className="text-emerald-400">{score}</span> / {FLOWCHART_QUESTIONS.length}
        </span>
      </div>

      {finished ? (
        <div className="rounded-2xl border border-purple-500/30 bg-purple-950/20 p-8 text-center space-y-4">
          <span className="text-4xl block">🎯</span>
          <h4 className="font-display text-2xl font-extrabold text-white">
            Flowchart Quiz Done! Score: {score} / {FLOWCHART_QUESTIONS.length}
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            {score === FLOWCHART_QUESTIONS.length
              ? "Perfect score! You're ready to draw Grade 8–9 algorithm flowcharts."
              : "Nice effort! Review any missed symbols and play again."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-[#8a00c2] px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#7200a3] transition"
          >
            Play Again →
          </button>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="rounded-2xl border border-white/10 bg-slate-950 p-6 sm:p-8 text-center space-y-4">
            <span className="font-mono text-[11px] text-slate-400 uppercase">
              Symbol {idx + 1} of {FLOWCHART_QUESTIONS.length}
            </span>
            <FlowchartShapeSvg shape={q.shape} label={q.labelInside} />
            <h4 className="font-display text-base sm:text-lg font-bold text-white">
              {q.prompt}
            </h4>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {q.options.map((opt, optIdx) => {
              const isSelected = picked === optIdx;
              const isCorrect = optIdx === q.correctIndex;
              let style = "border-white/15 bg-slate-950 text-slate-200 hover:border-[#8a00c2]";
              if (picked !== null) {
                if (isCorrect) style = "border-emerald-400 bg-emerald-500/20 text-white font-bold";
                else if (isSelected) style = "border-rose-500 bg-rose-500/20 text-rose-200 font-bold";
                else style = "border-white/5 bg-slate-950/40 text-slate-500 opacity-60";
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handlePick(optIdx)}
                  className={`rounded-xl border p-4 text-left text-xs sm:text-sm font-semibold transition ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="rounded-2xl border border-white/10 bg-slate-950/90 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-white block mb-0.5">
                  {picked === q.correctIndex ? "✓ Correct!" : "Explanation:"}
                </strong>
                {q.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-slate-200 transition shrink-0"
              >
                {idx + 1 >= FLOWCHART_QUESTIONS.length ? "See Results →" : "Next Symbol →"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   3. CYBER SAFETY: SAFE VS UNSAFE QUIZ (GRADES 6–9)
   ============================================================================ */
type SafetyScenario = {
  icon: string;
  scenario: string;
  isSafe: boolean;
  explanation: string;
};

const SAFETY_SCENARIOS: SafetyScenario[] = [
  {
    icon: "📱",
    scenario: "Someone calls claiming to be from a bank and asks you to read out the 6-digit SMS OTP code.",
    isSafe: false,
    explanation: "UNSAFE! Never share an OTP (One-Time Password) with anyone — real banks and teachers never ask for it.",
  },
  {
    icon: "🔐",
    scenario: "Using a strong password like 'Batti#ICT2027!' and turning on 2-Step Verification on your Google account.",
    isSafe: true,
    explanation: "SAFE! Mixing uppercase, lowercase, numbers, and symbols with 2-Step Verification keeps accounts secure.",
  },
  {
    icon: "🎁",
    scenario: "Clicking a forwarded WhatsApp link that says 'You won a free iPhone! Enter your details now.'",
    isSafe: false,
    explanation: "UNSAFE! This is a classic phishing scam designed to steal personal data or install malware.",
  },
  {
    icon: "🏠",
    scenario: "Posting your home address, school name, and daily timetable publicly on a social media profile.",
    isSafe: false,
    explanation: "UNSAFE! Keep personal location details and daily schedules private to protect your physical safety.",
  },
  {
    icon: "🤝",
    scenario: "Blocking and reporting someone who sends mean messages online, and immediately telling a parent or teacher.",
    isSafe: true,
    explanation: "SAFE! Never reply to cyberbullies — take a screenshot, block/report them, and inform a trusted adult.",
  },
  {
    icon: "💻",
    scenario: "Logging out of your Student Portal and Gmail account after finishing work on a school lab computer.",
    isSafe: true,
    explanation: "SAFE! Always sign out on shared or school computers so the next user cannot access your accounts.",
  },
];

export function CyberSafetyQuiz() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const item = SAFETY_SCENARIOS[idx];

  function handlePick(choice: boolean) {
    if (picked !== null) return;
    setPicked(choice);
    if (choice === item.isSafe) setScore((s) => s + 1);
  }

  function handleNext() {
    if (idx + 1 >= SAFETY_SCENARIOS.length) setFinished(true);
    else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  }

  function reset() {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 sm:p-8 shadow-2xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-rose-400">
            Cyber Ethics &amp; Digital Safety · Grades 6–9
          </span>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
            Safe vs. Unsafe Online Challenge
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            Decide whether each everyday online scenario is safe or risky.
          </p>
        </div>

        <span className="rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 font-mono text-xs text-slate-200 font-bold self-start sm:self-auto">
          Score: <span className="text-emerald-400">{score}</span> / {SAFETY_SCENARIOS.length}
        </span>
      </div>

      {finished ? (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-8 text-center space-y-4">
          <span className="text-4xl block">🛡️</span>
          <h4 className="font-display text-2xl font-extrabold text-white">
            Cyber Safety Score: {score} / {SAFETY_SCENARIOS.length}
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            {score === SAFETY_SCENARIOS.length
              ? "Cyber Safety Champion! You spotted every online risk accurately."
              : "Great practice! Staying alert online is a key part of the school ICT syllabus."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-emerald-400 px-6 py-3 text-xs sm:text-sm font-extrabold text-slate-950 hover:bg-emerald-300 transition"
          >
            Try Again →
          </button>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="rounded-2xl border border-white/10 bg-slate-950 p-7 sm:p-8 text-center space-y-3">
            <span className="font-mono text-[11px] text-slate-400 uppercase block">
              Scenario {idx + 1} of {SAFETY_SCENARIOS.length}
            </span>
            <span className="text-4xl block">{item.icon}</span>
            <p className="font-display text-base sm:text-xl font-bold text-white leading-snug">
              &ldquo;{item.scenario}&rdquo;
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={picked !== null}
              onClick={() => handlePick(true)}
              className={`rounded-2xl border py-4 px-5 font-display text-base font-bold transition-all ${
                picked === null
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                  : item.isSafe
                  ? "border-emerald-400 bg-emerald-500/25 text-white ring-1 ring-emerald-400"
                  : picked === true
                  ? "border-rose-500 bg-rose-500/20 text-rose-200"
                  : "border-white/5 bg-slate-950/40 text-slate-500 opacity-50"
              }`}
            >
              ✅ Safe Practice
            </button>

            <button
              type="button"
              disabled={picked !== null}
              onClick={() => handlePick(false)}
              className={`rounded-2xl border py-4 px-5 font-display text-base font-bold transition-all ${
                picked === null
                  ? "border-rose-500/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
                  : !item.isSafe
                  ? "border-emerald-400 bg-emerald-500/25 text-white ring-1 ring-emerald-400"
                  : picked === false
                  ? "border-rose-500 bg-rose-500/20 text-rose-200"
                  : "border-white/5 bg-slate-950/40 text-slate-500 opacity-50"
              }`}
            >
              ⚠️ Unsafe / Risky
            </button>
          </div>

          {picked !== null && (
            <div className="rounded-2xl border border-white/10 bg-slate-950/90 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-white block mb-0.5">
                  {picked === item.isSafe ? "✓ Spot on!" : "✕ Watch out!"}
                </strong>
                {item.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-slate-200 transition shrink-0"
              >
                {idx + 1 >= SAFETY_SCENARIOS.length ? "See Results →" : "Next Scenario →"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
