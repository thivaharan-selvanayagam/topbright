import type { Metadata } from "next";
import Link from "next/link";
import IctToolsSection from "@/sections/home/IctToolsSection";
import { T } from "@/components/LocalizedText";
import { createPageMetadata, createBreadcrumbSchema, ORG_ID } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Free ICT Tools & Games (Grades 6–13)",
  description:
    "Interactive Sri Lankan school ICT tools and games by Top Bright Academy. Grades 6–9: Device Sorter, Binary Lightbulbs, Cyber Safety. Grades 8–11: Flowchart Matcher. O/L & A/L: Number System Converter, Logic Gates, SQL Lab & IPv4 Subnet Calculator.",
  path: "/tools",
});

export default function ToolsPage() {
  const toolsJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": "https://topbright.lk/tools#app",
        name: "Top Bright Academy Interactive ICT Lab (Grades 6–13)",
        description:
          "Free interactive ICT practice tools and games for Sri Lankan school students: Hardware Device Sorter, Binary Lightbulbs, Cyber Safety Quiz, Flowchart Matcher, Number System Converter, Logic Gates Simulator, SQL Lab, and IPv4 Subnet Calculator.",
        url: "https://topbright.lk/tools",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        inLanguage: ["en", "ta"],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "LKR",
        },
        provider: { "@id": ORG_ID },
      },
      createBreadcrumbSchema([{ name: "ICT Tools & Games", path: "/tools" }]),
    ],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolsJsonLd) }}
      />
      <div className="pointer-events-none absolute -left-40 top-0 h-[460px] w-[460px] rounded-full bg-[#8a00c2]/20 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[460px] w-[460px] rounded-full bg-[#f0822b]/15 blur-[150px]" />

      {/* Header */}
      <section className="relative border-b border-white/10 pt-16 sm:pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/40 bg-[#8a00c2]/20 px-4 py-1.5 text-xs font-mono font-bold tracking-widest text-purple-200 uppercase">
            <span className="h-2 w-2 rounded-full bg-[#f0822b] animate-ping" />
            <T en="Free Interactive ICT Lab · Grades 6–13" ta="இலவச ஊடாடும் ICT ஆய்வகம் · தரம் 6–13" />
          </span>
          <h1 className="mt-5 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-tight">
            <T en="ICT Practice" ta="ICT பயிற்சிக்" />{" "}
            <span className="bg-gradient-to-r from-[#8a00c2] via-purple-300 to-[#f0822b] bg-clip-text text-transparent">
              <T en="Tools & Games" ta="கருவிகள் & விளையாட்டுகள்" />
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            <T
              en="Organized grade-wise for Sri Lankan school ICT students by Top Bright Academy. Practice Hardware Sorting, Binary Lightbulbs, and Cyber Safety for Grades 6–9, Flowchart Matching for Grades 8–11, and the Number System Converter, Logic Gates, SQL Lab, and IPv4 Subnet Calculator for G.C.E. O/L & A/L exams."
              ta="இலங்கை பாடசாலை ICT மாணவர்களுக்காகத் தரம் வாரியாக ஒழுங்கமைக்கப்பட்ட பயிற்சிக் கருவிகள். தரம் 6–9 க்கு வன்பொருள் வகைப்படுத்தல், இரும மின்விளக்குகள் & இணையப் பாதுகாப்பு, தரம் 8–11 க்கு பாய்வுக்கோட்டுப் படம், மற்றும் O/L, A/L மாணவர்களுக்கான எண் முறைமை மாற்றி, தர்க்க வாயில்கள், SQL ஆய்வகம் மற்றும் IPv4 உபவலை கணிப்பான்."
            />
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
              <T
                en="Want structured guidance for your 2027 ICT exams?"
                ta="உங்கள் 2027 ICT பரீட்சைகளுக்கு முறையான வழிகாட்டல் வேண்டுமா?"
              />
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              <T
                en="Read our syllabus unit notes, test yourself on MCQ quizzes, or join a 2027 batch."
                ta="எமது பாடக் குறிப்புகளைப் படிக்கவும், MCQ வினாடி வினாக்களை முயற்சிக்கவும் அல்லது 2027 தொகுதியில் இணையவும்."
              />
            </p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-end gap-3 w-full sm:w-auto">
            <Link
              href="/notes"
              className="w-full sm:w-auto text-center rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
            >
              <T en="Read Unit Notes" ta="பாடக் குறிப்புகள்" />
            </Link>
            <Link
              href="/exams"
              className="w-full sm:w-auto text-center rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
            >
              <T en="Try MCQ Quizzes" ta="MCQ வினாடி வினா" />
            </Link>
            <Link
              href="/enroll"
              className="w-full sm:w-auto text-center rounded-xl bg-[#f0822b] px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-[#df7420] transition"
            >
              <T en="Enroll for 2027 →" ta="2027 வகுப்பில் இணைக →" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
