import type { Metadata } from "next";
import Link from "next/link";
import NotesHubClient from "@/components/NotesHubClient";

export const metadata: Metadata = {
  title: "ICT Unit Notes & Python Reference Sheets",
  description:
    "Read and print curated ICT unit revision notes, Python programming cheat sheets, SQL query guides, and networking summaries for Grades 6–13 at Top Bright Academy.",
  alternates: {
    canonical: "/notes",
  },
};

export default function NotesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#8a00c2]/20 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#f0822b]/15 blur-[150px]" />

      {/* Header */}
      <section className="relative border-b border-white/10 pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/40 bg-[#8a00c2]/20 px-4 py-1.5 text-xs font-mono font-bold tracking-widest text-purple-200 uppercase">
            <span className="h-2 w-2 rounded-full bg-[#f0822b] animate-ping" />
            Study Notes &amp; Code Sheets
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-tight">
            ICT Unit Notes &amp;{" "}
            <span className="bg-gradient-to-r from-[#8a00c2] via-purple-300 to-[#f0822b] bg-clip-text text-transparent">
              Python Sheets
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            Concise, syllabus-aligned ICT revision notes and printable reference sheets engineered for Sri Lankan Grades 6–13 students. Review Number Systems, Logic Gates, Python programming syntax, SQL databases, and OSI networking, or open printable study sheets for offline revision.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10 space-y-12">
        <NotesHubClient />

        <div className="rounded-2xl border border-purple-500/30 bg-slate-900/80 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-white">
              Ready to test what you just revised?
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Try our auto-marked ICT MCQ challenge or download official G.C.E. past papers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/exams"
              className="rounded-xl bg-[#8a00c2] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#7200a3] transition"
            >
              Practice Quizzes →
            </Link>
            <Link
              href="/downloads"
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
            >
              Study Vault Downloads
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
