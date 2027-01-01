import type { Metadata } from "next";
import Link from "next/link";
import NotesHubClient from "@/components/NotesHubClient";
import { T } from "@/components/LocalizedText";
import { createPageMetadata, createBreadcrumbSchema, ORG_ID } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "ICT Unit Notes & Study Sheets (Grades 6–13)",
  description:
    "Read and print curated Sri Lankan school syllabus ICT unit revision notes and study sheets for Grades 6–13 at Top Bright Academy.",
  path: "/notes",
});

export default function NotesPage() {
  const notesJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        "@id": "https://topbright.lk/notes#resource",
        name: "ICT Unit Notes & Study Sheets (Grades 6–13)",
        description:
          "Concise, syllabus-aligned Sri Lankan NIE ICT revision notes and printable reference sheets for Grades 6–13, O/L, and A/L.",
        url: "https://topbright.lk/notes",
        educationalLevel: ["Grades 6-9", "G.C.E. O/L", "G.C.E. A/L"],
        learningResourceType: "Study Guide",
        inLanguage: ["en", "ta"],
        isAccessibleForFree: true,
        provider: { "@id": ORG_ID },
      },
      createBreadcrumbSchema([{ name: "Unit Notes", path: "/notes" }]),
    ],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(notesJsonLd) }}
      />
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#8a00c2]/20 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#f0822b]/15 blur-[150px]" />

      {/* Header */}
      <section className="relative border-b border-white/10 pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/40 bg-[#8a00c2]/20 px-4 py-1.5 text-xs font-mono font-bold tracking-widest text-purple-200 uppercase">
            <span className="h-2 w-2 rounded-full bg-[#f0822b] animate-ping" />
            <T en="Sri Lankan School Syllabus Notes" ta="இலங்கை பாடசாலை ICT பாடக் குறிப்புகள்" />
          </span>
          <h1 className="mt-5 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-tight">
            <T en="ICT Unit Notes &" ta="ICT அலகுக் குறிப்புகள் &" />{" "}
            <span className="bg-gradient-to-r from-[#8a00c2] via-purple-300 to-[#f0822b] bg-clip-text text-transparent">
              <T en="Study Sheets" ta="மீள்பார்வைத் தாள்கள்" />
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            <T
              en="Concise, syllabus-aligned ICT revision notes and printable reference sheets engineered for Sri Lankan Grades 6–13 students."
              ta="தரம் 6–13 மாணவர்களுக்கான பாடத்திட்டத்திற்கு ஏற்ப உருவாக்கப்பட்ட சுருக்கமான ICT மீள்பார்வைக் குறிப்புகள் மற்றும் அச்சிடக்கூடிய பயிற்சித் தாள்கள்."
            />
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10 space-y-12">
        <NotesHubClient />

        <div className="rounded-2xl border border-purple-500/30 bg-slate-900/80 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-white">
              <T en="Ready to test what you just revised?" ta="படித்தவற்றை இப்போதே சோதிக்கத் தயாரா?" />
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              <T
                en="Try our auto-marked ICT MCQ challenge or download official G.C.E. past papers."
                ta="எமது உடனடி MCQ சவாலை முயற்சிக்கவும் அல்லது அதிகாரப்பூர்வ கடந்தகால வினாத்தாள்களைப் பதிவிறக்கவும்."
              />
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/exams"
              className="rounded-xl bg-[#8a00c2] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#7200a3] transition"
            >
              <T en="Practice Quizzes →" ta="MCQ வினாடி வினா →" />
            </Link>
            <Link
              href="/downloads"
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
            >
              <T en="Study Vault Downloads" ta="கல்விக் களஞ்சியம்" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
