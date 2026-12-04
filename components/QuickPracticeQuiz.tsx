"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

type SampleQuestion = {
  id: string;
  topic: string;
  topicTa: string;
  grade: string;
  question: string;
  questionTa: string;
  options: string[];
  optionsTa?: string[];
  correctIndex: number;
  explanation: string;
  explanationTa: string;
};

const SAMPLE_QUESTIONS: SampleQuestion[] = [
  {
    id: "sq1",
    topic: "Number Systems",
    topicTa: "எண் முறைமைகள் (Number Systems)",
    grade: "O/L & A/L",
    question: "What is the hexadecimal equivalent of the binary number 11011010₂?",
    questionTa: "இரும எண் 11011010₂ இன் பதினறும (Hexadecimal) சமவலு யாது?",
    options: ["C8₁₆", "DA₁₆", "B6₁₆", "EA₁₆"],
    correctIndex: 1,
    explanation: "Group into 4-bit nibbles: 1101₂ = 13 (D) and 1010₂ = 10 (A), giving DA₁₆.",
    explanationTa: "4-பிட் தொகுதிகளாகப் பிரிக்கவும்: 1101₂ = 13 (D) மற்றும் 1010₂ = 10 (A), எனவே DA₁₆.",
  },
  {
    id: "sq2",
    topic: "Python Programming",
    topicTa: "Python நிரலாக்கம் (Programming)",
    grade: "O/L & A/L",
    question: "What is the output of print(17 // 5, 17 % 5) in Python 3?",
    questionTa: "Python 3 இல் print(17 // 5, 17 % 5) என்பதன் வெளியீடு (Output) யாது?",
    options: ["3.4 2", "3 2", "3 5", "2 3"],
    correctIndex: 1,
    explanation: "// performs floor (integer) division (17 // 5 = 3) and % returns the remainder (17 % 5 = 2).",
    explanationTa: "// முழு எண் வகுத்தலைச் செய்யும் (17 // 5 = 3) மற்றும் % மீதியைத் தரும் (17 % 5 = 2).",
  },
  {
    id: "sq3",
    topic: "Logic Gates",
    topicTa: "தர்க்க வாயில்கள் (Logic Gates)",
    grade: "O/L & A/L",
    question: "Which logic gate outputs 0 ONLY when all its inputs are 1?",
    questionTa: "எல்லா உள்ளீடுகளும் 1 ஆக இருக்கும்போது மாத்திரம் 0 ஐ வெளியிடும் தர்க்க வாயில் எது?",
    options: ["NOR", "XOR", "NAND", "AND"],
    correctIndex: 2,
    explanation: "A NAND gate is NOT(AND). Since AND outputs 1 only when all inputs are 1, NAND outputs 0 only when all inputs are 1.",
    explanationTa: "NAND வாயில் NOT(AND) ஆகும். எல்லா உள்ளீடுகளும் 1 ஆக இருக்கும்போது AND = 1 என்பதால் NAND = 0 ஆகும்.",
  },
  {
    id: "sq4",
    topic: "Databases (SQL)",
    topicTa: "தரவுத்தளங்கள் (Databases / SQL)",
    grade: "A/L ICT",
    question: "Removing transitive dependencies from a relation in 2NF brings it to which normal form?",
    questionTa: "2NF நிலையில் உள்ள தொடர்பிலிருந்து கடப்புத் தங்கியிருத்தல்களை (Transitive Dependencies) நீக்குவது எந்த இயல்பாக்க நிலைக்கு (Normal Form) கொண்டு செல்லும்?",
    options: ["1NF", "2NF", "3NF", "UNF"],
    correctIndex: 2,
    explanation: "Third Normal Form (3NF) requires the relation to be in 2NF with no transitive dependencies between non-key attributes.",
    explanationTa: "மூன்றாம் இயல்பாக்க நிலை (3NF) 2NF இல் இருப்பதுடன் முதன்மைத் திறவுகோல் அல்லாத பண்புகளுக்கிடையில் கடப்புத் தங்கியிருத்தல்கள் இல்லாமல் இருக்க வேண்டும்.",
  },
  {
    id: "sq5",
    topic: "Networking",
    topicTa: "கணினி வலையமைப்பு (Networking)",
    grade: "A/L ICT",
    question: "At which layer of the OSI model do IP addressing and logical routing operate?",
    questionTa: "OSI மாதிரியின் எந்த அடுக்கில் (Layer) IP முகவரியிடல் மற்றும் வழிப்படுத்தல் (Routing) நடைபெறுகின்றது?",
    options: [
      "Data Link Layer (Layer 2)",
      "Network Layer (Layer 3)",
      "Transport Layer (Layer 4)",
      "Session Layer (Layer 5)",
    ],
    optionsTa: [
      "தரவு இணைப்பு அடுக்கு — Data Link Layer (Layer 2)",
      "வலையமைப்பு அடுக்கு — Network Layer (Layer 3)",
      "போக்குவரத்து அடுக்கு — Transport Layer (Layer 4)",
      "அமர்வு அடுக்கு — Session Layer (Layer 5)",
    ],
    correctIndex: 1,
    explanation: "Layer 3 (Network Layer) handles logical IPv4/IPv6 addressing and packet routing via routers.",
    explanationTa: "அடுக்கு 3 (Network Layer) IPv4/IPv6 முகவரியிடல் மற்றும் Routers ஊடான பொதி வழிப்படுத்தலை (Packet Routing) கையாள்கிறது.",
  },
];

