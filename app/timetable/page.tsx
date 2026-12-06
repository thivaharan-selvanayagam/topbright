import type { Metadata } from "next";
import settings from "@/data/settings.json";
import defaultTimetable from "@/data/timetable.json";
import { db } from "@/lib/db";
import type { TimetableEntry } from "@/lib/types";
import TimetableClient from "@/components/TimetableClient";
import { T } from "@/components/LocalizedText";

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
    qTa: "திட்டமிடப்பட்ட நேரலை வகுப்பை மாணவர் தவறவிட்டால் என்ன நடக்கும்?",
    a: "Every live online session is recorded in high definition and published to the student portal within 24 hours, so students can catch up anytime without falling behind.",
    aTa: "ஒவ்வொரு நேரலை இணைய வகுப்பும் உயர்தர (HD) வீடியோவாகப் பதிவு செய்யப்பட்டு 24 மணி நேரத்திற்குள் மாணவர் இணையத்தளத்தில் பதிவேற்றப்படும். இதனால் மாணவர்கள் எப்போது வேண்டுமானாலும் பார்த்துக்கொள்ளலாம்.",
  },
  {
    q: "Can a student switch between physical and online sessions?",
    qTa: "நேரடி வகுப்பு மற்றும் இணைய வகுப்புக்கு இடையில் மாற முடியுமா?",
    a: "Yes. Students enrolled in physical classes who cannot travel due to weather or transport can join the simultaneous live online stream upon notifying the admissions desk.",
    aTa: "ஆம். வானிலை அல்லது போக்குவரத்துக் காரணமாக நேரடி வகுப்பிற்கு வர முடியாத மாணவர்கள் முன்கூட்டியே அறிவித்து அதே நேரலை இணைய வகுப்பில் கலந்துகொள்ளலாம்.",
  },
  {
    q: "How are one-to-one individual coaching times scheduled?",
    qTa: "தனிப்பட்ட (One-to-One) வகுப்பு நேரங்கள் எவ்வாறு திட்டமிடப்படுகின்றன?",
    a: "One-to-one sessions are customized around the student's personal school and exam timetable. You can reserve custom time slots by contacting us directly on WhatsApp.",
    aTa: "மாணவரின் பாடசாலை மற்றும் பரீட்சை நேர அட்டவணைக்கு ஏற்ப தனிப்பட்ட வகுப்பு நேரங்கள் ஒழுங்கமைக்கப்படும். WhatsApp மூலம் நேரடியாகத் தொடர்பு கொண்டு நேரத்தைப் பதிவு செய்யலாம்.",
  },
];

