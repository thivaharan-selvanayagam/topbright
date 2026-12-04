import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import defaultDownloads from "@/data/downloads.json";
import { db } from "@/lib/db";
import DownloadsList from "@/components/DownloadsList";
import type { DownloadItem } from "@/lib/types";
import { T } from "@/components/LocalizedText";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "ICT Study Vault & Past Papers",
  description:
    "Download free G.C.E. O/L and A/L ICT past papers, model exam papers, unit notes, and school syllabus textbooks from Top Bright Academy's Study Vault.",
  alternates: {
    canonical: "/downloads",
  },
};

const downloadsFaqs = [
  {
    q: "Are the study materials and past papers in the Study Vault free?",
    qTa: "கல்விக் களஞ்சியத்தில் உள்ள பாடக் குறிப்புகளும் கடந்தகால வினாத்தாள்களும் இலவசமா?",
    a: "Yes, all past examination papers, provincial model papers, and syllabus guide PDFs in the public Study Vault are free for all students to download.",
    aTa: "ஆம், பொதுக் கல்விக் களஞ்சியத்தில் உள்ள அனைத்து கடந்தகால வினாத்தாள்கள், மாகாண மாதிரி வினாத்தாள்கள் மற்றும் பாடத்திட்ட PDF கோப்புகள் மாணவர்களுக்கு முற்றிலும் இலவசம்.",
  },
  {
    q: "Which mediums and grades are supported for downloads?",
    qTa: "எந்த மொழி மூலங்கள் மற்றும் தரங்களுக்கான வளங்கள் இங்கு உள்ளன?",
    a: "Our downloads archive includes resources in both Tamil and English medium, structured across Grades 6 through 13 according to the Sri Lankan NIE curriculum.",
    aTa: "இலங்கை NIE பாடத்திட்டத்திற்கு ஏற்ப தரம் 6 முதல் 13 வரை தமிழ் மற்றும் ஆங்கில மொழி மூலங்களுக்கான வளங்கள் இங்கு ஒழுங்கமைக்கப்பட்டுள்ளன.",
  },
  {
    q: "How can enrolled students access private unit exam papers?",
    qTa: "பதிவு செய்த மாணவர்கள் தனிப்பட்ட அலகுப் பரீட்சை வினாத்தாள்களை எவ்வாறு பெறுவது?",
    a: "Enrolled academy students receive private login credentials to the Top Bright Academy student portal, where confidential unit-by-unit assessment papers and auto-marked exams are published.",
    aTa: "பதிவு செய்த மாணவர்களுக்கு Top Bright Academy மாணவர் இணையத்தளத்திற்கான தனிப்பட்ட உள்நுழைவு வழங்கப்படும். அங்கு அலகுப் பரீட்சைகளும் தானியங்கி MCQ பரீட்சைகளும் கிடைக்கும்.",
  },
];

