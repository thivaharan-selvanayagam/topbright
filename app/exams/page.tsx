import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import type { Exam } from "@/lib/types";
import QuickPracticeQuiz from "@/components/QuickPracticeQuiz";
import { T } from "@/components/LocalizedText";
import { createPageMetadata, createBreadcrumbSchema, ORG_ID } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = createPageMetadata({
  title: "ICT Online Quizzes & Practice Exams",
  description:
    "Practice auto-marked ICT MCQ quizzes and timed online unit exams for Grades 6–13 at Top Bright Academy. Instant scoring and detailed answer feedback.",
  path: "/exams",
});

export default async function ExamsHubPage() {
  const allExams = (await db.exams.all().catch(() => [])) as Exam[];
  const publishedExams = allExams.filter((e) => e.published);

  const examsJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Quiz",
        "@id": "https://topbright.lk/exams#quiz",
        name: "Sri Lankan School ICT Online MCQ Quizzes & Practice Exams",
        description:
          "Auto-marked ICT MCQ quizzes and timed online unit exams for Grades 6–13, G.C.E. O/L, and G.C.E. A/L students in Sri Lanka.",
        url: "https://topbright.lk/exams",
        educationalLevel: ["Grades 6-9", "G.C.E. O/L", "G.C.E. A/L"],
        inLanguage: ["en", "ta"],
        isAccessibleForFree: true,
        provider: { "@id": ORG_ID },
      },
      createBreadcrumbSchema([{ name: "Quizzes & Exams", path: "/exams" }]),
    ],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(examsJsonLd) }}
      />
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#8a00c2]/20 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[500px] w-[500px] rounded-full bg-[#f0822b]/15 blur-[150px]" />

      {/* Header */}
      <section className="relative border-b border-white/10 pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/40 bg-[#8a00c2]/20 px-4 py-1.5 text-xs font-mono font-bold tracking-widest text-purple-200 uppercase">
            <span className="h-2 w-2 rounded-full bg-[#f0822b] animate-ping" />
            <T en="Quizzes & Assessments" ta="வினாடி வினா & பரீட்சைகள்" />
          </span>
          <h1 className="mt-5 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-tight">
            <T en="ICT Quizzes &" ta="ICT வினாடி வினா &" />{" "}
            <span className="bg-gradient-to-r from-[#8a00c2] via-purple-300 to-[#f0822b] bg-clip-text text-transparent">
              <T en="Online Exams" ta="இணையப் பரீட்சைகள்" />
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            <T
              en="Sharpen your G.C.E. O/L, A/L, and Junior ICT exam readiness with Top Bright Academy's auto-marked MCQ quizzes and timed unit assessments. Try the instant practice challenge below, or log in to the Student Portal to complete full graded exams and track your progress."
              ta="Top Bright Academy இன் தானியங்கி மதிப்பீட்டு MCQ வினாடி வினாக்கள் மற்றும் நேரக்கட்டுப்பாட்டுப் பரீட்சைகள் மூலம் உங்கள் O/L, A/L மற்றும் கனிஷ்ட ICT பரீட்சைத் தயார்படுத்தலை வலுப்படுத்துங்கள்."
            />
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10 space-y-16">
        {/* Interactive Instant Quiz */}
        <QuickPracticeQuiz />

        {/* Published Portal Exams Catalog */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                <T en="Published Portal Unit Exams" ta="வெளியிடப்பட்ட அலகுப் பரீட்சைகள்" />
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                <T
                  en="Timed MCQ assessments available inside the Student Portal with automatic score recording."
                  ta="மாணவர் இணையத்தளத்தில் தானியங்கிப் புள்ளிப் பதிவுடன் கிடைக்கும் நேரக்கட்டுப்பாட்டு MCQ பரீட்சைகள்."
                />
              </p>
            </div>
            <Link
              href="/login"
              className="rounded-xl bg-[#8a00c2] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#8a00c2]/25 hover:bg-[#7200a3] transition"
            >
              <T en="Student Portal Login →" ta="மாணவர் உள்நுழைவு →" />
            </Link>
          </div>

          {publishedExams.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {publishedExams.map((exam) => {
                const totalMarks = (exam.questions || []).reduce(
                  (sum, q) => sum + (q.marks || 1),
                  0
                );
                return (
                  <div
                    key={exam.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/90 p-6 shadow-xl transition hover:-translate-y-1 hover:border-[#8a00c2]/50"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="rounded-lg bg-[#8a00c2]/20 border border-[#8a00c2]/30 px-2.5 py-1 font-mono text-[10px] font-bold text-purple-300 uppercase">
                          {exam.grade}
                        </span>
                        <span className="font-mono text-xs text-[#f0822b] font-bold">
                          ⏱ {exam.durationMinutes} mins
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {exam.title}
                      </h3>
                      {exam.description && (
                        <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-2">
                          {exam.description.replace(
                            /Understanding about the input and output devices/gi,
                            "Understanding input and output devices"
                          )}
                        </p>
                      )}
                      <div className="mt-4 flex items-center gap-4 font-mono text-[11px] text-slate-400">
                        <span>{exam.questions?.length || 0} Questions</span>
                        <span>·</span>
                        <span>{totalMarks} Marks</span>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                      <Link
                        href={`/exam/${exam.id}`}
                        className="w-full text-center rounded-xl bg-white/10 border border-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-[#8a00c2] hover:border-[#8a00c2] transition"
                      >
                        Attempt Exam (Portal) →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-10 text-center text-sm text-slate-400">
              Published unit exams will appear here. Enroll or log in to access your batch assessments.
            </div>
          )}
        </div>

        {/* Cross-links to Notes & Downloads */}
        <div className="grid gap-5 sm:grid-cols-2">
          <Link
            href="/notes"
            className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 hover:border-[#8a00c2]/50 transition"
          >
            <span className="font-mono text-[11px] uppercase text-[#f0822b] font-bold">
              <T en="Revision Hub" ta="மீள்பார்வை மையம்" />
            </span>
            <h3 className="mt-1 font-display text-lg font-bold text-white">
              <T en="Read ICT Unit Notes & Study Sheets →" ta="ICT அலகுக் குறிப்புகள் & பயிற்சித் தாள்கள் →" />
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              <T
                en="Review key formulas, logic gates, SQL queries, and Python code before attempting exams."
                ta="பரீட்சைக்கு முன் முக்கிய சூத்திரங்கள், தர்க்க வாயில்கள், SQL மற்றும் நிரலாக்கக் குறிப்புகளைப் படியுங்கள்."
              />
            </p>
          </Link>

          <Link
            href="/downloads?category=Past+Papers"
            className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 hover:border-[#f0822b]/50 transition"
          >
            <span className="font-mono text-[11px] uppercase text-purple-300 font-bold">
              <T en="Study Vault" ta="கல்விக் களஞ்சியம்" />
            </span>
            <h3 className="mt-1 font-display text-lg font-bold text-white">
              <T en="Download G.C.E. O/L & A/L Past Papers →" ta="க.பொ.த. O/L & A/L கடந்தகால வினாத்தாள்கள் →" />
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              <T
                en="Access national past examination papers and textbooks in Tamil and English medium."
                ta="தமிழ் மற்றும் ஆங்கில மொழி மூலங்களில் தேசிய கடந்தகால வினாத்தாள்களையும் பாடநூல்களையும் பெறுங்கள்."
              />
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
