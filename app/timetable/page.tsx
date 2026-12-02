import type { Metadata } from "next";
import settings from "@/data/settings.json";
import defaultTimetable from "@/data/timetable.json";
import { db } from "@/lib/db";
import type { TimetableEntry } from "@/lib/types";
import TimetableClient from "@/components/TimetableClient";

export const metadata: Metadata = {
  title: "ICT Class Timetable & Schedule (Grades 6–13)",
  description:
    "Check the latest ICT class timetable for Grades 6–13 at Top Bright Academy. Browse physical Batticaloa and online weekly session schedules.",
  alternates: {
    canonical: "/timetable",
  },
};
// Force Next.js to fetch fresh Redis data on every page visit
export const dynamic = "force-dynamic";
export const revalidate = 0;

const timetableFaqs = [
  {
    q: "What happens if a student misses a scheduled live class?",
    a: "Every live online session is recorded in high definition and published to the student portal within 24 hours, so students can catch up anytime without falling behind.",
  },
  {
    q: "Can a student switch between physical and online sessions?",
    a: "Yes. Students enrolled in physical classes who cannot travel due to weather or transport can join the simultaneous live online stream upon notifying the admissions desk.",
  },
  {
    q: "How are one-to-one individual coaching times scheduled?",
    a: "One-to-one sessions are customized around the student's personal school and exam timetable. You can reserve custom time slots by contacting us directly on WhatsApp.",
  },
];

export default async function TimetablePage() {
  const storedTimetable: TimetableEntry[] = (await db.timetable.all().catch(() => [])) || [];

  // Ensure every grade (6–13) has schedule entries even if Redis still holds an older snapshot
  const existingGrades = new Set(storedTimetable.map((t) => t.grade));
  const missingGradeEntries = (defaultTimetable as TimetableEntry[]).filter(
    (entry) => !existingGrades.has(entry.grade)
  );

  // Protect student privacy on the public timetable: strip personal student names from One-to-One slots
  const timetable: TimetableEntry[] = [...storedTimetable, ...missingGradeEntries].map((entry) => {
    if (entry.mode === "One-to-One") {
      const cleaned = entry.topic.replace(/\s*\([^)]*\)\s*/g, "").trim();
      return {
        ...entry,
        topic: cleaned ? `${cleaned} (Private Slot)` : "Individual One-to-One Coaching",
      };
    }
    return entry;
  });

  const timetableJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: timetableFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#0d0114] select-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(timetableJsonLd) }}
      />
      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-[#8a00c2]/30 bg-[#0d0114]">
        <div className="absolute -left-20 -top-20 h-80 w-80 animate-pulse rounded-full bg-[#8a00c2]/25 blur-[120px]" />
        <div className="container-page relative z-10 py-16">
          <p className="font-mono text-sm font-medium text-[#f0822b]">
            Class Schedule
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
            ICT Class Timetable
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            Explore the complete weekly ICT class schedule for Top Bright Academy across Grades 6 through 13. Our structured timetable accommodates both physical classroom batches held in Batticaloa and live interactive online sessions for students islandwide. Review session timings, subject modules, and study modes below, or contact us directly on WhatsApp to confirm availability and reserve your individual student slot.
          </p>
        </div>
      </section>

      {/* Timetable List */}
      <section className="container-page relative z-10 py-14">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-8">
          Weekly Lecture &amp; Practical Schedule
        </h2>

        <TimetableClient entries={timetable} />

        {/* Info Box */}
        <div className="mt-10 rounded-lg border border-[#8a00c2]/30 bg-[#160221] p-6 text-sm text-slate-300 backdrop-blur">
          Want a one-to-one session outside these times? Message{" "}
          <a
            href={`https://wa.me/${settings.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#f0822b] transition-colors hover:underline"
          >
            {settings.phone}
          </a>{" "}
          on WhatsApp to arrange a time.
        </div>

        {/* Timetable Guidelines List */}
        <div className="mt-12 rounded-xl border border-[#8a00c2]/30 bg-[#160221]/90 p-6 sm:p-8 backdrop-blur">
          <h3 className="font-display text-lg font-bold text-white mb-4">
            Class Attendance &amp; Participation Guidelines
          </h3>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span><strong>Join 5 minutes prior:</strong> Online students should log in before the stream begins to test audio and connectivity.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span><strong>Keep lesson tutes ready:</strong> Download the relevant unit PDF notes from the Study Vault before attending class.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span><strong>Physical batch seating:</strong> Physical classroom slots in Kallady, Batticaloa are allocated on confirmed registration.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span><strong>Recorded lecture catch-up:</strong> In case of absence, replay recordings within 48 hours to prepare for weekly tests.</span>
            </li>
          </ul>
        </div>

        {/* Timetable FAQs */}
        <div className="mt-12">
          <h3 className="font-display text-lg font-bold text-white mb-4">
            Schedule &amp; Attendance FAQs
          </h3>
          <div className="space-y-4">
            {timetableFaqs.map((faq, idx) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-[#8a00c2]/30 bg-[#160221]/90 p-5 transition-all duration-300 hover:border-[#8a00c2]/60"
                open={idx === 0}
              >
                <summary className="flex cursor-pointer items-center justify-between font-display text-sm sm:text-base font-bold text-white group-hover:text-[#f0822b]">
                  <span>{faq.q}</span>
                  <span className="ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-xs text-[#f0822b] transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}