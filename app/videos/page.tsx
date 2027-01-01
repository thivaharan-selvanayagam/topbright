import type { Metadata } from "next";
import { db } from "@/lib/db";
import VideoGrid from "@/components/VideoGrid";
import { T } from "@/components/LocalizedText";
import { createPageMetadata, createBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "ICT Video Lessons & Tutorials",
  description:
    "Watch on-demand ICT lesson video recordings and topic tutorials for Grades 6–13 students from Top Bright Academy's digital learning archive.",
  path: "/videos",
});

// Force Next.js to fetch fresh Redis videos on every visit
export const dynamic = "force-dynamic";
export const revalidate = 0;

const videoFaqs = [
  {
    q: "How soon are class recordings uploaded after live lectures?",
    qTa: "நேரலை வகுப்புகள் முடிந்த எவ்வளவு நேரத்தில் வீடியோ பதிவுகள் பதிவேற்றப்படும்?",
    a: "Live online session recordings are processed in 1080p high definition and made available in the student portal within 24 hours of class completion.",
    aTa: "நேரலை இணைய வகுப்புப் பதிவுகள் 1080p HD தரத்தில் செயலாக்கப்பட்டு 24 மணி நேரத்திற்குள் மாணவர் இணையத்தளத்தில் பதிவேற்றப்படும்.",
  },
  {
    q: "Can students re-watch video lessons unlimited times?",
    qTa: "மாணவர்கள் வீடியோ பாடங்களை எத்தனை முறை வேண்டுமானாலும் மீண்டும் பார்க்கலாமா?",
    a: "Yes, enrolled students have on-demand access to review past lecture recordings, topic tutorials, and practical walk-throughs throughout the academic year.",
    aTa: "ஆம், பதிவு செய்த மாணவர்கள் கல்வியாண்டு முழுவதும் கடந்தகால வகுப்புப் பதிவுகளையும் செய்முறை வழிகாட்டல்களையும் விரும்பியபோது மீண்டும் பார்க்கலாம்.",
  },
  {
    q: "Are video tutorials available for practical software tools?",
    qTa: "செய்முறை மென்பொருள் பயிற்சிகளுக்கான வீடியோ பாடங்கள் உள்ளனவா?",
    a: "Yes, we provide dedicated video walkthroughs for Pascal, Python programming, database SQL commands, spreadsheet formulas, and HTML web design practicals.",
    aTa: "ஆம், Pascal, Python நிரலாக்கம், SQL தரவுத்தளக் கட்டளைகள், விரிதாள் சூத்திரங்கள் மற்றும் HTML இணைய வடிவமைப்புச் செய்முறைகளுக்கான வீடியோ வழிகாட்டல்கள் உள்ளன.",
  },
];

export default async function VideosPage() {
  const videos = await db.videos.all();

  const videosJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: videoFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
      createBreadcrumbSchema([{ name: "Videos", path: "/videos" }]),
    ],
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
              <T
                en="Recommended YouTube Tutorials & Practical Guides"
                ta="பரிந்துரைக்கப்பட்ட YouTube பாடங்கள் & செய்முறை வழிகாட்டிகள்"
              />
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              <T
                en="Browse curated tutorials by grade level and subject topic."
                ta="தரம் மற்றும் பாட அலகு வாரியாகத் தேர்ந்தெடுக்கப்பட்ட வீடியோ பாடங்களைப் பார்வையிடுங்கள்."
              />
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f0822b]/30 bg-[#f0822b]/10 px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#f0822b] self-start sm:self-auto">
            <T en="Curated Recommended Tutorials" ta="பரிந்துரைக்கப்பட்ட பாடங்கள்" />
          </span>
        </div>

        <div className="mb-8 rounded-xl border border-white/10 bg-[#160221]/80 px-4 py-3 text-xs text-slate-300">
          <strong className="text-white">
            <T en="Note:" ta="குறிப்பு:" />
          </strong>{" "}
          <T
            en="This public library includes curated third-party YouTube tutorials selected to support your syllabus revision. Top Bright Academy's own live class recordings are shared privately with enrolled students via the Student Portal."
            ta="இந்தப் பொது நூலகம் உங்கள் பாடத்திட்ட மீள்பார்வைக்கு உதவத் தேர்ந்தெடுக்கப்பட்ட YouTube பாடங்களைக் கொண்டுள்ளது. Top Bright Academy இன் நேரலை வகுப்புப் பதிவுகள் பதிவு செய்த மாணவர்களுக்கு மாணவர் இணையத்தளம் ஊடாகப் பகிரப்படும்."
          />
        </div>
        <VideoGrid videos={videos as any} />

        {/* Video Study Tips List */}
        <div className="mt-12 rounded-xl border border-[#8a00c2]/30 bg-[#160221]/90 p-6 sm:p-8 backdrop-blur">
          <h3 className="font-display text-lg font-bold text-white mb-4">
            <T en="Recommended Video Learning Practice" ta="வீடியோ பாடங்களைப் பயனுள்ளதாகக் கற்கும் முறை" />
          </h3>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span>
                <strong>
                  <T en="Code alongside the instructor:" ta="ஆசிரியருடன் சேர்ந்து நிரல் எழுதுங்கள்:" />
                </strong>{" "}
                <T
                  en="Pause the video and write the Pascal, Python, or SQL code in your editor to build confidence."
                  ta="வீடியோவை நிறுத்தி Pascal, Python அல்லது SQL நிரல்களை உங்கள் கணினியில் எழுதி இயக்கிப் பழகுங்கள்."
                />
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span>
                <strong>
                  <T en="Take active notes:" ta="குறிப்புகள் எடுங்கள்:" />
                </strong>{" "}
                <T
                  en="Summarize algorithm steps and flowchart logic into your lecture notebook."
                  ta="நெறிமுறைப் படிகளையும் பாய்வுக்கோட்டுத் தர்க்கங்களையும் உங்கள் பாடக் குறிப்பேட்டில் எழுதி வையுங்கள்."
                />
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f0822b] mt-2 shrink-0" />
              <span>
                <strong>
                  <T en="Attempt online unit MCQs right after:" ta="உடனடியாக MCQ பயிற்சி செய்யுங்கள்:" />
                </strong>{" "}
                <T
                  en="Complete portal auto-marked quizzes immediately following video completion."
                  ta="வீடியோ பாடம் முடிந்த உடனேயே இணைய MCQ வினாடி வினாவை முயற்சித்துப் புரிதலை உறுதிப்படுத்துங்கள்."
                />
              </span>
            </li>
          </ul>
        </div>

        {/* Video Archive FAQs */}
        <div className="mt-12 max-w-4xl">
          <h3 className="font-display text-lg font-bold text-white mb-4">
            <T en="Video Archive FAQs" ta="வீடியோ பாடங்கள் குறித்த கேள்விகள்" />
          </h3>
          <div className="space-y-4">
            {videoFaqs.map((faq, idx) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-[#8a00c2]/30 bg-[#160221]/90 p-5 transition-all duration-300 hover:border-[#8a00c2]/60"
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