"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const CATEGORY_TAMIL: Record<DeviceCategory, string> = {
  Input: "உள்ளீடு (Input)",
  Output: "வெளியீடு (Output)",
  Storage: "சேமிப்பு (Storage)",
  Processing: "செயலாக்கம் (CPU/GPU)",
  Networking: "வலையமைப்பு (Network)",
};

/* ============================================================================
   1. EXPANDED DEVICE SORTER GAME (5 CATEGORIES · GRADES 6–7)
   ============================================================================ */
type DeviceCategory = "Input" | "Output" | "Storage" | "Processing" | "Networking";

type DeviceCard = {
  name: string;
  nameTa: string;
  icon: string;
  category: DeviceCategory;
  reason: string;
  reasonTa: string;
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
    nameTa: "பட்டைக்குறி வாசிப்பான் (Barcode Reader)",
    icon: "🏷️",
    category: "Input",
    reason: "Scans printed product barcodes and sends the data into the computer.",
    reasonTa: "பொருட்களில் அச்சிடப்பட்ட பட்டைக்குறிகளை (Barcodes) வருடித் தரவைக் கணினிக்குள் அனுப்புகிறது.",
  },
  {
    name: "Central Processing Unit (CPU)",
    nameTa: "மையச் செயலாக்க அலகு (CPU)",
    icon: "🧠",
    category: "Processing",
    reason: "Executes instructions using the ALU (Arithmetic Logic Unit — does math & logic) and CU (Control Unit — directs the computer).",
    reasonTa: "ALU (எண்கணித தர்க்க அலகு — கணிதம் & ஒப்பீடுகளைச் செய்யும்) மற்றும் CU (கட்டுப்பாட்டு அலகு — கணினியை வழிநடத்தும்) மூலம் கட்டளைகளை இயக்குகிறது.",
  },
  {
    name: "Plotter",
    nameTa: "வரைவி (Plotter)",
    icon: "📐",
    category: "Output",
    reason: "Prints large, high-precision architectural plans and engineering drawings on paper.",
    reasonTa: "பெரிய அளவிலான கட்டட வரைபடங்கள் மற்றும் பொறியியல் படங்களைத் துல்லியமாகத் தாளில் அச்சிடுகிறது.",
  },
  {
    name: "Wi-Fi Router",
    nameTa: "வழிப்படுத்தி (Wi-Fi Router)",
    icon: "📡",
    category: "Networking",
    reason: "Connects devices to the internet and routes data packets between networks.",
    reasonTa: "சாதனங்களை இணையத்துடன் இணைத்து வலையமைப்புகளுக்கிடையில் தரவுப் பொதிகளை வழிப்படுத்துகிறது.",
  },
  {
    name: "Solid State Drive (SSD)",
    nameTa: "திட நிலை இயக்கி (SSD)",
    icon: "💾",
    category: "Storage",
    reason: "Fast non-volatile secondary storage (non-volatile means it keeps your files safe even after power is turned off).",
    reasonTa: "வேகமான அழியாத் துணைத் தேக்ககம் (Non-volatile என்பது மின்சாரம் அணைந்த பின்னரும் கோப்புகளைப் பாதுகாப்பாக வைத்திருக்கும் என்பதாகும்).",
  },
  {
    name: "OMR (Optical Mark Reader)",
    nameTa: "ஒளியியல் குறி வாசிப்பான் (OMR)",
    icon: "📝",
    category: "Input",
    reason: "Reads shaded pencil marks on MCQ exam answer sheets into the computer.",
    reasonTa: "பல்விடைப் பரீட்சை விடைத்தாள்களில் நிழற்றப்பட்ட பென்சில் குறிகளைக் கணினிக்குள் வாசிக்கிறது.",
  },
  {
    name: "Graphics Processing Unit (GPU)",
    nameTa: "வரைகலை செயலாக்க அலகு (GPU)",
    icon: "🎮",
    category: "Processing",
    reason: "Specialized processor that rapidly computes images, video rendering, and 3D graphics.",
    reasonTa: "படங்கள், வீடியோ மற்றும் முப்பரிமாண (3D) வரைகலைகளை வேகமாகச் செயலாக்கும் விசேட செயலி.",
  },
  {
    name: "Network Switch",
    nameTa: "வலையமைப்பு ஆளி (Network Switch)",
    icon: "🔀",
    category: "Networking",
    reason: "Connects multiple computers in a LAN using MAC addresses (a MAC address is a unique hardware ID built into every network device).",
    reasonTa: "MAC முகவரிகள் மூலம் LAN வலையமைப்பில் பல கணினிகளை இணைக்கிறது (MAC முகவரி என்பது ஒவ்வொரு வலையமைப்புச் சாதனத்திற்கும் உள்ள தனித்துவமான வன்பொருள் அடையாளம் ஆகும்).",
  },
  {
    name: "Multimedia Projector",
    nameTa: "பல்லூடக எறிவி (Multimedia Projector)",
    icon: "📽️",
    category: "Output",
    reason: "Projects visual images and slides from the computer onto a large screen.",
    reasonTa: "கணினியிலுள்ள படங்களையும் வில்லைகளையும் (Slides) பெரிய திரையில் காண்பிக்கிறது.",
  },
  {
    name: "USB Flash Drive (Pen Drive)",
    nameTa: "USB பளிச்சீட்டு இயக்கி (Pen Drive)",
    icon: "🔌",
    category: "Storage",
    reason: "Portable flash memory device used to store and transfer files between computers.",
    reasonTa: "கணினிகளுக்கிடையில் கோப்புகளைச் சேமித்துப் பரிமாறப் பயன்படும் கையடக்கத் தேக்கச் சாதனம்.",
  },
  {
    name: "Microphone",
    nameTa: "ஒலிவாங்கி (Microphone)",
    icon: "🎙️",
    category: "Input",
    reason: "Captures voice or sound waves and inputs them as digital audio.",
    reasonTa: "குரல் அல்லது ஒலி அலைகளைப் பிடித்து இலக்கமுறை ஒலியாகக் கணினிக்குள் உள்ளிடுகிறது.",
  },
  {
    name: "DVD / Blu-ray Disc",
    nameTa: "DVD / Blu-ray வட்டு",
    icon: "💿",
    category: "Storage",
    reason: "Optical secondary storage medium that saves data using laser technology.",
    reasonTa: "லேசர் தொழில்நுட்பத்தைப் பயன்படுத்தித் தரவைச் சேமிக்கும் ஒளியியல் துணைத் தேக்க ஊடகம்.",
  },
];

