import type { Metadata } from "next";
import { db } from "@/lib/db";
import VideoGrid from "@/components/VideoGrid";
import { T } from "@/components/LocalizedText";

export const metadata: Metadata = {
  title: "ICT Video Lessons & Tutorials",
  description:
    "Watch on-demand ICT lesson video recordings and topic tutorials for Grades 6–13 students from Top Bright Academy's digital learning archive.",
  alternates: {
    canonical: "/videos",
  },
};

// Force Next.js to fetch fresh Redis videos on every visit
export const dynamic = "force-dynamic";
export const revalidate = 0;

const videoFaqs = [
  {
    q: "How soon are class recordings uploaded after live lectures?",
    a: "Live online session recordings are processed in 1080p high definition and made available in the student portal within 24 hours of class completion.",
  },
  {
    q: "Can students re-watch video lessons unlimited times?",
    a: "Yes, enrolled students have unlimited 24/7 access to review past lecture recordings, topic tutorials, and practical walk-throughs throughout the academic year.",
  },
  {
    q: "Are video tutorials available for practical software tools?",
    a: "Yes, we provide dedicated video walkthroughs for Python programming, database SQL commands, spreadsheet formulas, and HTML web design practicals.",
  },
];

export default async function VideosPage() {
  const videos = await db.videos.all();

  const videosJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: videoFaqs.map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videosJsonLd) }}
      />
      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-[#8a00c2]/30 bg-[#0d0114]">
        <div className="absolute -left-20 -top-20 h-80 w-80 animate-pulse rounded-full bg-[#8a00c2]/25 blur-[120px]" />
        <div className="container-page relative z-10 py-16">
          <p className="font-mono text-sm font-medium text-[#f0822b]">
            <T en="Curated ICT Video Library" ta="தேர்ந்தெடுக்கப்பட்ட ICT வீடியோ நூலகம்" />
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
            <T en="Curated Recommended ICT Tutorials" ta="பரிந்துரைக்கப்பட்ட ICT வீடியோ பாடங்கள்" />
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            <T
              en="Explore hand-picked ICT video tutorials recommended by Top Bright Academy for Grades 6 through 13 revision. Enrolled students can also access our private live class recordings inside the Student Portal."
              ta="தரம் 6–13 மீள்பார்வைக்காக Top Bright Academy பரிந்துரைக்கும் ICT வீடியோ பாடங்கள். பதிவு செய்த மாணவர்கள் எமது நேரலை வகுப்புப் பதிவுகளை மாணவர் இணையத்தளத்தில் காணலாம்."
            />
          </p>
        </div>
      </section>

      {/* Video Grid Section */}
      <section className="container-page relative z-10 py-14">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Recommended YouTube Tutorials &amp; Practical Guides
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Browse curated tutorials by grade level and subject topic.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f0822b]/30 bg-[#f0822b]/10 px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#f0822b] self-start sm:self-auto">
            Curated Recommended Tutorials
          </span>
        </div>

        <div className="mb-8 rounded-xl border border-white/10 bg-[#160221]/80 px-4 py-3 text-xs text-slate-300">
          <strong className="text-white">Note:</strong> This public library includes curated third-party YouTube tutorials selected to support your syllabus revision. Top Bright Academy&apos;s own live class recordings are shared privately with enrolled students via the Student Portal.
        </div>
        <VideoGrid videos={videos as any} />

        {/* Video Study Tips List */}
        <div className="mt-12 rounded-xl border border-[#8a00c2]/30 bg-[#160221]/90 p-6 sm:p-8 backdrop-blur">
          <h3 className="font-display text-lg font-bold text-white mb-4">
            Recommended Video Learning Practice
          </h3>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span><strong>Code alongside the instructor:</strong> Pause the video and write the Python or SQL code in your editor to build muscle memory.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span><strong>Take active notes:</strong> Summarize algorithm steps and flowchart logic into your lecture notebook.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span><strong>Attempt online unit MCQs right after:</strong> Complete portal auto-marked quizzes immediately following video completion.</span>
            </li>
          </ul>
        </div>

        {/* Video Archive FAQs */}
        <div className="mt-12 max-w-4xl">
          <h3 className="font-display text-lg font-bold text-white mb-4">
            Video Archive FAQs
          </h3>
          <div className="space-y-4">
            {videoFaqs.map((faq, idx) => (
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