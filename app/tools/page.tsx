import type { Metadata } from "next";
import Link from "next/link";
import IctToolsSection from "@/sections/home/IctToolsSection";

export const metadata: Metadata = {
  title: "Free ICT Tools & Games (Grades 6–13) — Top Bright Academy",
  description:
    "Interactive Sri Lankan school ICT tools and games by Top Bright Academy. Junior ICT (Grades 6–9): Device Sorter, Binary Lightbulbs, Flowcharts, Cyber Safety. O/L & A/L: Number System Converter & Logic Gates.",
  alternates: {
    canonical: "/tools",
  },
};

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-0 h-[460px] w-[460px] rounded-full bg-[#8a00c2]/20 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[460px] w-[460px] rounded-full bg-[#f0822b]/15 blur-[150px]" />

      {/* Header */}
      <section className="relative border-b border-white/10 pt-16 sm:pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/40 bg-[#8a00c2]/20 px-4 py-1.5 text-xs font-mono font-bold tracking-widest text-purple-200 uppercase">
            <span className="h-2 w-2 rounded-full bg-[#f0822b] animate-ping" />
            Free Interactive ICT Lab · Grades 6–13
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-tight">
            ICT Practice{" "}
            <span className="bg-gradient-to-r from-[#8a00c2] via-purple-300 to-[#f0822b] bg-clip-text text-transparent">
              Tools &amp; Games
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            Organized grade-wise for Sri Lankan school ICT students by Top Bright Academy. Practice Hardware Sorting, Binary Lightbulbs, Flowcharts, and Cyber Safety for Grades 6–9, or use the Number System Converter and Logic Gate Simulator for G.C.E. O/L &amp; A/L exams.
          </p>
        </div>
      </section>

      {/* Main Interactive Grade-Wise Tools Lab */}
      <IctToolsSection standalone />

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-2xl border border-purple-500/30 bg-slate-900/80 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-white">
              Want structured guidance for your 2027 ICT exams?
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Read our syllabus unit notes, test yourself on MCQ quizzes, or join a 2027 batch.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-end gap-3 w-full sm:w-auto">
            <Link
              href="/notes"
              className="w-full sm:w-auto text-center rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
            >
              Read Unit Notes
            </Link>
            <Link
              href="/exams"
              className="w-full sm:w-auto text-center rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
            >
              Try MCQ Quizzes
            </Link>
            <Link
              href="/enroll"
              className="w-full sm:w-auto text-center rounded-xl bg-[#f0822b] px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-[#df7420] transition"
            >
              Enroll for 2027 →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