export default async function TimetablePage() {
  const storedTimetable: TimetableEntry[] = (await db.timetable.all().catch(() => [])) || [];

  // Ensure every grade (6–13) has schedule entries even if Redis still holds an older snapshot
  const existingGrades = new Set(storedTimetable.map((t) => t.grade));
  const missingGradeEntries = (defaultTimetable as TimetableEntry[]).filter(
    (entry) => !existingGrades.has(entry.grade)
  );

  // Protect student privacy on the public timetable: never expose personal student names
  const timetable: TimetableEntry[] = [...storedTimetable, ...missingGradeEntries].map((entry) => {
    if (entry.mode === "One-to-One") {
      return {
        ...entry,
        topic: "Individual One-to-One ICT Coaching (Private Slot)",
      };
    }
    if (/abish?alini/i.test(entry.topic)) {
      return {
        ...entry,
        topic: "Individual ICT Coaching (Private Slot)",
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
            <T en="Class Schedule" ta="வகுப்பு நேர அட்டவணை" />
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
            <T en="ICT Class Timetable" ta="ICT வகுப்பு நேர அட்டவணை" />
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            <T
              en="Explore the complete weekly ICT class schedule for Top Bright Academy across Grades 6 through 13 for both physical Batticaloa batches and live online sessions islandwide."
              ta="தரம் 6 முதல் 13 வரை Top Bright Academy இன் மட்டக்களப்பு நேரடி வகுப்புகள் மற்றும் நாடு தழுவிய நேரலை இணைய வகுப்புகளின் வாராந்திர நேர அட்டவணையைப் பார்வையிடுங்கள்."
            />
          </p>
        </div>
      </section>

      {/* Timetable List */}
      <section className="container-page relative z-10 py-14">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-8">
          <T en="Weekly Lecture & Practical Schedule" ta="வாராந்திர வகுப்பு & செய்முறை அட்டவணை" />
        </h2>

        <TimetableClient entries={timetable} />

        {/* Info Box */}
        <div className="mt-10 rounded-lg border border-[#8a00c2]/30 bg-[#160221] p-6 text-sm text-slate-300 backdrop-blur">
          <T
            en="Want a one-to-one session outside these times? Message"
            ta="இந்த நேரங்களுக்கு வெளியே தனிப்பட்ட (One-to-One) வகுப்பு வேண்டுமா? நேரம் ஒழுங்கமைக்க WhatsApp இல் தொடர்பு கொள்ளவும்:"
          />{" "}
          <a
            href={`https://wa.me/${settings.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#f0822b] transition-colors hover:underline"
          >
            {settings.phone}
          </a>{" "}
          <T en="on WhatsApp to arrange a time." ta="" />
        </div>

        {/* Timetable Guidelines List */}
        <div className="mt-12 rounded-xl border border-[#8a00c2]/30 bg-[#160221]/90 p-6 sm:p-8 backdrop-blur">
          <h3 className="font-display text-lg font-bold text-white mb-4">
            <T
              en="Class Attendance & Participation Guidelines"
              ta="வகுப்பு வரவு & பங்கேற்பு வழிகாட்டல்கள்"
            />
          </h3>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span>
                <strong>
                  <T en="Join 5 minutes prior:" ta="5 நிமிடங்களுக்கு முன் இணையவும்:" />
                </strong>{" "}
                <T
                  en="Online students should log in before the stream begins to test audio and connectivity."
                  ta="இணைய வகுப்பு மாணவர்கள் ஒலி மற்றும் இணைய இணைப்பைச் சரிபார்க்க வகுப்பு தொடங்குவதற்கு முன் உள்நுழைய வேண்டும்."
                />
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span>
                <strong>
                  <T en="Keep lesson tutes ready:" ta="பாடக் குறிப்புகளைத் தயாராக வைக்கவும்:" />
                </strong>{" "}
                <T
                  en="Download the relevant unit PDF notes from the Study Vault before attending class."
                  ta="வகுப்பில் கலந்துகொள்வதற்கு முன் கல்விக் களஞ்சியத்திலிருந்து (Study Vault) உரிய அலகு PDF குறிப்புகளைப் பதிவிறக்கி வைக்கவும்."
                />
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span>
                <strong>
                  <T en="Physical batch seating:" ta="நேரடி வகுப்பு இருக்கை ஒதுக்கீடு:" />
                </strong>{" "}
                <T
                  en="Physical classroom slots in Kallady, Batticaloa are allocated on confirmed registration."
                  ta="மட்டக்களப்பு கல்லடி நேரடி வகுப்பறை இடங்கள் உறுதிப்படுத்தப்பட்ட பதிவின் அடிப்படையில் ஒதுக்கப்படும்."
                />
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span>
                <strong>
                  <T en="Recorded lecture catch-up:" ta="பதிவு செய்யப்பட்ட பாட மீள்பார்வை:" />
                </strong>{" "}
                <T
                  en="In case of absence, replay recordings within 48 hours to prepare for weekly tests."
                  ta="வகுப்பிற்கு வர முடியாத சந்தர்ப்பங்களில் வாராந்திரப் பரீட்சைக்குத் தயாராக 48 மணி நேரத்திற்குள் வீடியோ பதிவைப் பார்க்கவும்."
                />
              </span>
            </li>
          </ul>
        </div>

        {/* Timetable FAQs */}
        <div className="mt-12">
          <h3 className="font-display text-lg font-bold text-white mb-4">
            <T en="Schedule & Attendance FAQs" ta="நேர அட்டவணை & வரவு தொடர்பான கேள்விகள்" />
          </h3>
          <div className="space-y-4">
            {timetableFaqs.map((faq, idx) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-[#8a00c2]/30 bg-[#160221]/90 p-5 transition-all duration-300 hover:border-[#8a00c2]/60"
                open={idx === 0}
              >
                <summary className="flex cursor-pointer items-center justify-between font-display text-sm sm:text-base font-bold text-white group-hover:text-[#f0822b]">
                  <span>
                    <T en={faq.q} ta={faq.qTa} />
                  </span>
                  <span className="ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-xs text-[#f0822b] transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300">
                  <T en={faq.a} ta={faq.aTa} />
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}