export function DeviceSorterGame() {
  const { isTamil } = useLanguage();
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
            {isTamil ? "கனிஷ்ட ICT விளையாட்டு · தரம் 6–7" : "Junior ICT Game · Grades 6–7"}
          </span>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
            {isTamil
              ? "வன்பொருள் சாதன வகைப்படுத்தி (5 பிரிவுகள்)"
              : "Hardware Device Sorter (5 Categories)"}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            {isTamil
              ? "ஒவ்வொரு சாதனத்தையும் உள்ளீடு, வெளியீடு, சேமிப்பு, செயலாக்கம் அல்லது வலையமைப்பு பிரிவில் வகைப்படுத்தவும்."
              : "Sort each device into Input, Output, Storage, Processing, or Networking."}
          </p>
        </div>

        <div className="flex items-center gap-2.5 font-mono text-xs">
          <span className="rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-slate-200 font-bold">
            {isTamil ? "புள்ளி:" : "Score:"}{" "}
            <span className="text-emerald-400">{score}</span> / {DEVICE_CARDS.length}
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
            {isTamil
              ? `சுற்று நிறைவு! உங்கள் புள்ளி: ${score} / ${DEVICE_CARDS.length}`
              : `Round Complete! You Scored ${score} / ${DEVICE_CARDS.length}`}
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            {score >= 10
              ? isTamil
                ? "மிகச்சிறப்பு! கணினி வன்பொருள் பிரிவுகளை நீங்கள் நன்கு அறிந்துள்ளீர்கள்."
                : "Excellent work! You know your computer hardware categories really well."
              : isTamil
              ? "நல்ல முயற்சி! தவணைப் பரீட்சைக்கு முன் முழுப் புள்ளி பெற மீண்டும் முயற்சிக்கவும்."
              : "Good practice! Try another round to aim for a full score before your term test."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-sky-400 px-6 py-3 text-xs sm:text-sm font-extrabold text-slate-950 hover:bg-sky-300 transition"
          >
            {isTamil ? "மீண்டும் விளையாடு →" : "Play Again →"}
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span>
                {isTamil
                  ? `சாதனம் ${index + 1} / ${DEVICE_CARDS.length}`
                  : `Device ${index + 1} of ${DEVICE_CARDS.length}`}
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
              {isTamil ? current.nameTa : current.name}
            </h4>
            <p className="mt-2 font-mono text-xs text-slate-400 uppercase tracking-wider">
              {isTamil
                ? "இது எந்தப் பிரிவைச் சேர்ந்த சாதனம்?"
                : "Which category does this belong to?"}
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
                  className={`rounded-2xl border py-3.5 px-3 font-display text-xs sm:text-sm font-bold transition-all last:col-span-2 sm:last:col-span-1 ${style}`}
                >
                  {isTamil ? CATEGORY_TAMIL[cat] : cat}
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
              <p className="text-sm sm:text-base leading-relaxed">
                <strong className="block mb-0.5 text-white">
                  {(() => {
                    const article = /^[AEIOU]/i.test(current.category) ? "an" : "a";
                    if (picked === current.category) {
                      return isTamil
                        ? `✓ சரியான விடை! இது ${CATEGORY_TAMIL[current.category]} சாதனம்.`
                        : `✓ Correct! It is ${article} ${current.category} device.`;
                    }
                    return isTamil
                      ? `✕ தவறு — இது ${CATEGORY_TAMIL[current.category]} சாதனம்.`
                      : `✕ Not quite — it is ${article} ${current.category} device.`;
                  })()}
                </strong>
                {isTamil ? current.reasonTa : current.reason}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-slate-200 transition shrink-0"
              >
                {index + 1 >= DEVICE_CARDS.length
                  ? isTamil
                    ? "முடிவுகளைப் பார் →"
                    : "See Results →"
                  : isTamil
                  ? "அடுத்த சாதனம் →"
                  : "Next Device →"}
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
  promptTa: string;
  options: string[];
  optionsTa: string[];
  correctIndex: number;
  explanation: string;
  explanationTa: string;
};

const FLOWCHART_QUESTIONS: FlowchartQuestion[] = [
  {
    shape: "oval",
    labelInside: "START",
    prompt: "What is this Oval (Terminator) symbol used for in a flowchart?",
    promptTa: "பாய்வுக்கோட்டுப் படத்தில் (Flowchart) இந்த நீள்வட்ட (Oval / Terminator) குறியீடு எதற்குப் பயன்படுகிறது?",
    options: ["Start or Stop of the algorithm", "Math calculation", "Asking a Yes/No question", "Printing an output"],
    optionsTa: [
      "நெறிமுறையின் ஆரம்பம் அல்லது முடிவு (Start / Stop)",
      "கணிதக் கணக்கீடு (Calculation)",
      "ஆம்/இல்லை கேள்வி கேட்டல் (Decision)",
      "வெளியீட்டை அச்சிடுதல் (Output)",
    ],
    correctIndex: 0,
    explanation: "The Oval (Terminator) always marks the Start or Stop (End) point of a flowchart.",
    explanationTa: "நீள்வட்டக் குறியீடு எப்போதும் ஒரு பாய்வுக்கோட்டுப் படத்தின் ஆரம்பம் (Start) அல்லது முடிவைக் (Stop) குறிக்கும்.",
  },
  {
    shape: "parallelogram",
    labelInside: "INPUT marks",
    prompt: "Which operation belongs inside this Parallelogram symbol?",
    promptTa: "இந்த இணைகரக் (Parallelogram) குறியீட்டிற்குள் எந்தச் செயற்பாடு இடம்பெறும்?",
    options: ["Processing / Assignment", "Input or Output", "Decision / Condition", "Flow direction"],
    optionsTa: [
      "செயலாக்கம் (Processing / Assignment)",
      "உள்ளீடு அல்லது வெளியீடு (Input / Output)",
      "தீர்மானம் / நிபந்தனை (Decision)",
      "பாய்ச்சல் திசை (Flow direction)",
    ],
    correctIndex: 1,
    explanation: "Parallelograms represent Input (reading data from the user) and Output (displaying results).",
    explanationTa: "இணைகரம் (Parallelogram) பயனரிடமிருந்து தரவைப் பெறும் உள்ளீட்டையும் (Input) முடிவைக் காட்டும் வெளியீட்டையும் (Output) குறிக்கும்.",
  },
  {
    shape: "rectangle",
    labelInside: "total = a + b",
    prompt: "What does this Rectangle symbol represent?",
    promptTa: "இந்த செவ்வகக் (Rectangle) குறியீடு எதனைக் குறிக்கின்றது?",
    options: ["Start / End", "Decision Branch", "Process / Calculation", "User Input"],
    optionsTa: [
      "ஆரம்பம் / முடிவு (Start / End)",
      "தீர்மானக் கிளை (Decision Branch)",
      "செயலாக்கம் / கணக்கீடு (Process)",
      "பயனர் உள்ளீடு (User Input)",
    ],
    correctIndex: 2,
    explanation: "Rectangles hold processing steps such as arithmetic calculations and variable assignments.",
    explanationTa: "செவ்வகக் குறியீடு கணிதக் கணக்கீடுகள் மற்றும் மாறி மதிப்பளித்தல் போன்ற செயலாக்க (Process) படிகளைக் கொண்டிருக்கும்.",
  },
  {
    shape: "diamond",
    labelInside: "marks >= 50?",
    prompt: "When do we use this Diamond symbol in a flowchart?",
    promptTa: "பாய்வுக்கோட்டுப் படத்தில் இந்த சாய்சதுர (Diamond) குறியீட்டை எப்போது பயன்படுத்துவோம்?",
    options: ["To start the flowchart", "To make a Decision (Yes / No)", "To display text on screen", "To connect two pages"],
    optionsTa: [
      "பாய்வுக்கோட்டுப் படத்தை ஆரம்பிக்க",
      "தீர்மானம் எடுக்க — ஆம் / இல்லை (Decision)",
      "திரையில் உரையைக் காட்ட",
      "இரு பக்கங்களை இணைக்க",
    ],
    correctIndex: 1,
    explanation: "A Diamond represents a Decision (Selection) that branches into True/Yes or False/No paths.",
    explanationTa: "சாய்சதுரக் குறியீடு சரி/ஆம் அல்லது பிழை/இல்லை என இரு பாதைகளாகப் பிரியும் தீர்மானத்தைக் (Decision / Selection) குறிக்கும்.",
  },
  {
    shape: "arrow",
    labelInside: "",
    prompt: "What is the role of Flowlines (Arrows) in a flowchart?",
    promptTa: "பாய்வுக்கோட்டுப் படத்தில் அம்புக்குறிகளின் (Flowlines / Arrows) பணி யாது?",
    options: ["Perform calculations", "Store variables", "Show the direction & order of steps", "End the program"],
    optionsTa: [
      "கணக்கீடுகளைச் செய்தல்",
      "மாறிகளைச் சேமித்தல்",
      "படிகளின் திசை மற்றும் வரிசையைக் காட்டுதல்",
      "நிரலை முடித்தல்",
    ],
    correctIndex: 2,
    explanation: "Flowlines (arrows) connect symbols and show the exact sequence in which steps execute.",
    explanationTa: "அம்புக்குறிகள் (Flowlines) குறியீடுகளை இணைத்து, படிகள் இயங்கும் சரியான வரிசையையும் திசையையும் காட்டுகின்றன.",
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
  const { isTamil } = useLanguage();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = FLOWCHART_QUESTIONS[idx];
  const displayOptions = isTamil ? q.optionsTa : q.options;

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
            {isTamil ? "நெறிமுறைகள் & பாய்வுக்கோட்டுப் படங்கள் · தரம் 8–9" : "Algorithms & Flowcharts · Grades 8–9"}
          </span>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
            {isTamil ? "பாய்வுக்கோட்டுக் குறியீடுகள் (Flowchart Matcher)" : "Flowchart Symbol Matcher"}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            {isTamil
              ? "பாடசாலை ICT பாடத்திட்டத்தின் பாய்வுக்கோட்டுக் குறியீடுகளையும் அவற்றின் பணிகளையும் இனங்காணவும்."
              : "Identify the standard Sri Lankan school ICT flowchart symbols and their roles."}
          </p>
        </div>

        <span className="rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 font-mono text-xs text-slate-200 font-bold self-start sm:self-auto">
          {isTamil ? "புள்ளி:" : "Score:"}{" "}
          <span className="text-emerald-400">{score}</span> / {FLOWCHART_QUESTIONS.length}
        </span>
      </div>

      {finished ? (
        <div className="rounded-2xl border border-purple-500/30 bg-purple-950/20 p-8 text-center space-y-4">
          <span className="text-4xl block">🎯</span>
          <h4 className="font-display text-2xl font-extrabold text-white">
            {isTamil
              ? `வினாடி வினா நிறைவு! புள்ளி: ${score} / ${FLOWCHART_QUESTIONS.length}`
              : `Flowchart Quiz Done! Score: ${score} / ${FLOWCHART_QUESTIONS.length}`}
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            {score === FLOWCHART_QUESTIONS.length
              ? isTamil
                ? "முழுப் புள்ளி! தரம் 8–9 பாய்வுக்கோட்டுப் படங்களை வரைய நீங்கள் தயார்."
                : "Perfect score! You're ready to draw Grade 8–9 algorithm flowcharts."
              : isTamil
              ? "நல்ல முயற்சி! தவறவிட்ட குறியீடுகளை மீள்பார்வை செய்து மீண்டும் விளையாடுங்கள்."
              : "Nice effort! Review any missed symbols and play again."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-[#8a00c2] px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#7200a3] transition"
          >
            {isTamil ? "மீண்டும் விளையாடு →" : "Play Again →"}
          </button>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="rounded-2xl border border-white/10 bg-slate-950 p-6 sm:p-8 text-center space-y-4">
            <span className="font-mono text-[11px] text-slate-400 uppercase">
              {isTamil
                ? `குறியீடு ${idx + 1} / ${FLOWCHART_QUESTIONS.length}`
                : `Symbol ${idx + 1} of ${FLOWCHART_QUESTIONS.length}`}
            </span>
            <FlowchartShapeSvg shape={q.shape} label={q.labelInside} />
            <h4 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
              {isTamil ? q.promptTa : q.prompt}
            </h4>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {displayOptions.map((opt, optIdx) => {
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
                  key={optIdx}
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
                  {picked === q.correctIndex
                    ? isTamil
                      ? "✓ சரியான விடை!"
                      : "✓ Correct!"
                    : isTamil
                    ? "விளக்கம்:"
                    : "Explanation:"}
                </strong>
                {isTamil ? q.explanationTa : q.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-slate-200 transition shrink-0"
              >
                {idx + 1 >= FLOWCHART_QUESTIONS.length
                  ? isTamil
                    ? "முடிவுகளைப் பார் →"
                    : "See Results →"
                  : isTamil
                  ? "அடுத்த குறியீடு →"
                  : "Next Symbol →"}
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
  scenarioTa: string;
  isSafe: boolean;
  explanation: string;
  explanationTa: string;
};

const SAFETY_SCENARIOS: SafetyScenario[] = [
  {
    icon: "📱",
    scenario: "Someone calls claiming to be from a bank and asks you to read out the 6-digit SMS OTP code.",
    scenarioTa: "வங்கியிலிருந்து அழைப்பதாகக் கூறி ஒருவர் உங்கள் தொலைபேசிக்கு வந்த 6-இலக்க SMS OTP எண்ணைக் கேட்கிறார்.",
    isSafe: false,
    explanation: "UNSAFE! Never share an OTP (One-Time Password) with anyone — real banks and teachers never ask for it.",
    explanationTa: "ஆபத்தானது! ஒருமுறைக் கடவுச்சொல்லை (OTP) ஒருபோதும் யாருடனும் பகிராதீர்கள் — உண்மையான வங்கிகளோ ஆசிரியர்களோ இதைக் கேட்க மாட்டார்கள்.",
  },
  {
    icon: "🔐",
    scenario:
      "Using a unique strong password (example only — never reuse this: 'Batti#ICT2027!') and turning on 2-Step Verification on your Google account.",
    scenarioTa:
      "தனித்துவமான வலுவான கடவுச்சொல்லைப் பயன்படுத்தி (இது உதாரணம் மாத்திரமே, இதையே பயன்படுத்தாதீர்கள்: 'Batti#ICT2027!') Google கணக்கில் 2-Step Verification ஐ இயக்குவது.",
    isSafe: true,
    explanation:
      "SAFE! Mixing uppercase, lowercase, numbers, and symbols with 2-Step Verification keeps accounts secure — always invent your own unique password instead of copying examples.",
    explanationTa:
      "பாதுகாப்பானது! பெரிய எழுத்து, சிறிய எழுத்து, எண்கள் மற்றும் குறியீடுகளுடன் 2-Step Verification ஐப் பயன்படுத்துவது கணக்கைப் பாதுகாக்கும் — உதாரணக் கடவுச்சொல்லைப் பயன்படுத்தாமல் எப்போதும் உங்களுக்கெனப் புதிய கடவுச்சொல்லை உருவாக்குங்கள்.",
  },
  {
    icon: "🎁",
    scenario: "Clicking a forwarded WhatsApp link that says 'You won a free iPhone! Enter your details now.'",
    scenarioTa: "'நீங்கள் இலவச iPhone வென்றுள்ளீர்கள்! உங்கள் விவரங்களை உள்ளிடவும்' என வந்த WhatsApp இணைப்பை (Link) கிளிக் செய்வது.",
    isSafe: false,
    explanation: "UNSAFE! This is a classic phishing scam designed to steal personal data or install malware.",
    explanationTa: "ஆபத்தானது! இது உங்கள் தனிப்பட்ட தகவல்களைத் திருட அல்லது தீம்பொருளை (Malware) நிறுவ உருவாக்கப்பட்ட Phishing மோசடி ஆகும்.",
  },
  {
    icon: "🏠",
    scenario: "Posting your home address, school name, and daily timetable publicly on a social media profile.",
    scenarioTa: "உங்கள் வீட்டு முகவரி, பாடசாலை பெயர் மற்றும் தினசரி நேர அட்டவணையை சமூக வலைத்தளங்களில் பொதுவாகப் பதிவிடுவது.",
    isSafe: false,
    explanation: "UNSAFE! Keep personal location details and daily schedules private to protect your physical safety.",
    explanationTa: "ஆபத்தானது! உங்கள் பாதுகாப்பிற்காக தனிப்பட்ட முகவரி மற்றும் தினசரி அட்டவணை விவரங்களை எப்போதும் இரகசியமாக வைத்திருக்க வேண்டும்.",
  },
  {
    icon: "🤝",
    scenario: "Blocking and reporting someone who sends mean messages online, and immediately telling a parent or teacher.",
    scenarioTa: "இணையத்தில் அவமரியாதையான செய்திகளை அனுப்புபவரை Block/Report செய்து, உடனடியாகப் பெற்றோர் அல்லது ஆசிரியரிடம் கூறுவது.",
    isSafe: true,
    explanation: "SAFE! Never reply to cyberbullies — take a screenshot, block/report them, and inform a trusted adult.",
    explanationTa: "பாதுகாப்பானது! இணைய அச்சுறுத்தல் செய்பவர்களுக்குப் பதில் அளிக்காமல், Screenshot எடுத்து Block/Report செய்து பெற்றோர் அல்லது ஆசிரியருக்கு அறிவிக்க வேண்டும்.",
  },
  {
    icon: "💻",
    scenario: "Logging out of your Student Portal and Gmail account after finishing work on a school lab computer.",
    scenarioTa: "பாடசாலை கணினி ஆய்வுகூடத்தில் வேலை முடிந்ததும் Student Portal மற்றும் Gmail கணக்கிலிருந்து வெளியேறுவது (Log out).",
    isSafe: true,
    explanation: "SAFE! Always sign out on shared or school computers so the next user cannot access your accounts.",
    explanationTa: "பாதுகாப்பானது! பகிரப்பட்ட அல்லது பாடசாலை கணினிகளில் வேலை முடிந்ததும் எப்போதும் Sign out செய்வது அடுத்தவர் உங்கள் கணக்கைப் பயன்படுத்துவதைத் தடுக்கும்.",
  },
];

export function CyberSafetyQuiz() {
  const { isTamil } = useLanguage();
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
            {isTamil ? "இணையப் பாதுகாப்பு & ஒழுக்கநெறி · தரம் 6–9" : "Cyber Ethics & Digital Safety · Grades 6–9"}
          </span>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
            {isTamil ? "பாதுகாப்பானதா vs ஆபத்தானதா? (இணையச் சவால்)" : "Safe vs. Unsafe Online Challenge"}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            {isTamil
              ? "கீழே உள்ள ஒவ்வொரு இணையச் சூழ்நிலையும் பாதுகாப்பானதா அல்லது ஆபத்தானதா என்பதைத் தீர்மானிக்கவும்."
              : "Decide whether each everyday online scenario is safe or risky."}
          </p>
        </div>

        <span className="rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 font-mono text-xs text-slate-200 font-bold self-start sm:self-auto">
          {isTamil ? "புள்ளி:" : "Score:"}{" "}
          <span className="text-emerald-400">{score}</span> / {SAFETY_SCENARIOS.length}
        </span>
      </div>

      {finished ? (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-8 text-center space-y-4">
          <span className="text-4xl block">🛡️</span>
          <h4 className="font-display text-2xl font-extrabold text-white">
            {isTamil
              ? `இணையப் பாதுகாப்புப் புள்ளி: ${score} / ${SAFETY_SCENARIOS.length}`
              : `Cyber Safety Score: ${score} / ${SAFETY_SCENARIOS.length}`}
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            {score === SAFETY_SCENARIOS.length
              ? isTamil
                ? "மிகச்சிறப்பு! அனைத்து இணைய ஆபத்துகளையும் துல்லியமாக இனங்கண்டீர்கள்."
                : "Cyber Safety Champion! You spotted every online risk accurately."
              : isTamil
              ? "நல்ல முயற்சி! இணையத்தில் விழிப்புடன் இருப்பது பாடசாலை ICT பாடத்திட்டத்தின் முக்கிய பகுதியாகும்."
              : "Great practice! Staying alert online is a key part of the school ICT syllabus."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-emerald-400 px-6 py-3 text-xs sm:text-sm font-extrabold text-slate-950 hover:bg-emerald-300 transition"
          >
            {isTamil ? "மீண்டும் முயற்சி செய் →" : "Try Again →"}
          </button>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="rounded-2xl border border-white/10 bg-slate-950 p-7 sm:p-8 text-center space-y-3">
            <span className="font-mono text-[11px] text-slate-400 uppercase block">
              {isTamil
                ? `சூழ்நிலை ${idx + 1} / ${SAFETY_SCENARIOS.length}`
                : `Scenario ${idx + 1} of ${SAFETY_SCENARIOS.length}`}
            </span>
            <span className="text-4xl block">{item.icon}</span>
            <p className="font-display text-base sm:text-xl font-bold text-white leading-snug">
              &ldquo;{isTamil ? item.scenarioTa : item.scenario}&rdquo;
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
              {isTamil ? "✅ பாதுகாப்பானது (Safe)" : "✅ Safe Practice"}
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
              {isTamil ? "⚠️ ஆபத்தானது (Unsafe)" : "⚠️ Unsafe / Risky"}
            </button>
          </div>

          {picked !== null && (
            <div className="rounded-2xl border border-white/10 bg-slate-950/90 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-white block mb-0.5">
                  {picked === item.isSafe
                    ? isTamil
                      ? "✓ சரியான விடை!"
                      : "✓ Spot on!"
                    : isTamil
                    ? "✕ கவனமாக இருங்கள்!"
                    : "✕ Watch out!"}
                </strong>
                {isTamil ? item.explanationTa : item.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-slate-200 transition shrink-0"
              >
                {idx + 1 >= SAFETY_SCENARIOS.length
                  ? isTamil
                    ? "முடிவுகளைப் பார் →"
                    : "See Results →"
                  : isTamil
                  ? "அடுத்த சூழ்நிலை →"
                  : "Next Scenario →"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
