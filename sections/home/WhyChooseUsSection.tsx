import Link from "next/link";

const whyChooseUs = [
  {
    title: "University-Qualified Instruction",
    desc: "Taught directly by Lavanya, BICT (Hons) from the University of Jaffna and former Visiting Lecturer.",
    stat: "BICT",
    statLabel: "Hons Degree",
  },
  {
    title: "On-Demand Recorded Revisions",
    desc: "Live online classes are recorded in HD so enrolled students can revisit complex topics before term tests.",
    stat: "HD",
    statLabel: "Class Replays",
  },
  {
    title: "Instant Diagnostic Marks",
    desc: "Get immediate automated breakdowns for online MCQ practice tests to spot weak units early.",
    stat: "Live",
    statLabel: "Test Analytics",
  },
];

const onlineLearningEasy = [
  {
    step: "01",
    title: "Join From Any Device",
    desc: "Attend live classes smoothly on a smartphone, tablet, or laptop with one click — no complex setup required.",
  },
  {
    step: "02",
    title: "Zero Travel, Safe at Home",
    desc: "Save daily travel time and evening transport stress. Learn comfortably from home anywhere in Sri Lanka.",
  },
  {
    step: "03",
    title: "Clear Live Screen Coding",
    desc: "Watch Python code, SQL queries, and logic gates built step-by-step right in front of you — clearer than the back row of a hall.",
  },
  {
    step: "04",
    title: "Pause, Rewind & Replay",
    desc: "Missed a class or didn't catch a tricky binary step? Every lesson is recorded in HD and uploaded within 24 hours.",
  },
  {
    step: "05",
    title: "Instant Auto-Marked Quizzes",
    desc: "Practice unit MCQs online and receive your score and answer explanations the exact second you submit.",
  },
  {
    step: "06",
    title: "Direct WhatsApp Doubt Help",
    desc: "Never stay stuck on homework. Message Lavanya Teacher directly on WhatsApp whenever you need clarification.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#8a00c2]/10 bg-white py-24">
      {/* Abstract Background SVG Wave */}
      <svg
        className="absolute top-0 right-0 text-[#8a00c2]/5 w-[600px] h-auto -translate-y-20 translate-x-32 pointer-events-none"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="currentColor"
          d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.1,-46.1C90.4,-33.1,96.1,-16.5,95.5,-0.3C94.9,15.9,88.1,31.8,78.3,45.4C68.5,59,55.8,70.2,41.2,77.7C26.5,85.2,10,88.9,-5.3,86.5C-20.6,84,-34.7,75.3,-48.5,65.8C-62.3,56.3,-75.8,45.9,-83.4,32.3C-91,18.7,-92.7,1.8,-88.9,-13.7C-85.1,-29.2,-75.7,-43.3,-63.5,-52.8C-51.3,-62.3,-36.3,-67.2,-22.4,-72.6C-8.5,-78.1,4.3,-84,17.4,-82.5C30.5,-81,43.6,-72.2,44.7,-76.4Z"
          transform="translate(100 100)"
        />
      </svg>

      <div className="container-page relative z-20 space-y-20">
        {/* PART 1: WHY CHOOSE US */}
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#f0822b]">
              Why Choose Us · Top Bright Academy
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
              Built specifically for Sri Lankan ICT syllabus excellence.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              We don&apos;t just teach computer literacy. We prepare students for national examination standards with structured revision modules, real-time diagnostic testing, and active tutor guidance to ensure an &quot;A&quot; grade is always within reach.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg bg-[#8a00c2]/10 px-5 py-2.5 text-sm font-semibold text-[#8a00c2] transition hover:bg-[#8a00c2]/20"
              >
                Read teacher&apos;s profile
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <ul className="flex flex-col gap-5">
            {whyChooseUs.map((w, i) => (
              <li
                key={w.title}
                className={`group relative flex items-start gap-5 rounded-2xl border border-slate-100 bg-[#fdf8ff] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8a00c2]/30 hover:shadow-lg hover:shadow-[#8a00c2]/5 ${
                  i % 2 !== 0 ? "lg:ml-12" : ""
                }`}
              >
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-white shadow-sm border border-slate-100 group-hover:border-[#f0822b]/40 transition-colors">
                  <span className="font-display text-lg font-bold text-[#f0822b]">{w.stat}</span>
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900 transition-colors group-hover:text-[#8a00c2]">
                    {w.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{w.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* PART 2: WHY ONLINE LEARNING IS EASY */}
        <div className="rounded-3xl border border-[#8a00c2]/15 bg-gradient-to-br from-[#fdf8ff] via-white to-orange-50/40 p-8 sm:p-12 shadow-sm">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/20 bg-white px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#8a00c2]">
              <span className="h-2 w-2 rounded-full bg-[#f0822b]" />
              Simple &amp; Stress-Free
            </span>
            <h2 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">
              Why Online Learning Is{" "}
              <span className="text-[#f0822b]">Easy</span> With Top Bright Academy
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              New to online ICT classes? Everything is designed to feel effortless for both students and parents — from joining on a phone to revising recorded lessons anytime.
            </p>
          </div>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 list-none p-0">
            {onlineLearningEasy.map((item) => (
              <li
                key={item.step}
                className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8a00c2]/40 hover:shadow-md"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#8a00c2]/10 font-mono text-xs font-extrabold text-[#8a00c2] group-hover:bg-[#f0822b] group-hover:text-white transition-colors">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-10 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-center sm:text-left">
            <p className="text-sm font-medium text-slate-700">
              Still unsure? Try an introductory online class with zero obligation.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-end gap-3 w-full sm:w-auto">
              <Link
                href="/enroll?mode=Online"
                className="w-full sm:w-auto text-center rounded-xl bg-[#f0822b] px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-sm transition hover:bg-[#df7420]"
              >
                Join Online Batch →
              </Link>
              <Link
                href="/timetable"
                className="w-full sm:w-auto text-center rounded-xl border border-[#8a00c2]/30 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#8a00c2] transition hover:bg-[#8a00c2]/5"
              >
                View Online Schedule
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