export default function QuickPracticeQuiz() {
  const { isTamil } = useLanguage();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = SAMPLE_QUESTIONS.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  return (
    <div className="rounded-3xl border border-purple-500/30 bg-slate-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-6">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#f0822b]">
            {isTamil ? "உடனடி தானியங்கி மதிப்பீட்டு மாதிரி" : "Instant Auto-Marked Demo"}
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-white">
            {isTamil ? "விரைவு 5-வினா ICT சவால்" : "Quick 5-Question ICT Challenge"}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isTamil
              ? "உள்நுழைவு இல்லாமல் எமது உடனடி MCQ பயிற்சியை இப்போதே முயற்சிக்கவும்."
              : "Try our instant-feedback MCQ engine right now — no login required."}
          </p>
        </div>

        {submitted && (
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-center">
            <span className="block font-mono text-[10px] uppercase text-emerald-300">
              {isTamil ? "உங்கள் புள்ளி" : "Your Score"}
            </span>
            <span className="font-display text-2xl font-black text-white">
              {score} / {SAMPLE_QUESTIONS.length}
            </span>
          </div>
        )}
      </div>

      <div className="space-y-6">
        {SAMPLE_QUESTIONS.map((q, idx) => {
          const picked = answers[q.id];
          const isCorrect = picked === q.correctIndex;
          const displayOptions = isTamil && q.optionsTa ? q.optionsTa : q.options;

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-white/10 bg-slate-950/70 p-5"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[11px] font-bold uppercase text-[#f0822b]">
                  Q{idx + 1} · {isTamil ? q.topicTa : q.topic}
                </span>
                <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                  {q.grade}
                </span>
              </div>

              <h3 className="font-display text-sm sm:text-base font-bold text-white mb-4 leading-snug">
                {isTamil ? q.questionTa : q.question}
              </h3>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {displayOptions.map((opt, optIdx) => {
                  const selected = picked === optIdx;
                  let style =
                    "border-white/10 bg-slate-900 text-slate-300 hover:border-[#8a00c2]/60";

                  if (submitted) {
                    if (optIdx === q.correctIndex) {
                      style = "border-emerald-500 bg-emerald-500/20 text-white font-bold";
                    } else if (selected && optIdx !== q.correctIndex) {
                      style = "border-rose-500 bg-rose-500/20 text-rose-200 font-bold";
                    } else {
                      style = "border-white/5 bg-slate-950 text-slate-500 opacity-60";
                    }
                  } else if (selected) {
                    style = "border-[#8a00c2] bg-[#8a00c2]/25 text-white font-bold ring-1 ring-[#8a00c2]";
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`flex items-center gap-3 rounded-xl border p-3.5 text-left text-xs sm:text-sm transition-all ${style}`}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/20 font-mono text-xs font-bold">
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`mt-4 rounded-xl border p-3 text-xs leading-relaxed ${
                    isCorrect
                      ? "border-emerald-500/30 bg-emerald-950/30 text-emerald-200"
                      : "border-amber-500/30 bg-amber-950/30 text-amber-200"
                  }`}
                >
                  <strong>
                    {isCorrect
                      ? isTamil
                        ? "✓ சரியான விடை!"
                        : "✓ Correct!"
                      : isTamil
                      ? "விளக்கம்:"
                      : "Explanation:"}
                  </strong>{" "}
                  {isTamil ? q.explanationTa : q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <span className="font-mono text-xs text-slate-400">
          {isTamil
            ? `பதிலளித்தவை: ${Object.keys(answers).length} / ${SAMPLE_QUESTIONS.length}`
            : `Answered ${Object.keys(answers).length} of ${SAMPLE_QUESTIONS.length}`}
        </span>

        {!submitted ? (
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            disabled={Object.keys(answers).length === 0}
            className="rounded-xl bg-[#8a00c2] px-6 py-3 text-xs font-bold text-white shadow-lg shadow-[#8a00c2]/30 hover:bg-[#7200a3] transition disabled:opacity-40"
          >
            {isTamil ? "விடைகளைச் சரிபார்க்க →" : "Check Answers →"}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setSubmitted(false);
            }}
            className="rounded-xl border border-white/15 bg-white/10 px-6 py-3 text-xs font-bold text-white hover:bg-white/20 transition"
          >
            {isTamil ? "மீண்டும் முயற்சிக்க" : "Retry Quiz"}
          </button>
        )}
      </div>
    </div>
  );
}