export default async function DownloadsPage() {
  // Fetch files dynamically from database storage (Redis in production, local JSON in dev)
  const storedDownloads = (await db.downloads.all().catch(() => [])) as DownloadItem[];
  const bundledDownloads = defaultDownloads as DownloadItem[];

  // Merge curated Unit Notes, Python Sheets, and 2023 A/L placeholder if Redis still has an older snapshot
  const existingIds = new Set(storedDownloads.map((d) => d.id));
  const hasReal2023AL = storedDownloads.some(
    (d) =>
      d.category === "Past Papers" &&
      /2023/i.test(d.title) &&
      /a\/l/i.test(d.title) &&
      !d.comingSoon &&
      Boolean(d.fileUrl)
  );

  const curatedAdditions = bundledDownloads.filter((item) => {
    if (existingIds.has(item.id)) return false;
    if (item.id === "al-2023-pending") return !hasReal2023AL;
    return (
      item.category === "Python & Practical Sheets" ||
      (item.category === "Unit Notes" && !/^test(\s*\d*)?$/i.test(item.title.trim()))
    );
  });

  // Insert 2023 A/L cleanly right after 2024 A/L if added
  const mergedDownloads: DownloadItem[] = [...storedDownloads];
  for (const add of curatedAdditions) {
    if (add.id === "al-2023-pending") {
      const idx2024 = mergedDownloads.findIndex(
        (d) => d.category === "Past Papers" && /2024/i.test(d.title) && /a\/l/i.test(d.title)
      );
      if (idx2024 !== -1) {
        mergedDownloads.splice(idx2024 + 1, 0, add);
      } else {
        mergedDownloads.push(add);
      }
    } else {
      mergedDownloads.unshift(add);
    }
  }

  // Filter out internal student-only Unit Exams and leftover test placeholders
  const publicItems = mergedDownloads.filter(
    (item) =>
      item.category !== "Unit Exams" &&
      !/^test(\s*\d*)?$/i.test(item.title.trim())
  );

  const downloadsJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: downloadsFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white select-none relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(downloadsJsonLd) }}
      />
      {/* Background Ambient Glows */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#8a00c2]/20 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[500px] w-[500px] rounded-full bg-[#f0822b]/15 blur-[150px]" />

      {/* Header Banner */}
      <section className="relative border-b border-white/10 pt-20 pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-500/40 bg-[#8a00c2]/20 px-4 py-1.5 text-xs font-mono font-bold tracking-widest text-purple-200 uppercase shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#f0822b] animate-ping" />
            <T en="Resource Library" ta="கல்வி வள நூலகம்" />
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-tight">
            <T en="Study Vault &" ta="கல்விக் களஞ்சியம் &" /> <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#8a00c2] via-purple-300 to-[#f0822b] bg-clip-text text-transparent">
              <T en="Downloads." ta="பதிவிறக்கங்கள்." />
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            <T
              en="Welcome to Top Bright Academy's Study Vault, a free digital resource library for school students and ICT candidates. Download official G.C.E. O/L and A/L past papers, provincial model papers, school term tests, and unit revision notes in Tamil and English medium."
              ta="Top Bright Academy இன் இலவசக் கல்விக் களஞ்சியத்திற்கு வரவேற்கிறோம். தமிழ் மற்றும் ஆங்கில மொழி மூலங்களில் க.பொ.த. O/L மற்றும் A/L கடந்தகால வினாத்தாள்கள், மாகாண மாதிரி வினாத்தாள்கள், தவணைப் பரீட்சைத் தாள்கள் மற்றும் அலகுக் குறிப்புகளைப் பதிவிறக்கம் செய்யுங்கள்."
            />
          </p>
        </div>
      </section>

      {/* Downloads List Component */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              <T
                en="Available Study Materials & Past Papers"
                ta="கிடைக்கும் கல்வி வளங்கள் & கடந்தகால வினாத்தாள்கள்"
              />
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              <T
                en="Filter by category, grade level, or search directly to download syllabus PDFs, practical sheets, and unit notes."
                ta="பிரிவு, தரம் அல்லது தேடல் மூலம் பாடத்திட்ட PDFகள், செய்முறைத் தாள்கள் மற்றும் அலகுக் குறிப்புகளைப் பதிவிறக்குங்கள்."
              />
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/notes"
              className="rounded-xl border border-[#8a00c2]/40 bg-[#8a00c2]/15 px-4 py-2 text-xs font-bold text-purple-200 transition hover:bg-[#8a00c2] hover:text-white"
            >
              <T en="Interactive Unit Notes →" ta="அலகுக் குறிப்புகள் →" />
            </Link>
            <Link
              href="/exams"
              className="rounded-xl border border-[#f0822b]/40 bg-[#f0822b]/15 px-4 py-2 text-xs font-bold text-[#f0822b] transition hover:bg-[#f0822b] hover:text-slate-950"
            >
              <T en="Practice MCQ Quizzes →" ta="MCQ வினாடி வினா →" />
            </Link>
          </div>
        </div>
        <Suspense
          fallback={
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-8 text-center font-mono text-xs text-slate-400">
              <T en="Loading Study Vault..." ta="கல்விக் களஞ்சியம் ஏற்றப்படுகிறது..." />
            </div>
          }
        >
          <DownloadsList items={publicItems} />
        </Suspense>

        {/* Study Vault Instructions List */}
        <div className="mt-12 rounded-xl border border-white/10 bg-slate-900/60 p-6 sm:p-8 backdrop-blur">
          <h3 className="font-display text-lg font-bold text-white mb-4">
            <T
              en="How To Effectively Use Study Vault Materials"
              ta="கல்விக் களஞ்சிய வளங்களைப் பயனுள்ளதாகப் பயன்படுத்தும் முறை"
            />
          </h3>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span>
                <strong>
                  <T en="Attempt under timed conditions:" ta="நேரக் கட்டுப்பாட்டுடன் முயற்சிக்கவும்:" />
                </strong>{" "}
                <T
                  en="Solve G.C.E. past papers with an active timer matching official exam time limits."
                  ta="அதிகாரப்பூர்வ பரீட்சை நேரத்திற்கு ஏற்ப நேரக் கடிகாரத்தைப் பயன்படுத்திக் கடந்தகால வினாத்தாள்களைச் செய்யுங்கள்."
                />
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span>
                <strong>
                  <T en="Review marking schemes carefully:" ta="புள்ளி வழங்கும் திட்டங்களைச் சரிபார்க்கவும்:" />
                </strong>{" "}
                <T
                  en="Cross-check your structured essay responses with published national answer schemes."
                  ta="உங்கள் கட்டமைப்பு மற்றும் கட்டுரை விடைகளைத் தேசியப் புள்ளி வழங்கும் திட்டங்களுடன் ஒப்பிட்டுப் பாருங்கள்."
                />
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span>
                <strong>
                  <T en="Practice code implementations:" ta="நிரலாக்கத்தைக் கணினியில் இயக்கிப் பழகுங்கள்:" />
                </strong>{" "}
                <T
                  en="Run Pascal, Python, HTML, and SQL examples on your computer rather than purely memorizing syntax."
                  ta="மனப்பாடம் செய்வதை விட Pascal, Python, HTML மற்றும் SQL உதாரணங்களைக் கணினியில் இயக்கிப் பயிற்சி செய்யுங்கள்."
                />
              </span>
            </li>
          </ul>
        </div>

        {/* Downloads FAQs */}
        <div className="mt-12 max-w-4xl">
          <h3 className="font-display text-lg font-bold text-white mb-4">
            <T en="Study Vault FAQs" ta="கல்விக் களஞ்சியம் குறித்த கேள்விகள்" />
          </h3>
          <div className="space-y-4">
            {downloadsFaqs.map((faq, idx) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-white/10 bg-slate-900/80 p-5 transition-all duration-300 hover:border-purple-500/40"
                open={idx === 0}
              >
                <summary className="flex cursor-pointer items-center justify-between font-display text-sm sm:text-base font-bold text-white group-hover:text-[#f0822b]">
                  <span><T en={faq.q} ta={faq.qTa} /></span>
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