import type { Metadata } from "next";
import Link from "next/link";
import IctToolsSection from "@/sections/home/IctToolsSection";

export const metadata: Metadata = {
  title: "Free ICT Tools — Number System Converter & Logic Gate Simulator",
  description:
    "Free interactive ICT exam tools by Top Bright Academy. Convert Binary, Octal, Decimal, and Hexadecimal with step-by-step division working, and simulate Logic Gates with live truth tables.",
  alternates: {
    canonical: "/tools",
  },
};

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <section className="relative border-b border-white/10 pt-20 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/40 bg-[#8a00c2]/20 px-4 py-1.5 text-xs font-mono font-bold tracking-widest text-purple-200 uppercase">
            <span className="h-2 w-2 rounded-full bg-[#f0822b] animate-ping" />
            Free Interactive ICT Lab
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-tight">
            ICT Exam{" "}
            <span className="bg-gradient-to-r from-[#8a00c2] via-purple-300 to-[#f0822b] bg-clip-text text-transparent">
              Practice Tools
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            Built for Sri Lankan G.C.E. O/L and A/L ICT students by Top Bright Academy. Instantly convert between Binary, Octal, Decimal, and Hexadecimal with full division-by-2 steps, or test AND, OR, NOT, NAND, NOR, and XOR logic gates interactively.
          </p>
        </div>
      </section>

      <IctToolsSection standalone />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-2xl border border-purple-500/30 bg-slate-900/80 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-white">
              Want to master these topics for your 2027 exams?
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Review our unit notes, try the auto-marked MCQ quiz, or join a 2027 batch.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/notes"
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
            >
              Read Unit Notes
            </Link>
            <Link
              href="/enroll"
              className="rounded-xl bg-[#f0822b] px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-[#df7420] transition"
            >
              Enroll for 2027 →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
